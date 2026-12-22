import dotenv from "dotenv";
dotenv.config({ quiet: true });

import fs from "node:fs";
import { SMTPServer } from "smtp-server";
import parser from "./clients/mailParser.js";

const mailServer = new SMTPServer({
  authOptional: true,
  secure: false,
  key: fs.readFileSync(process.env.SMTP_KEY || ""),
  cert: fs.readFileSync(process.env.SMTP_CERT || ""),
  onData(stream, session, callback) {
    console.log(session.envelope.rcptTo)
    stream.pipe(parser);
    stream.on("end", () => callback(null, "Message queued"));
  },
});

mailServer.listen(process.env.SMTP_PORT, () => {
  console.log("SMTP Server gestartet auf Port:", process.env.SMTP_PORT);
});

mailServer.on("error", (err) => {
  console.log("SMTP Error:" + err.message);
});

export default mailServer;