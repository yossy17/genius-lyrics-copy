import { addCopyButton } from "../ui/button";

// DOM 監視
export function setupObserver(): void {
  const observer = new MutationObserver(() => {
    addCopyButton();
  });
  observer.observe(document.body, { childList: true, subtree: true });

  // 初回実行
  addCopyButton();
}
