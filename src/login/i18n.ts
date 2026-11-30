import { i18nBuilder } from "keycloakify/login";
import type { ThemeName } from "../kc.gen";

/**
 * Textes propres au thème Synco. Le reste vient des traductions Keycloak.
 * @see https://docs.keycloakify.dev/features/i18n
 */
const { useI18n, ofTypeI18n } = i18nBuilder
    .withThemeName<ThemeName>()
    .withCustomTranslations({
        fr: {
            syLoginTitle: "Bon retour sur",
            syLoginSub: "Connectez-vous pour retrouver vos espaces de travail.",
            syRegisterTitle: "Rejoindre",
            syRegisterSub: "Créez votre compte, puis entrez dans les espaces où l'on vous a invité.",
            syResetTitle: "Mot de passe",
            syResetTitleAccent: "oublié",
            syFoot: "Connexion sécurisée par Synco",
            syChangeAccount: "Changer",
            syLanguage: "Langue",
            syOr: "ou",
            // Formulations de synco_app à la place de celles de Keycloak (« Courriel », « Enregistrement »…)
            email: "Adresse e-mail",
            invalidEmailMessage: "Adresse e-mail invalide.",
            "error-invalid-email": "Adresse e-mail invalide.",
            usernameOrEmail: "Nom d'utilisateur ou adresse e-mail",
            doLogIn: "Se connecter",
            noAccount: "Pas encore de compte ?",
            doRegister: "Créer un compte",
            doForgotPassword: "Mot de passe oublié ?",
            rememberMe: "Rester connecté",
            backToLogin: "Retour à la connexion",
            doSubmit: "Envoyer",
            restartLoginTooltip: "Utiliser un autre compte",
            backToApplication: "Revenir à Synco",
            proceedWithAction: "Continuer",
            errorTitle: "Une erreur est survenue",
            loginTotpTitle: "Double authentification",
            updatePasswordTitle: "Nouveau mot de passe",
            logoutConfirmTitle: "Se déconnecter ?",
            pageExpiredMsg1: "Pour recommencer la connexion : ",
            pageExpiredMsg2: "Pour reprendre là où vous en étiez : ",
            emailInstruction: "Indiquez l'adresse e-mail de votre compte : vous recevrez un lien pour choisir un nouveau mot de passe."
        },
        en: {
            syLoginTitle: "Welcome back to",
            syLoginSub: "Sign in to get back to your workspaces.",
            syRegisterTitle: "Join",
            syRegisterSub: "Create your account, then step into the spaces you were invited to.",
            syResetTitle: "Forgot your",
            syResetTitleAccent: "password",
            syFoot: "Secure sign-in by Synco",
            syChangeAccount: "Change",
            syLanguage: "Language",
            syOr: "or",
            email: "Email address",
            invalidEmailMessage: "Invalid email address.",
            "error-invalid-email": "Invalid email address.",
            usernameOrEmail: "Username or email address",
            doLogIn: "Sign in",
            noAccount: "No account yet?",
            doRegister: "Create an account",
            rememberMe: "Stay signed in",
            backToLogin: "Back to sign in",
            doSubmit: "Submit",
            doForgotPassword: "Forgot password?",
            restartLoginTooltip: "Use another account",
            backToApplication: "Back to Synco",
            proceedWithAction: "Continue",
            errorTitle: "Something went wrong",
            loginTotpTitle: "Two-factor authentication",
            updatePasswordTitle: "New password",
            logoutConfirmTitle: "Sign out?",
            pageExpiredMsg1: "To restart signing in: ",
            pageExpiredMsg2: "To pick up where you left off: ",
            emailInstruction: "Enter your account's email address and we'll send you a link to choose a new password."
        }
    })
    .build();

type I18n = typeof ofTypeI18n;

export { useI18n, type I18n };
