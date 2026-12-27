/* The two looks of the site: "flowers" (purple, the default) and "classic" (cream and red).
   The choice is kept in this browser only, so it carries from page to page. Loaded in the
   <head> before the stylesheet, so a page never flashes in the wrong look. */
(function () {
  var root = document.documentElement, KEY = "look", button;
  function saved() {
    try { return localStorage.getItem(KEY) === "classic" ? "classic" : "flowers"; } catch (e) { return "flowers"; }
  }
  function show(look) {
    if (look === "classic") root.setAttribute("data-theme", "classic"); else root.removeAttribute("data-theme");
    if (button) button.textContent = look === "classic" ? "Flower look" : "Classic look";
  }
  show(saved());
  document.addEventListener("DOMContentLoaded", function () {
    button = document.querySelector(".look");
    if (!button) return;
    button.hidden = false;
    show(saved());
    button.addEventListener("click", function () {
      var look = root.getAttribute("data-theme") === "classic" ? "flowers" : "classic";
      try { localStorage.setItem(KEY, look); } catch (e) {}
      show(look);
    });
  });
  /* another tab changed it, or the page came back from the back button */
  window.addEventListener("storage", function (e) { if (e.key === KEY) show(saved()); });
  window.addEventListener("pageshow", function () { show(saved()); });
})();
