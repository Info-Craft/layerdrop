// The only place to change after publication: paste the plugin's Figma Community address here.
// While it is empty, every page says the plugin is not published yet and shows no install link.
var COMMUNITY_URL = "https://www.figma.com/community/plugin/1700656590680542626";

if (COMMUNITY_URL) {
  document.querySelectorAll("[data-community-link]").forEach(function (el) {
    if (el.tagName === "A") el.href = COMMUNITY_URL;
    el.hidden = false;
  });
  document.querySelectorAll("[data-community-pending]").forEach(function (el) {
    el.hidden = true;
  });
}

// The extension's Chrome Web Store address. Set before review ended: publish the site only once the extension is approved,
// or the install button leads to a page that is not public yet.
var CHROME_STORE_URL = "";

if (CHROME_STORE_URL) {
  document.querySelectorAll("[data-chrome-link]").forEach(function (el) {
    if (el.tagName === "A") el.href = CHROME_STORE_URL;
    el.hidden = false;
  });
  document.querySelectorAll("[data-chrome-pending]").forEach(function (el) {
    el.hidden = true;
  });
}
