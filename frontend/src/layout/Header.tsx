import { Link } from "react-router-dom";
import logo from '../assets/logo/logo.png'
import Button from "../components/Button.tsx";
import type { AnchorType } from "../components/Anchor.tsx";
import Anchor from "../components/Anchor.tsx";
// import LoginWindow from "./LoginWindow.tsx";

type HeaderLabels = {
  home?: string;
  mails?: string;
  settings?: string;
  changeBtn?: string;
  login?: string;
}

type HeaderProps = {
  nav?: HeaderLabels;
  handleSelectLang: () => void;
}

const Header = ({ nav, handleSelectLang }: HeaderProps) => {

  const navLinks: AnchorType[] = [
    { to: "/", label: nav?.home || "" },
    { to: "/inbox", label: nav?.mails ?? "" },
    { to: "/settings", label: nav?.settings }
  ];


  function openLoginWindow(){
    
  }

  return (
    <header className="flex justify-between px-10 py-5">
      <Link className=" flex items-center gap-3 text-2xl hover:text-3xl hover:text-blue-500 transition-all " to={'/'}>
        <img className="h-16" src={logo} alt="" />
        <p>Scaletta</p>
      </Link>

      <nav className="w-[54%] flex items-center justify-center gap-3">
        {navLinks.map((link) =>
          <Anchor classProps="m-3 text-xl" key={link.to} to={link.to} label={link.label} />
        )}
      </nav>

      <Button classProps={nav?.changeBtn} onClick={handleSelectLang} />

      <Button classProps="w-[120px]" children={nav?.login} onClick={openLoginWindow} />

    </header>
  )
}

export default Header