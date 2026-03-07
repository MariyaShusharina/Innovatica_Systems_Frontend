export function getLanguageName(locale: string, displayLocale: string = "en") {
  const displayNames = new Intl.DisplayNames([displayLocale], { type: "language" });
  return displayNames.of(locale);
}
