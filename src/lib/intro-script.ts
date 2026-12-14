/** Server-safe: the inline script that runs before paint (see lib/intro.ts). */
export const INTRO_KEY = "pd-intro";

export const INTRO_SCRIPT = `try{if(sessionStorage.getItem('${INTRO_KEY}')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.dataset.intro='seen'}catch(e){document.documentElement.dataset.intro='seen'}`;
