import { useState } from "react";
import names from "../config/trashNames.json";
import Button from "../components/Button";
import InputField from "../components/InputForm";
import { cleanedText } from "../help/cleanText.js";

const LoginWindow = () => {
  const [emailName, setEmailName] = useState<string>("");
  const [emailTte, setEmailTte] = useState<number>(30);

  async function createName() {
    const mailName = names[Math.floor(Math.random() * 500)];
    setEmailName(mailName);
    return mailName;
  }

  async function createMail() {
    let nameToUse: string;
    if (emailName.trim() === "") {
      nameToUse = await createName();
      return await fetchData(nameToUse);
    }
    nameToUse = emailName;
    await fetchData(nameToUse);
  }

  async function fetchData(nameToUse: string) {
    console.log(emailTte);
    const nameToFetch = cleanedText(nameToUse);

    const res = await fetch("/api/test", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        address: nameToFetch,
        tte: emailTte,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      console.log(data);
    }
    if (!res.ok) {
      console.log("error");
    }
  }

  return (
    <div className="flex flex-col justify-center items-center w-full h-screen ">
      <div className="flex flex-col w-75 h-100 border-2 rounded-lg border-scaletta px-4 py-2 ">
        <h3 className="flex items-center h-[15%] text-3xl">
          Erstelle deine Mail
        </h3>
        <form
          className="flex flex-col h-[80%] justify-between py-2"
          onSubmit={(e) => {
            e.preventDefault();
            createMail();
          }}
        >
          <div className="w-full">
            <label
              className=" block text-center w-full p-2"
              htmlFor="emailName"
            >
              Gib einen Namen und eine Dauer ein.
            </label>
            <InputField
              classProps="w-full"
              label="emailName"
              type="text"
              value={emailName}
              placeholder="Namen eingeben"
              onChange={(e) => {
                setEmailName(e.target.value);
              }}
            />
            <InputField
              max={60}
              min={10}
              classProps="w-full my-3"
              label="emailTte"
              type="number"
              value={emailTte}
              placeholder="Dauer eingeben (max 60 min)"
              onChange={(e) => {
                const parsed = Number(e.target.value);
                setEmailTte(Number.isNaN(parsed) ? 0 : parsed);
              }}
            />
          </div>
          <div className="w-full">
            <Button
              classProps="w-full "
              children="Zufällig generieren"
              type="button"
              onClick={createName}
            ></Button>
            <Button
              classProps="w-full"
              children="Erstellen"
              type="submit"
              onClick={() => {}}
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginWindow;
