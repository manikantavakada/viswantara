const form = document.querySelector("#trade"),
  product = document.querySelector("#product");
document.querySelectorAll("[data-choice]").forEach(
  (link) =>
    (link.onclick = () => {
      product.value = link.dataset.choice;
    }),
);
form.onsubmit = (e) => {
  e.preventDefault();
  const body = Array.from(
    new FormData(form),
    ([key, value]) => key + ": " + value,
  ).join("\r\n");
  location.href =
    "mailto:enquiry@vishwvantara.com?subject=" +
    encodeURIComponent("Vishvanta enquiry — " + product.value) +
    "&body=" +
    encodeURIComponent(body);
};

const filters = [...document.querySelectorAll(".filters button")],
  tiles = [...document.querySelectorAll(".tiles article")],
  viewer = document.querySelector("dialog");
filters.forEach(
  (btn, i) =>
    (btn.onclick = () => {
      filters.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      tiles.forEach(
        (t) => (t.hidden = i !== 0 && Number(t.dataset.kind) !== i - 1),
      );
    }),
);
tiles.forEach(
  (t) =>
    (t.querySelector(".zoom").onclick = () => {
      const pic = t.querySelector("img"),
        large = viewer.querySelector("img");
      large.src = pic.src;
      large.alt = pic.alt;
      viewer.querySelector("h3").textContent =
        t.querySelector("a").dataset.choice;
      viewer.showModal();
    }),
);
viewer.querySelector("button").onclick = () => viewer.close();
viewer.onclick = (e) => {
  if (e.target === viewer) viewer.close();
};
