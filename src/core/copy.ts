import { extractLyricsText } from "./extract";
import { showToast, toastMessages } from "../ui/toast";

// コピー処理
export function copyLyrics(): void {
  const text = extractLyricsText();
  if (!text) {
    showToast(toastMessages.nothing);
    return;
  }

  try {
    GM_setClipboard(text);
    showToast(toastMessages.copied);
  } catch {
    navigator.clipboard?.writeText(text).then(() => {
      showToast(toastMessages.copied);
    });
  }
}
