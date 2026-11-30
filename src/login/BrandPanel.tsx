import Wordmark from "./Wordmark";

/**
 * Moitié gauche : un champ de marque, rien à lire. Le mot-symbole « Synco. » répété en rangées,
 * ton sur ton sur le vert profond de DesktopLogin ; les rangées glissent lentement, une sur deux
 * dans l'autre sens. Un seul point est allumé en vert vif. Décoratif : masqué aux lecteurs d'écran.
 */

const ROWS = 9;
const PER_ROW = 4;
/** Le point allumé : rangée et position dans la rangée. */
const LIT = { row: 5, col: 1 };

export default function BrandPanel() {
    return (
        <aside className="sy-brand" aria-hidden="true">
            <div className="sy-wall">
                {Array.from({ length: ROWS }, (_, row) => (
                    <div key={row} className={`sy-wall-row${row % 2 ? " sy-wall-row--rev" : ""}`}>
                        {/* Deux copies de la rangée pour un défilement sans couture (translateX -50 %). */}
                        {Array.from({ length: PER_ROW * 2 }, (_, i) => (
                            <Wordmark
                                key={i}
                                className={`sy-wordmark${row === LIT.row && i % PER_ROW === LIT.col ? " sy-wordmark--lit" : ""}`}
                            />
                        ))}
                    </div>
                ))}
            </div>
        </aside>
    );
}
