import { MailParser } from "mailparser";

const parser = new MailParser();

parser.on("headers", (headers) => {
  console.log("From:", headers.get("from"));
  console.log("Subject:", headers.get("subject"));
  console.log("To:", headers.get("to"))
});

parser.on("data", (data) => {
  if (data.type === "attachment") {
    data.content.resume();
    data.release?.();
  } else if (data.type === "text") {
    console.log("Text:", data.text);
  }
});

export default parser;