const storageKey = "portfolio-theme";

export const themeInitScript = `(function(){try{
  var saved=localStorage.getItem(${JSON.stringify(storageKey)});
  if(saved==="light"||saved==="dark")document.documentElement.dataset.theme=saved;
}catch(e){}})();`;

export function toggleTheme() {
  const root = document.documentElement;
  const current = root.dataset.theme;
  const isDark = current === "dark" || (current !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  const next = isDark ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem(storageKey, next);
  } catch {
    // The current page still switches when storage is unavailable.
  }
}
