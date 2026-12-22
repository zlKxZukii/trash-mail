import { Link } from "react-router-dom";
import logo from "../assets/logo/logo.png";
import Button from "../components/Button.tsx";
import type { AnchorType } from "../components/Anchor.tsx";
import Anchor from "../components/Anchor.tsx";
import { useState, useEffect } from "react";
import LoginWindow from "./LoginWindow.tsx";
import type { LoginLabels } from "./LoginWindow.tsx";

type HeaderLabels = {
  home?: string;
  mails?: string;
  settings?: string;
  changeBtn?: string;
  login?: string;
  loginLang?: LoginLabels;
};

type HeaderProps = {
  nav?: HeaderLabels;
  handleSelectLang: () => void;
};

const Header = ({ handleSelectLang, nav }: HeaderProps) => {
  const navLinks: AnchorType[] = [
    { to: "/", label: nav?.home || "" },
    { to: "/inbox", label: nav?.mails ?? "" },
    { to: "/settings", label: nav?.settings },
  ];

  const [login, isLogin] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [username, isUsername] = useState<string | undefined>(nav?.login);
  const [minute, setMinute] = useState("00");
  const [second, setSecond] = useState("00");

  const minuteColor = "text-scaletta"
  const secondColor = "text-white"

  function timeCalc(rawTime: number) {

    let s = rawTime % 60;
    let m = Math.floor(rawTime / 60);
    
    const timeExpire = setInterval(() => {
      setMinute(`${m < 10 ? `0${m}` : m}`);
      setSecond(`${s < 10 ? `0${s}` : s}`)
      if (s === 0) {
        if (m === 0 && s === 0) {
          clearInterval(timeExpire);
          isUsername(nav?.login);
          isLogin(false);
          localStorage.removeItem("address");
        }
        m--;
        s = 60;
      }
      s--;
    }, 1000);
  }

  useEffect(() => {
    const localName = localStorage.getItem("address");
    if (!localName) return;
    const checkAdress = async () => {
      try {
        const res = await fetch(`/api/${encodeURIComponent(localName)}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ address: localName }),
        });
        if (res.ok) {
          const { time } = await res.json();
          isUsername(localName);
          timeCalc(time);
          isLogin(true);
        } else localStorage.removeItem("address");
      } catch (error) {
        console.log("fetch Fehler");
      }
    };
    checkAdress();
  }, []);

  return (
    <>
      <header className="flex justify-between px-10 py-5">
        <Link
          className=" flex items-center gap-3 text-2xl hover:text-3xl hover:text-blue-500 transition-all "
          to={"/"}
        >
          <img className="h-16" src={logo} alt="" />

          <p>Scaletta</p>
        </Link>
        <nav className="w-[54%] flex items-center justify-center gap-3">
          {navLinks.map((link) => (
            <Anchor
              classProps="m-3 text-xl"
              key={link.to}
              to={link.to}
              label={link.label}
            />
          ))}
        </nav>
        <Button label="change-language" classProps={nav?.changeBtn} onClick={handleSelectLang} />

        {login ? (
          <p className="flex flex-col w-32.5 justify-around">
            <span className="text-center text-xl"><span className={minuteColor}>{minute}</span> : <span className={secondColor}>{second}</span></span>
            <span className="truncate text-center">{username}</span>
          </p>
        ) : (
          <Button
          label="create-mail"
            classProps="w-[130px] truncate"
            children={nav?.login}
            onClick={() => {
              setIsOpen(true);
            }}
          />
        )}
      </header>
      <LoginWindow
        isOpen={isOpen}
        setOpen={() => setIsOpen(false)}
        setUsername={isUsername}
        setTime={timeCalc}
        setLogin={isLogin}
        dictionary={nav?.loginLang}
      />
    </>
  );
};

export default Header;
