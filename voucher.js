// Slevové kódy jsou jednorázové. Každý návštěvník začne jiným, a když nefunguje, vezme si další.
// Bez skriptu zůstane vidět první kód.
for (const box of document.querySelectorAll(".voucher")) {
  const code = box.querySelector("code");
  const codes = box.dataset.codes.split(" ");
  for (let i = codes.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [codes[i], codes[j]] = [codes[j], codes[i]];
  }
  let turn = 0;
  code.textContent = codes[0];
  const button = (text, act) => {
    const element = document.createElement("button");
    element.type = "button";
    element.textContent = text;
    element.addEventListener("click", act);
    box.append(element);
    return element;
  };
  const copy = button("Copy", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      copy.textContent = "Copied";
    } catch {
      getSelection().selectAllChildren(code);
      copy.textContent = "Selected";
    }
  });
  if (codes.length > 1) button("It does not work, show another", () => {
    turn = (turn + 1) % codes.length;
    code.textContent = codes[turn];
    copy.textContent = "Copy";
  });
}
