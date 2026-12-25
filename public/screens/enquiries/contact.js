const $ = (id) => document.getElementById(id),
  form = $("contact"),
  draft = $("draft");
function clocks() {
  for (const time of document.querySelectorAll("time"))
    time.textContent = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: time.dataset.zone,
    }).format(new Date());
}
clocks();
setInterval(clocks, 15000);
function edit() {
  draft.hidden = true;
  form.hidden = false;
}
document.querySelectorAll('a[href="#write"]').forEach(
  (a) =>
    (a.onclick = () => {
      edit();
      if (a.id === "partner") $("topic").selectedIndex = 3;
    }),
);
$("edit").onclick = () => {
  edit();
  $("topic").focus();
};
function validate() {
  const translate = window.vishwvantaraTranslate ?? ((text) => text);
  for (const input of form.querySelectorAll("[required]"))
    input.setCustomValidity(
      input.value && !input.value.trim() ? translate("Please enter a value.") : "",
    );
  const phone = $("phone"),
    s = phone.value.trim();
  phone.setCustomValidity(
    s &&
      (!/^\+?[0-9 ().-]+$/.test(s) || !/^\d{7,15}$/.test(s.replace(/\D/g, "")))
      ? translate("Please enter a valid phone number.")
      : "",
  );
}
form.oninput = validate;
function compose(fields) {
  const text = Array.from(fields)
    .filter(([key, value]) => value.trim())
    .map(([key, value]) =>
      key === "Message" ? "\n" + value.trim() : key + ": " + value.trim(),
    )
    .join("\n");
  const prefix =
    "mailto:enquiry@vishwvantara.com?subject=" +
    encodeURIComponent("Vishwvantara | " + fields.get("Enquiry")) +
    "&body=";
  const url = prefix + encodeURIComponent(text.replace(/\n/g, "\r\n"));
  return {
    text,
    href: url.length > 1900 ? prefix : url,
    long: url.length > 1900,
  };
}
form.onsubmit = (e) => {
  e.preventDefault();
  validate();
  if (!form.reportValidity()) return;
  const result = compose(new FormData(form));
  $("summary").textContent = result.text;
  $("status").textContent = "";
  $("send").href = result.href;
  $("hint").textContent =
    (result.long ? "Copy your message and paste it into the draft. " : "") +
    "Send the email to enquiry@vishwvantara.com from your email app.";
  form.hidden = true;
  draft.hidden = false;
  $("review").focus({ preventScroll: true });
  draft.scrollIntoView({ block: "center" });
};
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("summary").textContent);
    $("status").textContent = "Message copied.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("summary"));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $("status").textContent =
      "Use Copy on your device to copy the selected message.";
  }
};

if (new URLSearchParams(window.location.search).get("topic") === "documentation") {
  $("topic").value = "Quality and certification documents";
}
