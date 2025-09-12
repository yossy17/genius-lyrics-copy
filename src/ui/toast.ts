export const toastMessages = {
  copied: "Copied!",
  nothing: "Can't copy...",
};

let currentToast: HTMLElement | null = null;

export function showToast(msg: string): void {
  // すでにトーストがあれば削除
  if (currentToast) {
    currentToast.remove();
    currentToast = null;
  }

  const toast = document.createElement("div");
  toast.textContent = msg;
  toast.style.cssText = `
    position: fixed;
    top: 50%;
    right: 50%;
    padding: 8px 16px;
    background: rgb(255, 255, 100, 0.75);
    color: #000000;
    box-shadow: rgba(0, 0, 0, 0.6) 3px 3px 8px 0px;
    border-radius: 8px;
    backdrop-filter: blur(10px) saturate(180%);
    z-index: calc(infinity);
    user-select: none;
    font-size: 16px;
    font-weight: bold;
  `;

  document.body.appendChild(toast);
  currentToast = toast;

  // 自動削除
  setTimeout(() => {
    setTimeout(() => {
      toast.remove();
      if (currentToast === toast) {
        currentToast = null;
      }
    }, 200);
  }, 2000);
}
