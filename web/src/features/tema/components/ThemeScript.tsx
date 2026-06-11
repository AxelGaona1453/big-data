// Script inline que corre antes del primer paint para evitar el destello
// blanco cuando el usuario tiene guardado el tema oscuro (igual que el
// <script> del <head> del index.html original). No puede ser un useEffect:
// correría después de la hidratación y el flash sería visible.
const TEMA_INICIAL_SCRIPT = `(function() {
    try {
        var savedTheme = localStorage.getItem("theme");
        var systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
            document.documentElement.setAttribute("data-theme", "dark");
        } else {
            document.documentElement.setAttribute("data-theme", "light");
        }
    } catch (e) {
        document.documentElement.setAttribute("data-theme", "light");
    }
})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: TEMA_INICIAL_SCRIPT }} />;
}
