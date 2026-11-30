import type { Meta, StoryObj } from "@storybook/react";
import { createKcPageStory } from "./KcPageStory";

/**
 * Une story par page qu'un membre de Synco peut croiser, avec ses états utiles.
 * Les pages plus rares restent visibles via `createKcPageStory({ pageId })`.
 */

const meta = { title: "Synco" } satisfies Meta;
export default meta;

function story<P extends Parameters<typeof createKcPageStory>[0]["pageId"]>(pageId: P, kcContext?: object): StoryObj {
    const { KcPageStory } = createKcPageStory({ pageId });
    return { render: () => <KcPageStory kcContext={kcContext as never} /> };
}

const fr = { locale: { currentLanguageTag: "fr" } };

export const Connexion = story("login.ftl", {
    ...fr,
    realm: { registrationEmailAsUsername: true, resetPasswordAllowed: true, rememberMe: true, registrationAllowed: true }
});

export const ConnexionErreur = story("login.ftl", {
    ...fr,
    realm: { registrationEmailAsUsername: true, resetPasswordAllowed: true, rememberMe: true, registrationAllowed: true },
    login: { username: "lea.martin@atelier-nord.fr" },
    messagesPerField: {
        existsError: (field: string, ...others: string[]) => ["username", "password"].some(f => [field, ...others].includes(f)),
        getFirstError: () => "Adresse e-mail ou mot de passe incorrect.",
        get: () => "Adresse e-mail ou mot de passe incorrect."
    }
});

export const ConnexionFournisseurs = story("login.ftl", {
    ...fr,
    realm: { registrationEmailAsUsername: true, resetPasswordAllowed: true, registrationAllowed: true },
    social: {
        providers: [
            { alias: "google", displayName: "Google", iconClasses: "bi-google", loginUrl: "#", providerId: "google" },
            { alias: "microsoft", displayName: "Microsoft", iconClasses: "bi-microsoft", loginUrl: "#", providerId: "microsoft" }
        ]
    }
});

export const Inscription = story("register.ftl", {
    ...fr,
    realm: { registrationEmailAsUsername: true },
    // Avec l'e-mail comme identifiant, Keycloak n'envoie pas l'attribut username : on le retire du mock.
    profile: { attributesByName: { username: undefined } }
});

export const MotDePasseOublie = story("login-reset-password.ftl", {
    ...fr,
    realm: { registrationEmailAsUsername: true, loginWithEmailAllowed: true }
});

export const NouveauMotDePasse = story("login-update-password.ftl", {
    ...fr,
    auth: { attemptedUsername: "lea.martin@atelier-nord.fr", showUsername: true }
});

export const CodeOtp = story("login-otp.ftl", {
    ...fr,
    auth: { attemptedUsername: "lea.martin@atelier-nord.fr", showUsername: true }
});

export const ConfigurerOtp = story("login-config-totp.ftl", fr);

export const Erreur = story("error.ftl", {
    ...fr,
    message: { type: "error", summary: "Ce lien a déjà été utilisé ou n'est plus valide." }
});

export const Info = story("info.ftl", {
    ...fr,
    messageHeader: "Votre compte est prêt",
    message: { type: "success", summary: "Vous pouvez maintenant retourner sur Synco." }
});

export const Deconnexion = story("logout-confirm.ftl", fr);

export const PageExpiree = story("login-page-expired.ftl", fr);
