import { useOutletContext } from "react-router-dom";
import type { Lang, getDictionary } from "../i18n";

type OutletContextType = {
    lang: Lang;
    dictionary: ReturnType<typeof getDictionary>;
}

type dictionaryTypes = {
    hero: string;
}

const Home = () => {
    const { dictionary } = useOutletContext<OutletContextType>()
    const { hero } = dictionary;

    return (
        <>
            <section className="flex flex-col mt-10 mx-auto max-w-[1920px]" aria-label="hero">
                <h1 className="text-center text-5xl">
                    {hero.h1}
                </h1>
                <h2 className="mt-5 text-center text-2xl">
                    {hero.h2}
                </h2>
            </section>
        </>
    )
}

export default Home
