import type { KcContext } from "./KcContext";
import type { I18n } from "./i18n";
import logoDark from "./assets/logo-dark.svg";

/**
 * Moitié gauche : ce que l'on retrouve en se connectant, montré comme dans l'app (un salon chiffré).
 * Même composition que DesktopLogin.vue dans synco_app, pour que le passage de l'app au navigateur
 * ne change pas de décor. Purement illustratif : masqué aux lecteurs d'écran.
 */

type Message = { name: string; time: string; hue: number; text: string; file?: string };

const MESSAGES: Record<"fr" | "en", Message[]> = {
    fr: [
        {
            name: "Léa Martin",
            time: "09:41",
            hue: 152,
            text: "La maquette finale est en ligne, dites-moi si ça vous va.",
            file: "maquette-accueil-v3.pdf · 2,4 Mo"
        },
        { name: "Hugo Roux", time: "09:43", hue: 28, text: "Je relis avant midi et je valide avec le client." },
        { name: "Inès Benali", time: "09:47", hue: 262, text: "Appel de lancement demain à 10 h, je l'ai mis à l'agenda." }
    ],
    en: [
        {
            name: "Léa Martin",
            time: "09:41",
            hue: 152,
            text: "The final mock-up is up, let me know if it works for you.",
            file: "homepage-mockup-v3.pdf · 2.4 MB"
        },
        { name: "Hugo Roux", time: "09:43", hue: 28, text: "I'll review it before noon and sign off with the client." },
        { name: "Inès Benali", time: "09:47", hue: 262, text: "Kick-off call tomorrow at 10, it's in the calendar." }
    ]
};

const REGISTER_PAGES: KcContext["pageId"][] = ["register.ftl", "idp-review-user-profile.ftl"];

export default function BrandPanel(props: { kcContext: KcContext; i18n: I18n }) {
    const { kcContext, i18n } = props;
    const { msg, currentLanguage } = i18n;

    const isRegister = REGISTER_PAGES.includes(kcContext.pageId);
    const messages = currentLanguage.languageTag.startsWith("fr") ? MESSAGES.fr : MESSAGES.en;

    return (
        <aside className="sy-brand" aria-hidden="true">
            <img src={logoDark} alt="" className="sy-brand-logo" />

            <div className="sy-brand-body">
                <p className="sy-brand-title">{msg(isRegister ? "syBrandRegisterTitle" : "syBrandTitle")}</p>
                <p className="sy-brand-sub">{msg(isRegister ? "syBrandRegisterSub" : "syBrandSub")}</p>

                <div className="sy-fragment">
                    <div className="sy-fragment-head">
                        <span className="sy-fragment-channel">
                            <i className="bi bi-hash" />
                            lancement-v2
                        </span>
                        <span className="sy-fragment-lock">
                            <i className="bi bi-lock-fill" /> {msg("syFragmentLock")}
                        </span>
                    </div>
                    <ul className="sy-fragment-msgs">
                        {messages.map(m => (
                            <li key={m.time}>
                                <span className="sy-avatar" style={{ ["--h" as string]: m.hue }}>
                                    {m.name[0]}
                                </span>
                                <div style={{ minWidth: 0 }}>
                                    <p className="sy-msg-meta">
                                        <strong>{m.name}</strong>
                                        <time>{m.time}</time>
                                    </p>
                                    <p className="sy-msg-text">{m.text}</p>
                                    {m.file !== undefined && (
                                        <p className="sy-msg-file">
                                            <i className="bi bi-file-earmark-pdf" /> {m.file}
                                        </p>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </aside>
    );
}
