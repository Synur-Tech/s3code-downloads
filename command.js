const command = document.querySelector("#command");
const copyButton = document.querySelector("#copy");
const statusText = document.querySelector("#copy-status");

// Preview hosts have no custom DNS yet. Only run the exact checked-in script.
if (command && /^https:\/\/[a-z0-9-]+\.pages\.dev$/.test(location.origin)) {
  const digest = "94b5f16fcb186f486385c1436dd94178297af3650bb248c817464fb2b7f44674";
  command.textContent = `script=$(curl -qfsS ${location.origin}/install.sh) && printf '%s\\n' "$script" | shasum -a 256 -c <(echo '${digest}  -') && /bin/bash -c "$script"`;
}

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
