// pt/ and old bookmarks arrive as index.html#pt: send them to the fitness page.
if (window.location.hash === "#pt") {
  window.location.replace("personal-trainer/index.html");
}
