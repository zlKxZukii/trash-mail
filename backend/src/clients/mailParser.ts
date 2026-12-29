import { MailParser } from "mailparser";
import type { StoredMail } from "../types/mail.js";
import fs from "node:fs";
import path from "node:path";
import { createWriteStream } from "node:fs";
import { checkFiles, getAddressValues } from "../helper/checker.js";
import Account from "../helper/account.js";

export function parseMail(
  stream: NodeJS.ReadableStream,
  callback: (err: Error | null, message?: string) => void,
) {
  let mailFolder: string;
  const mail: StoredMail = {
    id: "",
    inbox: { name: "", address: "" },
    from: { name: "", address: "" },
    subject: "",
    text: "",
    html: "",
    receivedAt: 0,
    expiresAt: 0,
  };

  const parser = new MailParser();
  let settled = false;

  // Checks if callback already called.
  const done = (err: Error | null, msg?: string) => {
    if (settled) return;
    settled = true;
    callback(err, msg);
  };

  stream.on("end", () => callback(null, "Message queued"));

  parser.on("headers", (headers) => {
    mail.inbox = getAddressValues(headers.get("to"), true);
    mail.from = getAddressValues(headers.get("from"), false);

    const id = headers.get("x-pm-message-id");
    mail.id = typeof id === "string" ? id : "";

    const subject = headers.get("subject");
    mail.subject = typeof subject === "string" ? subject : "";

    const rawDate = headers.get("date");
    const date = new Date(String(rawDate));
    const dateToTime = date.getTime();
    mail.receivedAt = typeof dateToTime === "number" ? dateToTime : 0;
  });

  parser.on("data", (data) => {
    // direction into the right path
    const {target, baseName} = Account.createDirection(mail.inbox.name);
    const mailTarget = path.join(target, `/${mail.id}`);
    mailFolder = mailTarget;

    fs.mkdirSync(mailTarget, { recursive: true });
    if (data.type === "attachment") {
      const streamTarget = checkFiles(mailTarget, data, baseName);
      const output = fs.createWriteStream(streamTarget);
      data.content.pipe(output);

      // Release the attachment when the stream finishes
      output.on("finish", () => {
        data.release?.();
      });

      // all datas will be deleted
      // data.content.resume();
      // data.release?.();
    } else if (data.type === "text") {
      mail.html = data.html || "";
      mail.text = data.text || "";
    }
  });

  parser.on("end", () => {
    saveMail(mailFolder, mail);
    done(null, "Message queued");
  });

  parser.on("error", (err) => {
    console.log(err);
    done(err instanceof Error ? err : new Error(String(err)));
  });

  stream.on("error", (err) => {
    console.log(err);
    done(err instanceof Error ? err : new Error(String(err)));
  });

  stream.pipe(parser);
}

async function saveMail(mailFolder: string, mail: StoredMail) {
  const jsonPath = path.join(mailFolder, "mail.json");
  fs.writeFile(jsonPath, JSON.stringify(mail, null, 2), "utf-8", (err) => {
    if (err) console.log(err);
    else {
      console.log("wird ins frontend gefetcht");
      // await sendToFrontend();
    }
  });
}