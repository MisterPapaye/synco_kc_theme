import { useEffect, type ReactNode } from "react";
import { clsx } from "keycloakify/tools/clsx";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { TemplateProps } from "keycloakify/login/TemplateProps";
import { getKcClsx } from "keycloakify/login/lib/kcClsx";
import { useSetClassName } from "keycloakify/tools/useSetClassName";
import { useInitialize } from "keycloakify/login/Template.useInitialize";
import type { I18n } from "./i18n";
import type { KcContext } from "./KcContext";
import BrandPanel from "./BrandPanel";
import logoDark from "./assets/logo-dark.svg";
import logoLight from "./assets/logo-light.svg";

/**
 * Cadre commun à toutes les pages : le champ de marque à gauche (BrandPanel), la carte à droite.
 * Reprend la structure du Template de Keycloakify (messages, « essayer une autre méthode »,
 * fournisseurs d'identité, bloc d'info) pour que les pages non réécrites restent complètes.
 */
export default function Template(props: TemplateProps<KcContext, I18n> & { subtitleNode?: ReactNode; leadNode?: ReactNode }) {
    const {
        displayInfo = false,
        displayMessage = true,
        displayRequiredFields = false,
        headerNode,
        subtitleNode,
        leadNode,
        socialProvidersNode = null,
        infoNode = null,
        documentTitle,
        bodyClassName,
        kcContext,
        i18n,
        doUseDefaultCss,
        classes,
        children
    } = props;

    const { kcClsx } = getKcClsx({ doUseDefaultCss, classes });

    const { msg, msgStr, currentLanguage, enabledLanguages } = i18n;

    const { realm, auth, url, message, isAppInitiatedAction } = kcContext;

    useEffect(() => {
        document.title = documentTitle ?? msgStr("loginTitle", realm.displayName || realm.name);
    }, []);

    useSetClassName({ qualifiedName: "html", className: kcClsx("kcHtmlClass") });
    useSetClassName({ qualifiedName: "body", className: bodyClassName ?? kcClsx("kcBodyClass") });

    const { isReadyToRender } = useInitialize({ kcContext, doUseDefaultCss });

    if (!isReadyToRender) {
        return null;
    }

    const showAttemptedUsername = auth !== undefined && auth.showUsername && !auth.showResetCredentials;

    return (
        <div className={clsx("sy-root", kcClsx("kcLoginClass"))}>
            <BrandPanel kcContext={kcContext} i18n={i18n} />

            <main className="sy-panel">
                <div className="sy-panel-top">
                    <span className="sy-panel-logo">
                        <img src={logoDark} alt="Synco" className="sy-logo-dark" height={28} />
                        <img src={logoLight} alt="Synco" className="sy-logo-light" height={28} />
                    </span>

                    {enabledLanguages.length > 1 && (
                        <details className={clsx("sy-locale", kcClsx("kcLocaleMainClass"))} id="kc-locale">
                            <summary aria-label={msgStr("syLanguage")}>
                                <i className="bi bi-translate" aria-hidden="true" />
                                {currentLanguage.label}
                            </summary>
                            <ul role="menu" className={kcClsx("kcLocaleListClass")}>
                                {enabledLanguages.map(({ languageTag, label, href }) => (
                                    <li key={languageTag} role="none">
                                        <a
                                            role="menuitem"
                                            href={href}
                                            lang={languageTag}
                                            aria-current={languageTag === currentLanguage.languageTag}
                                        >
                                            {label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </details>
                    )}
                </div>

                <div className="sy-panel-main">
                    <div className={clsx("sy-panel-inner", kcClsx("kcFormCardClass"))}>
                        <header className={clsx("sy-header", kcClsx("kcFormHeaderClass"))}>
                            {leadNode}
                            <h1 id="kc-page-title">{headerNode}</h1>
                            {subtitleNode !== undefined && <p className="sy-subtitle">{subtitleNode}</p>}
                            {displayRequiredFields && (
                                <p className="sy-subtitle">
                                    <span className="required">*</span> {msg("requiredFields")}
                                </p>
                            )}
                            {showAttemptedUsername && (
                                <div id="kc-username" className="sy-attempted">
                                    <span className="sy-avatar" aria-hidden="true">
                                        {(auth.attemptedUsername ?? "?").charAt(0).toUpperCase()}
                                    </span>
                                    <span id="kc-attempted-username" className="sy-attempted-name">
                                        {auth.attemptedUsername}
                                    </span>
                                    <a id="reset-login" href={url.loginRestartFlowUrl} aria-label={msgStr("restartLoginTooltip")}>
                                        {msg("syChangeAccount")}
                                    </a>
                                </div>
                            )}
                        </header>

                        <div id="kc-content">
                            <div id="kc-content-wrapper">
                                {/* Les actions lancées par l'app n'affichent pas l'avertissement « action requise ». */}
                                {displayMessage &&
                                    message !== undefined &&
                                    (message.type !== "warning" || !isAppInitiatedAction) && (
                                        <div
                                            className={clsx(`alert-${message.type}`, kcClsx("kcAlertClass"))}
                                            role={message.type === "error" ? "alert" : "status"}
                                        >
                                            <span
                                                className={clsx(
                                                    "sy-alert-icon",
                                                    kcClsx(
                                                        message.type === "success"
                                                            ? "kcFeedbackSuccessIcon"
                                                            : message.type === "warning"
                                                              ? "kcFeedbackWarningIcon"
                                                              : message.type === "error"
                                                                ? "kcFeedbackErrorIcon"
                                                                : "kcFeedbackInfoIcon"
                                                    )
                                                )}
                                                aria-hidden="true"
                                            />
                                            <span
                                                className={kcClsx("kcAlertTitleClass")}
                                                dangerouslySetInnerHTML={{ __html: kcSanitize(message.summary) }}
                                            />
                                        </div>
                                    )}

                                {children}

                                {auth !== undefined && auth.showTryAnotherWayLink && (
                                    <form id="kc-select-try-another-way-form" action={url.loginAction} method="post">
                                        <input type="hidden" name="tryAnotherWay" value="on" />
                                        <a
                                            href="#"
                                            id="try-another-way"
                                            onClick={event => {
                                                document.forms["kc-select-try-another-way-form" as never].requestSubmit();
                                                event.preventDefault();
                                                return false;
                                            }}
                                        >
                                            {msg("doTryAnotherWay")}
                                        </a>
                                    </form>
                                )}

                                {socialProvidersNode}

                                {displayInfo && (
                                    <div id="kc-info" className={kcClsx("kcSignUpClass")}>
                                        <div id="kc-info-wrapper" className={kcClsx("kcInfoAreaWrapperClass")}>
                                            {infoNode}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <footer className="sy-foot">
                    <i className="bi bi-shield-lock" aria-hidden="true" />
                    {msg("syFoot")}
                </footer>
            </main>
        </div>
    );
}
