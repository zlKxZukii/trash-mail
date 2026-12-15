import { Outlet } from "react-router-dom";
import Header from "./Header.tsx";
import Footer from "./Footer.tsx";
import { detectLang, getDictionary } from "../i18n.ts";
import { useState } from "react";
import type { Lang } from "../i18n.ts";
import LoginWindow from "./LoginWindow.tsx";

const MainLayout = () => {
  // language
  const [lang, setLang] = useState<Lang>(() => detectLang());

  const dictionary = getDictionary(lang);
  const OutletContext = { dictionary, lang };

  function handleSelectLangFunc(nextLang: Lang) {
    setLang(nextLang);
    localStorage.setItem("lang", nextLang);
    document.documentElement.lang = nextLang;
  }


  return (
    <>
      <Header
        nav={dictionary.nav}
        handleSelectLang={() =>
          handleSelectLangFunc(lang === "de" ? "en" : "de")
        }
      />
      <Outlet context={OutletContext} />
      <Footer footer={dictionary.footer} />
    </>
  );
};

export default MainLayout;
