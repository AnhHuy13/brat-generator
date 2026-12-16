import "../css/style.css";
import { setContent } from "./setText.ts";

export interface SelectedElement {
  inputText: HTMLInputElement;
  inputThemeChoose: HTMLSelectElement;
  content: HTMLParagraphElement;
  container: HTMLDivElement;
  contentDraft: HTMLParagraphElement;
  containerDraft: HTMLDivElement;
}

function checkedQuerySelector<T extends Element>(selector: string): T {
  const el = document.querySelector<T>(selector);
  if (!el) {
    throw new Error(`Selector ${selector} isn't valid!`);
  }
  return el;
}

function getUI(): SelectedElement {
  let inputText = checkedQuerySelector<HTMLInputElement>("#input");
  let inputThemeChoose = checkedQuerySelector<HTMLSelectElement>("#background");

  let content = checkedQuerySelector<HTMLParagraphElement>("#content");
  let container = checkedQuerySelector<HTMLDivElement>("#canvas");

  let contentDraft =
    checkedQuerySelector<HTMLParagraphElement>("#content-draft");
  let containerDraft = checkedQuerySelector<HTMLDivElement>("#canvas-draft");

  return {
    inputText,
    inputThemeChoose,
    content,
    container,
    contentDraft,
    containerDraft,
  };
}

document.addEventListener("DOMContentLoaded", () => {
  const ORIGINAL_SIZE = 120;
  const ui: SelectedElement = getUI();

  ui.inputText.addEventListener("input", () => {
    setContent(ui, ui.inputText.value, ORIGINAL_SIZE);
  });

  ui.inputThemeChoose.addEventListener("change", () => {
    let a = document.documentElement as HTMLElement;
    a.dataset.theme = ui.inputThemeChoose.value.toLowerCase();
  });
});
