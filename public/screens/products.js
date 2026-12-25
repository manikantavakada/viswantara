const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)],
  views = all(".view"),
  menu = $("#nav"),
  toggle = $("#toggle"),
  prod = $("#product"),
  kind = $("#kind"),
  msg = $("#message"),
  drafts = {},
  notice = $("#status");
let current;
function route() {
  const id = location.hash.slice(1),
    target = document.getElementById(id);
  current =
    target?.closest(".view") || document.querySelector(".view[data-default]");
  views.forEach((v) => (v.hidden = v !== current));
  $("#pitch").textContent = current.dataset.pitch;
  document.title = current.dataset.name + " | Vishwvantara Exports";
  if (["range", "brand"].includes(id)) target.scrollIntoView();
  else window.scrollTo(0, 0);
}
window.onhashchange = route;
route();
$(".close").onclick = () => $("#enquiry").close();
function key() {
  return prod.value + " / " + kind.value;
}
function update() {
  notice.textContent = "";
  $("#email").href =
    "mailto:enquiry@vishwvantara.com?subject=" +
    encodeURIComponent(key()) +
    "&body=" +
    encodeURIComponent(msg.value);
}
function draft() {
  const translate = window.vishwvantaraTranslate ?? ((text) => text);
  const selected = prod.selectedOptions[0];
  const request = kind.value + " request for {product}";
  msg.value =
    drafts[key()] ??
    [
      translate("Dear Vishwvantara Exports,"),
      translate(request).replace("{product}", selected.textContent.trim()),
      translate("Quantity and packing:") + " ",
      translate(selected.dataset.spec) + ": ",
      translate("Destination and delivery date:") + " ",
      translate("Company and contact:") + " ",
    ].join("\n");
  update();
}
prod.onchange = kind.onchange = draft;
msg.oninput = () => {
  drafts[key()] = msg.value;
  update();
};
all("[data-ask]").forEach(
  (b) =>
    (b.onclick = () => {
      prod.value = b.dataset.product || current.dataset.name;
      kind.selectedIndex = b.dataset.ask === "sample" ? 1 : 0;
      draft();
      $("#enquiry").showModal();
    }),
);
$("#copy").onclick = async () => {
  let ok = false;
  try {
    await navigator.clipboard.writeText(msg.value);
    ok = true;
  } catch {
    msg.select();
    try {
      ok = document.execCommand("copy");
    } catch {}
  }
  notice.textContent = ok
    ? "Enquiry copied."
    : "Use Copy on the selected text.";
};
$("#print").onclick = () => window.print();
window.onbeforeprint = () => views.forEach((v) => (v.hidden = false));
window.onafterprint = () => views.forEach((v) => (v.hidden = v !== current));
