// Diplodoc saves the preference in this tab, but React hydrates the static
// article with its original medium-size class. Apply the saved size once.
// Subsequent changes are handled by the reader's own settings control.
try {
  const size = sessionStorage.getItem("textSize");
  if (size === "s" || size === "l") {
    const prefix = "dc-doc-page__body_text-size_";
    document
      .querySelector("main .dc-doc-page__body")
      ?.classList.replace(prefix + "m", prefix + size);
  }
} catch {
  // Storage may be disabled. The in-page controls still work.
}
