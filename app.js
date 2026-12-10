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
const recipientMaxCodePoints = 40;
const messageMaxCodePoints = 180;

function countCodePoints(value) {
  let count = 0;

  for (let index = 0; index < value.length; index += 1) {
    if (value.codePointAt(index) > 0xffff) {
      index += 1;
    }

    count += 1;
  }

  return count;
}

function limitCodePoints(value, maxLength) {
  let end = 0;
  let count = 0;

  while (end < value.length && count < maxLength) {
    const codePoint = value.codePointAt(end);
    end += codePoint > 0xffff ? 2 : 1;
    count += 1;
  }

  return value.slice(0, end);
}

function constrainInput(input, maxLength) {
  const originalValue = input.value;
  const limitedValue = limitCodePoints(originalValue, maxLength);

  if (originalValue === limitedValue) {
    return;
  }

  const selectionStart = input.selectionStart;
  const selectionEnd = input.selectionEnd;
  const limitedStart = selectionStart === null
    ? limitedValue.length
    : limitCodePoints(originalValue.slice(0, selectionStart), maxLength).length;
  const limitedEnd = selectionEnd === null
    ? limitedStart
    : limitCodePoints(originalValue.slice(0, selectionEnd), maxLength).length;

  input.value = limitedValue;

  if (selectionStart !== null && selectionEnd !== null) {
    input.setSelectionRange(limitedStart, limitedEnd);
  }
}

function normalizeRecipient(value) {
  return limitCodePoints(
    value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim(),
    recipientMaxCodePoints,
  );
}

function normalizeMessage(value) {
  return limitCodePoints(
    value
      .replace(/\r\n?/g, "\n")
      .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
      .trim(),
    messageMaxCodePoints,
  );
}

function updatePreview() {
  const recipient = recipientInput.value.trim();
  const message = messageInput.value.trim();

  previewRecipient.textContent = recipient || defaultRecipient;
  previewMessage.textContent = message || defaultMessage;
  nameCount.textContent = `${countCodePoints(recipientInput.value)} / ${recipientMaxCodePoints}`;
  messageCount.textContent = `${countCodePoints(messageInput.value)} / ${messageMaxCodePoints}`;
}

function createShareUrl() {
  const url = new URL(window.location.href);
  const recipient = normalizeRecipient(recipientInput.value);
  const message = normalizeMessage(messageInput.value);

  url.search = "";
  url.hash = "";
  url.searchParams.set("to", recipient);

  if (message) {
    url.searchParams.set("message", message);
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
  constrainInput(recipientInput, recipientMaxCodePoints);
  constrainInput(messageInput, messageMaxCodePoints);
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
  recipientInput.value = normalizeRecipient(recipientInput.value);
  messageInput.value = normalizeMessage(messageInput.value);
  updatePreview();

  if (!recipientInput.reportValidity()) {
    recipientInput.focus();
    return;
  }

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

const sharedParams = new URLSearchParams(window.location.search);
const rawRecipient = sharedParams.get("to");
const rawMessage = sharedParams.get("message");
const sharedRecipient = rawRecipient === null ? null : normalizeRecipient(rawRecipient);
const sharedMessage = rawMessage === null ? null : normalizeMessage(rawMessage);

if (sharedRecipient) {
  document.body.classList.add("recipient-view");
  document.querySelector(".maker").setAttribute("aria-label", "Merry Christmas greeting card");
  document.querySelector(".card").setAttribute("aria-label", "Personalized Merry Christmas card");
  previewRecipient.textContent = sharedRecipient;
  previewMessage.textContent = sharedMessage || defaultMessage;
} else {
  if (sharedRecipient !== null) {
    recipientInput.value = sharedRecipient;
  }

  if (sharedMessage !== null) {
    messageInput.value = sharedMessage;
  }

  updatePreview();
}

const snowfall = document.querySelector(".snowfall");
const snowflakeCount = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 38;

for (let index = 0; index < snowflakeCount; index += 1) {
  const snowflake = document.createElement("span");
  snowflake.className = "snowflake";
  snowflake.setAttribute("aria-hidden", "true");
  snowflake.style.setProperty("--snow-left", `${Math.random() * 100}%`);
  snowflake.style.setProperty("--snow-size", `${2 + Math.random() * 3.5}px`);
  snowflake.style.setProperty("--snow-opacity", `${0.28 + Math.random() * 0.54}`);
  snowflake.style.setProperty("--snow-blur", `${Math.random() * 0.65}px`);
  snowflake.style.setProperty("--snow-duration", `${10 + Math.random() * 12}s`);
  snowflake.style.setProperty("--snow-delay", `${-Math.random() * 20}s`);
  snowflake.style.setProperty("--snow-mid-drift", `${Math.round(Math.random() * 52 - 26)}px`);
  snowflake.style.setProperty("--snow-drift", `${Math.round(Math.random() * 90 - 45)}px`);
  snowfall.append(snowflake);
}
