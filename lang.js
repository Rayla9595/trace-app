// Picks Chinese or English: ?lang=zh / ?lang=en in the link first, then the visitor's last choice, then the
// browser's language. Runs in <head>, before the page shows, so the other language never flashes.
(function () {
  var asked = new URLSearchParams(location.search).get("lang");
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var lang = asked || saved || ((navigator.language || "").toLowerCase().indexOf("zh") === 0 ? "zh" : "en");
  if (lang !== "zh" && lang !== "en") lang = "en";
  if (asked) { try { localStorage.setItem("lang", lang); } catch (e) {} }
  var root = document.documentElement;
  root.setAttribute("data-lang", lang);
  root.lang = lang === "zh" ? "zh-Hans" : "en";
  var title = document.querySelector('meta[name="title-' + lang + '"]');
  if (title) document.title = title.content;
})();
