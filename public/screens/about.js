const btn = document.getElementById("menuToggle"),
  nav = document.getElementById("mainNav");
btn.addEventListener("click", () => {
  let open = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", String(open));
  btn.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  btn.textContent = open ? "×" : "☰";
});
if (document.getElementById("year"))
  document.getElementById("year").textContent = new Date().getFullYear();
