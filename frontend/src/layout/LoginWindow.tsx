import { useState } from "react";
import Button from "../components/Button";
import InputField from "../components/InputForm";
import { fetchCreate, createName } from "../mail_handler/createMailHandler.js";

export type LoginLabels = {
  title?: string;
  description?: string;
  name?: string;
  number?: string;
  random?: string;
  create?: string;
};

type LoginWindowProps = {
  isOpen: boolean;
  setOpen: () => void;
  setUsername: (value: string | undefined) => void;
  setTime: (rawTime: number) => void;
  setLogin: (login: boolean) => void;
  dictionary?: LoginLabels;
};

const LoginWindow = ({
  isOpen,
  setOpen,
  setUsername,
  setTime,
  setLogin,
  dictionary,
}: LoginWindowProps) => {
  const [emailName, setEmailName] = useState<string>("");
  const [emailTte, setEmailTte] = useState<number>(10);

  const loginClassProps =
    "fixed flex-col justify-center items-center w-full h-screen ";

  async function createMail() {
    const nameToUse = emailName.trim() === "" ? createName() : emailName.trim();

    if (!nameToUse) return;

    setUsername(nameToUse);
    setTime(emailTte * 60);
    return await fetchCreate(nameToUse, emailTte);
  }

  return (
    <section
      aria-label="login-window"
      onClick={setOpen}
      className={isOpen ? loginClassProps + "flex" : loginClassProps + "hidden"}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className=" flex flex-col w-75 h-100 border-2 rounded-lg border-scaletta px-4 py-2 "
      >
        <h3 className="flex items-center h-[15%] text-3xl">
          {dictionary?.title}
        </h3>
        <form
          className="flex flex-col h-[80%] justify-between py-2"
          onSubmit={(e) => {
            e.preventDefault();
            createMail();
            setLogin(true);
          }}
        >
          <div className="w-full">
            <label
              className=" block text-center w-full p-2"
              htmlFor="emailName"
            >
              {dictionary?.description}
            </label>
            <InputField
              classProps="w-full"
              label="emailName"
              type="text"
              value={emailName}
              placeholder={dictionary?.name ?? "Name"}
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
              placeholder={dictionary?.number ?? "(max 60 min)"}
              onChange={(e) => {
                const parsed = Number(e.target.value);
                setEmailTte(Number.isNaN(parsed) ? 0 : parsed);
              }}
            />
          </div>
          <div className="w-full">
            <Button
              label="name-randomizer"
              classProps="w-full "
              children={dictionary?.random}
              type="button"
              onClick={() => setEmailName(createName)}
            ></Button>
            <Button
              label="submit"
              classProps="w-full"
              children={dictionary?.create}
              type="submit"
              onClick={setOpen}
            />
          </div>
        </form>
      </div>
    </section>
  );
};

export default LoginWindow;
