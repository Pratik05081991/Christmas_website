const form = document.querySelector("#card-form");
const recipientInput = document.querySelector("#recipient");
const messageInput = document.querySelector("#message");
const previewRecipient = document.querySelector("#preview-recipient");
const previewMessage = document.querySelector("#preview-message");
const nameCount = document.querySelector("#name-count");
const messageCount = document.querySelector("#message-count");
const shareTools = document.querySelector("#share-tools");
const shareUrlInput = document.querySelector("#share-url");
const copyButton = document.querySelector("#copy-button");
const whatsappButton = document.querySelector("#whatsapp-button");
const shareStatus = document.querySelector("#share-status");

const defaultRecipient = "Someone special";
const defaultMessage = "May your days be merry, bright, and full of little wonders.";

function updatePreview() {
  const recipient = recipientInput.value.trim();
  const message = messageInput.value.trim();

  previewRecipient.textContent = recipient || defaultRecipient;
  previewMessage.textContent = message || defaultMessage;
  nameCount.textContent = `${recipientInput.value.length} / ${recipientInput.maxLength}`;
  messageCount.textContent = `${messageInput.value.length} / ${messageInput.maxLength}`;
}

function createShareUrl() {
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("to", recipientInput.value.trim());

  if (messageInput.value.trim()) {
    url.searchParams.set("message", messageInput.value.trim());
  }

  return url.toString();
}

function updateShareActions(url) {
  shareUrlInput.value = url;
  whatsappButton.href = `https://wa.me/?text=${encodeURIComponent(`A little Christmas wish for you: ${url}`)}`;
  shareTools.hidden = false;
  shareStatus.textContent = "";
}

function syncCustomization() {
  updatePreview();

  if (!shareTools.hidden) {
    if (recipientInput.value.trim()) {
      updateShareActions(createShareUrl());
    } else {
      shareTools.hidden = true;
      shareStatus.textContent = "";
    }
  }
}

recipientInput.addEventListener("input", syncCustomization);
messageInput.addEventListener("input", syncCustomization);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  recipientInput.value = recipientInput.value.trim();

  if (!recipientInput.reportValidity()) {
    recipientInput.focus();
    return;
  }

  updatePreview();
  updateShareActions(createShareUrl());
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(shareUrlInput.value);
    shareStatus.textContent = "Link copied — ready to share.";
  } catch (error) {
    shareUrlInput.focus();
    shareUrlInput.select();
    const copied = document.execCommand("copy");
    shareStatus.textContent = copied
      ? "Link copied — ready to share."
      : "Copy wasn’t available. Select the link above to copy it.";
  }
});

const sharedUrl = new URL(window.location.href);
const sharedRecipient = sharedUrl.searchParams.get("to");
const sharedMessage = sharedUrl.searchParams.get("message");

if (sharedRecipient !== null) {
  recipientInput.value = sharedRecipient.slice(0, recipientInput.maxLength);
}

if (sharedMessage !== null) {
  messageInput.value = sharedMessage.slice(0, messageInput.maxLength);
}

updatePreview();

if (sharedRecipient !== null && recipientInput.value.trim()) {
  updateShareActions(createShareUrl());
  shareStatus.textContent = "Your personalized card is ready to share.";
}

const snowfall = document.querySelector(".snowfall");
const snowflakeCount = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 44;

for (let index = 0; index < snowflakeCount; index += 1) {
  const snowflake = document.createElement("span");
  snowflake.className = "snowflake";
  snowflake.setAttribute("aria-hidden", "true");
  snowflake.style.setProperty("--snow-left", `${Math.random() * 100}%`);
  snowflake.style.setProperty("--snow-size", `${2 + Math.random() * 3}px`);
  snowflake.style.setProperty("--snow-opacity", `${0.24 + Math.random() * 0.52}`);
  snowflake.style.setProperty("--snow-duration", `${8 + Math.random() * 13}s`);
  snowflake.style.setProperty("--snow-delay", `${-Math.random() * 18}s`);
  snowflake.style.setProperty("--snow-drift", `${Math.round(Math.random() * 100 - 50)}px`);
  snowfall.append(snowflake);
}
