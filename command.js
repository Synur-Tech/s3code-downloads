const command = document.querySelector("#command");
const copyButton = document.querySelector("#copy");
const statusText = document.querySelector("#copy-status");

if (command && copyButton && statusText && navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    if (copyButton.getAttribute("aria-disabled") === "true") return;
    copyButton.setAttribute("aria-disabled", "true");
    statusText.textContent = "Copying…";
    try {
      await navigator.clipboard.writeText(command.textContent);
      statusText.textContent = "Copied. Paste into Terminal to download.";
    } catch {
      window.getSelection()?.selectAllChildren(command);
      statusText.textContent = "Press Command + C to copy the selected command.";
    } finally {
      copyButton.removeAttribute("aria-disabled");
    }
  });
}
