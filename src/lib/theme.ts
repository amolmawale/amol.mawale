/** Runs before paint. Default is dark. Stored values: light, dark, or system. */
export const themeInitScript = `(function(){try{var s=localStorage.getItem("theme");var m=s==="light"||s==="dark"||s==="system"?s:"dark";var d=m==="system"?(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):m;var r=document.documentElement;r.setAttribute("data-theme",d);r.style.colorScheme=d;}catch(e){}})();`;

export const themeModes = ["light", "dark", "system"] as const;
export type ThemeMode = (typeof themeModes)[number];
