// Tlačítko, které zkopíruje celý blok s příkazem. Bez skriptu zůstane jen text k označení.
for (const block of document.querySelectorAll("pre")) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Copy";
  const box = document.createElement("div");
  box.className = "copy";
  block.replaceWith(box);
  box.append(block, button);
  let timer;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(block.textContent.trim());
      button.textContent = "Copied";
    } catch {
      // Prohlížeč kopírování nedovolil, text aspoň označíme.
      getSelection().selectAllChildren(block);
      button.textContent = "Selected";
    }
    clearTimeout(timer);
    timer = setTimeout(() => { button.textContent = "Copy"; }, 2000);
  });
}
