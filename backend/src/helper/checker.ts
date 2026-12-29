import type { AttachmentStream, AddressObject, } from "mailparser";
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

export function checkFiles(
  mailTarget: string,
  data: AttachmentStream,
  baseName: string,
) {
  for (const ending of blackEndings) {
    if (data.filename?.includes(ending)) {
      console.log(`${baseName} has uploaded suspicious data.`);
      return path.join(os.devNull);
    }
  }

  return path.join(mailTarget, `${data.partId}-${data.filename}`);
}

export function getAddressValues(inbox: unknown, param: boolean) {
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