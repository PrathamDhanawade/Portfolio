/** Window-level events so distant components can talk without a global store. */
export const EVENTS = {
  openPalette: "pd:open-palette",
  focusTerminal: "pd:focus-terminal",
  toast: "pd:toast",
} as const;

export function emit<T = undefined>(name: string, detail?: T) {
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

export const openPalette = () => emit(EVENTS.openPalette);
export const toast = (message: string) => emit(EVENTS.toast, message);

export async function copyText(text: string, message = "Copied to clipboard") {
  try {
    await navigator.clipboard.writeText(text);
    toast(message);
    return true;
  } catch {
    toast("Couldn't copy — please copy manually");
    return false;
  }
}
