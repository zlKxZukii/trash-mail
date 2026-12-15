import { cleanedText } from "../config/cleanText.js";
import names from "../config/trashNames.json";

export function createName() {
  const mailName = names[Math.floor(Math.random() * 500)];
  return mailName;
}

export async function fetchCreate(nameToUse: string, emailTte: number) {
  const nameToFetch = cleanedText(nameToUse);
  const res = await fetch("/api/createtrash", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      address: nameToFetch,
      ttlMinutes: emailTte,
    }),
  });
  if (res.ok) {
    const data = await res.json();
    localStorage.setItem("address", data.address);
  }
  if (!res.ok) {
    const data = await res.json();
    console.log(data?.error);
  }
}
