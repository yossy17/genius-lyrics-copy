// 歌詞抽出
export function extractLyricsText(): string {
  const nodeList = document.querySelectorAll(
    'div[class^="Lyrics__Container"] > p, div[class^="Lyrics__Container"] p'
  );
  if (!nodeList.length) return "";

  return Array.from(nodeList)
    .map((p) => (p as HTMLElement).innerText.trim())
    .filter(Boolean)
    .join("\n\n");
}
