import type { SelectedElement } from "./main.ts";

function correctFontSize(
  originalSize: number,
  containerDraft: HTMLDivElement,
  contentDraft: HTMLParagraphElement,
) {
  // chi cho text max dc 56% tong height theo ly thuyet cua container
  let maxHeight = containerDraft.clientHeight * 0.56;

  let start = 1;
  let end = originalSize;
  let size = start;
  let currentSize = parseFloat(contentDraft.style.fontSize) || originalSize;

  const isOverflow = () => {
    return (
      contentDraft.scrollWidth > contentDraft.clientWidth ||
      contentDraft.getBoundingClientRect().height > maxHeight
    );
  };

  if (!isOverflow() && currentSize >= originalSize) {
    return originalSize;
  }

  // Neu da tran thi phai nho lai
  // Neu chua tran thi rang tim lon len

  if (isOverflow()) {
    end = currentSize;
  } else {
    start = currentSize;
  }

  while (start <= end) {
    let mid = Math.floor((start + end) / 2);
    contentDraft.style.fontSize = `${mid}px`;

    if (isOverflow()) {
      end = mid - 1;
    } else {
      size = mid;
      start = mid + 1;
    }
  }

  let result = Math.floor(size);
  contentDraft.style.fontSize = `${result}px`;
  return result;
}

export function setContent(
  ui: SelectedElement,
  text: string,
  originalSize: number,
) {
  ui.content.style.fontSize = `${originalSize}px`;
  ui.contentDraft.style.fontSize = `${originalSize}px`;

  text = ui.inputText.value;
  ui.content.textContent = text;
  ui.contentDraft.textContent = text;

  let size = correctFontSize(originalSize, ui.containerDraft, ui.contentDraft);

  ui.content.style.fontSize = `${size}px`;

  if (ui.content.clientHeight > size * 1.6) {
    // >=2 lines
    ui.content.style.textAlign = "justify";
    ui.content.style.textAlignLast = "justify";
  } else {
    // 1 line
    ui.content.style.textAlign = "left";
    ui.content.style.textAlignLast = "auto";
  }
}
