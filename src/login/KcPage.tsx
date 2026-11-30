import { Suspense, lazy, type ComponentProps } from "react";
import type { KcContext } from "./KcContext";
import { useI18n, type I18n } from "./i18n";
import DefaultPage from "keycloakify/login/DefaultPage";
import Template from "./Template";
import { classes } from "./classes";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./synco.css";

const UserProfileFormFields = lazy(() => import("keycloakify/login/UserProfileFormFields"));
const Login = lazy(() => import("./pages/Login"));

const doMakeUserConfirmPassword = true;

type TemplateComponentProps = ComponentProps<typeof Template>;

/**
 * Les pages qu'on ne réécrit pas passent par DefaultPage. Pour quelques-unes, on habille seulement
 * le Template : le titre à la Synco (un mot en vert), un sous-titre, une icône d'état.
 * Défini une fois au niveau du module : un composant recréé à chaque rendu serait remonté à chaque fois.
 */
function SyncoTemplate(props: TemplateComponentProps) {
    const { kcContext, i18n } = props;
    return <Template {...props} {...overridesFor(kcContext, i18n)} />;
}

function stateIcon(icon: string, tone?: "error" | "success") {
    return (
        <div className={`sy-state-icon${tone ? ` sy-state-icon--${tone}` : ""}`} aria-hidden="true">
            <i className={`bi ${icon}`} />
        </div>
    );
}

function overridesFor(kcContext: KcContext, i18n: I18n): Partial<TemplateComponentProps> | undefined {
    const { msg } = i18n;

    switch (kcContext.pageId) {
        case "register.ftl":
            if (kcContext.messageHeader !== undefined) return undefined;
            return {
                headerNode: (
                    <>
                        {msg("syRegisterTitle")} <em className="sy-accent">Synco</em>
                    </>
                ),
                subtitleNode: msg("syRegisterSub")
            };
        case "login-reset-password.ftl":
            return {
                headerNode: (
                    <>
                        {msg("syResetTitle")} <em className="sy-accent">{msg("syResetTitleAccent")}</em>
                    </>
                )
            };
        case "error.ftl":
            return { leadNode: stateIcon("bi-exclamation-lg", "error") };
        case "login-page-expired.ftl":
            return { leadNode: stateIcon("bi-hourglass-bottom") };
        case "logout-confirm.ftl":
        case "frontchannel-logout.ftl":
            return { leadNode: stateIcon("bi-box-arrow-right") };
        case "info.ftl":
            return { leadNode: stateIcon("bi-check-lg", "success") };
        case "login-verify-email.ftl":
        case "login-idp-link-email.ftl":
            return { leadNode: stateIcon("bi-envelope") };
        default:
            return undefined;
    }
}

export default function KcPage(props: { kcContext: KcContext }) {
    const { kcContext } = props;

    const { i18n } = useI18n({ kcContext });

    return (
        <Suspense>
            {(() => {
                switch (kcContext.pageId) {
                    case "login.ftl":
                        return <Login kcContext={kcContext} i18n={i18n} classes={classes} Template={Template} doUseDefaultCss={false} />;
                    default:
                        return (
                            <DefaultPage
                                kcContext={kcContext}
                                i18n={i18n}
                                classes={classes}
                                Template={SyncoTemplate}
                                doUseDefaultCss={false}
                                UserProfileFormFields={UserProfileFormFields}
                                doMakeUserConfirmPassword={doMakeUserConfirmPassword}
                            />
                        );
                }
            })()}
        </Suspense>
    );
}
