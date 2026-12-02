// Some browsers lack Nepali ICU data. Keep Gregorian dates unambiguous and
// native digits consistent between the server and browser, as in College.
const nepaliDecimal = new Intl.NumberFormat("en-IN", {
  numberingSystem: "deva", maximumFractionDigits: 2,
});
const nepaliPercent = new Intl.NumberFormat("en-IN", {
  numberingSystem: "deva", style: "percent", maximumFractionDigits: 2,
});

export function nepaliNumber(value: number, percent = false): string {
  // Nepal uses South Asian digit grouping; en-IN has reliable browser ICU data.
  return (percent ? nepaliPercent : nepaliDecimal).format(value);
}

export function nepaliDigits(value: string): string {
  return value.replace(/\d/g, (digit) => "०१२३४५६७८९"[Number(digit)]);
}

export function nepaliTimestamp(value: string): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    timeZone: "Asia/Dhaka", numberingSystem: "latn",
  }).formatToParts(new Date(value));
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)!.value;
  return nepaliDigits(`${part("year")}-${part("month")}-${part("day")} ${part("hour")}:${part("minute")}`);
}
