import type { ClassKey } from "keycloakify/login";

/**
 * Keycloakify pose déjà chaque clé comme nom de classe (kcInputClass…), et synco.css style ces
 * noms directement. Ici, seulement ce qui doit devenir autre chose : les icônes, en Bootstrap Icons
 * comme dans synco_app.
 */
export const classes = {
    kcFormPasswordVisibilityIconShow: "bi bi-eye",
    kcFormPasswordVisibilityIconHide: "bi bi-eye-slash",
    kcFeedbackErrorIcon: "bi bi-exclamation-circle-fill",
    kcFeedbackWarningIcon: "bi bi-exclamation-triangle-fill",
    kcFeedbackSuccessIcon: "bi bi-check-circle-fill",
    kcFeedbackInfoIcon: "bi bi-info-circle-fill",
    kcResetFlowIcon: "bi bi-arrow-counterclockwise",
    kcLoginOTPListItemIconClass: "bi bi-phone",
    kcSelectAuthListItemArrowIconClass: "bi bi-chevron-right",
    kcAuthenticatorDefaultClass: "bi bi-list-ul",
    kcAuthenticatorPasswordClass: "bi bi-key",
    kcAuthenticatorOTPClass: "bi bi-phone",
    kcAuthenticatorWebAuthnClass: "bi bi-fingerprint",
    kcAuthenticatorWebAuthnPasswordlessClass: "bi bi-fingerprint",
    kcWebAuthnDefaultIcon: "bi bi-key",
    kcWebAuthnKeyIcon: "bi bi-key",
    kcWebAuthnUnknownIcon: "bi bi-question-circle",
    kcWebAuthnUSB: "bi bi-usb-drive",
    kcWebAuthnNFC: "bi bi-broadcast",
    kcWebAuthnBLE: "bi bi-bluetooth",
    kcWebAuthnInternal: "bi bi-laptop",
    kcCommonLogoIdP: "bi"
} satisfies { [key in ClassKey]?: string };
