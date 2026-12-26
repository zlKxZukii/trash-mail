import {
  MailParser,
  type AddressObject,
  type AttachmentStream,
} from "mailparser";
import type { StoredMail } from "../types/mail.js";
import fs from "node:fs";
import { createWriteStream } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import os from "node:os";

  const blackEndings = [
    ".exe",
    ".bat",
    ".cmd",
    ".msi",
    ".js",
    ".vbs",
    ".scr",
    ".html",
  ];

function dataStream(mailTarget: string, data: AttachmentStream, baseName:string) {
  for (const ending of blackEndings) {
    if (data.filename?.includes(ending)) {
      console.log(`${baseName} has uploaded suspicious data.`)
      return path.join(os.devNull)
    }
  }
  console.log("START");
  console.log(data.filename);
  console.log(data.contentType);
  console.log(data.partId);
  console.log("END");

  return path.join(mailTarget, `${data.partId}-${data.filename}`);
}

function getAddressValues(inbox: unknown, param: boolean) {
  const obj =
    inbox && typeof inbox === "object" && "value" in inbox
      ? (inbox as AddressObject)
      : undefined;

  const mailObj = {
    address: obj?.value?.[0]?.address ?? "",
    name: obj?.value?.[0]?.name ?? "",
  };

  if (param) {
    const trimmed = mailObj.address.trim();
    const index = trimmed.indexOf("@");
    mailObj.name = trimmed.slice(0, index);
  }
  return mailObj;
}

export function parseMail(
  stream: NodeJS.ReadableStream,
  callback: (err: Error | null, message?: string) => void,
) {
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

    const id = headers.get("message-id");
    mail.id = typeof id === "string" ? id : "";

    const subject = headers.get("subject");
    mail.subject = typeof subject === "string" ? subject : "";

    const rawDate = headers.get("date");
    const date = new Date(String(rawDate));
    const dateToTime = date.getTime();
    mail.receivedAt = typeof dateToTime === "number" ? dateToTime : 0;
  });

  parser.on("data", (data) => {
    if (data.type === "attachment") {
      // direction into the right path
      const __dirname = path.dirname(fileURLToPath(import.meta.url));
      const baseDir = path.resolve(__dirname, "..", "..", "uploads");
      const baseName = path.basename(mail.inbox.name);
      const target = path.resolve(baseDir, baseName);
      const mailTarget = path.join(target, `/${mail.id}`);
      // console.log("ATTACHMENTS:", data);
      fs.mkdirSync(target, { recursive: true });
      fs.mkdirSync(mailTarget, { recursive: true });

      const streamTarget = dataStream(mailTarget, data, baseName);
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
    done(null, "Message queued");
  });

  parser.on("error", (err) => {
    done(err instanceof Error ? err : new Error(String(err)));
  });

  stream.on("error", (err) => {
    done(err instanceof Error ? err : new Error(String(err)));
  });

  stream.pipe(parser);
}
