export const THEME_STORAGE_KEY = 'bec-theme';

/** Runs before the first paint so a saved dark theme never flashes light. */
export const themeScript = `try{var t=localStorage.getItem("${THEME_STORAGE_KEY}")}catch(e){}document.documentElement.classList.toggle("dark",t==="dark")`;
