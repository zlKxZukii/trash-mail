import Anchor from "../components/Anchor"
import discord_logo from "../assets/footer/discord_logo.webp"
import instagram_logo from "../assets/footer/instagram_logo.webp"
import whatsapp_logo from "../assets/footer/whatsapp_logo.webp"
import socialMedia from "../config/socialMedia.json"

type SocialKey = keyof typeof socialMedia;

type SocialItems = {
    key: SocialKey;
    src: string;
    alt: string;
}

type FooterLabels = {
    privacy: string;
    imprint: string;
}

const Footer = ({ footer }: { footer?: FooterLabels; }) => {
    const socials: SocialItems[] = [
        { key: "instagram", src: instagram_logo, alt: "Instagram" },
        { key: "discord", src: discord_logo, alt: "Discord" },
        { key: "whatsapp", src: whatsapp_logo, alt: "WhatsApp" }
    ]

    return (
        <footer className="flex row justify-around mt-auto border-t-[3px] border-solid border-scaletta bg-black/50 px-10 py-2.5 shadow-[0px_-7px_20px_-10px_rgba(43,214,241)]">

            <section aria-label="social-media" className="flex row  w-[50%]">
                {socials.map((name) => (
                    <Anchor to={socialMedia[name.key]} label={<img src={name.src} alt={name.alt} className="h-10 w-10 m-2.5" />} key={name.alt} />
                ))}
            </section>

            <section aria-label="policys" className="flex justify-center row items-center w-[50%]">
                <Anchor target="_blank" href={true} classProps="p-2.5" to="https://scaletta.live/datasecure" label={footer?.privacy} key={footer?.privacy} />
                <p>|</p>
                <Anchor target="_blank" href={true} classProps="p-2.5" to="https://scaletta.live/impressum" label={footer?.imprint} key={footer?.imprint} />
            </section>

        </footer>
    )
}

export default Footer