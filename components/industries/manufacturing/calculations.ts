function grams(value: number, label: string, message?: string) {
  if (!Number.isFinite(value) || value < 0 || value > 100000000)
    throw new Error(message ?? `${label} must be from 0 to 100,000,000 kg.`);
  return Math.round(value * 1000);
}
export function steelWeight(
  gross: number,
  tare: number,
  allocations: number[],
) {
  const grossGrams = grams(gross, "Gross"),
    tareGrams = grams(tare, "Tare");
  if (tareGrams > grossGrams)
    throw new Error("Tare cannot exceed gross weight.");
  const net = grossGrams - tareGrams;
  const allocated = allocations.reduce(
    (sum, value) => sum + grams(value, "Allocation"),
    0,
  );
  return {
    net: net / 1000,
    allocated: allocated / 1000,
    remaining: (net - allocated) / 1000,
  };
}
export function riceMassBalance(
  input: number,
  outputs: { headRice: number; brokenRice: number; bran: number; husk: number },
) {
  const intake = grams(input, "Input");
  if (intake === 0) throw new Error("Input must be at least 0.001 kg.");
  const head = grams(outputs.headRice, "Head rice"),
    broken = grams(outputs.brokenRice, "Broken rice"),
    bran = grams(outputs.bran, "Bran"),
    husk = grams(outputs.husk, "Husk");
  const recorded = head + broken + bran + husk;
  return {
    recorded: recorded / 1000,
    unassigned: (intake - recorded) / 1000,
    headRicePercent: (head / intake) * 100,
    ricePercent: ((head + broken) / intake) * 100,
  };
}

export function feedBalance(input: number, large: number, small: number, bulk: number,
  messages?: { invalidWeight: string; minimum: string; invalidCount: string },
) {
  const batch = grams(input, "Batch", messages?.invalidWeight);
  if (!batch) throw new Error(messages?.minimum ?? "Batch must be at least 0.001 kg.");
  if (![large, small].every(count => Number.isInteger(count) && count >= 0 && count <= 100000000))
    throw new Error(messages?.invalidCount ?? "Enter whole bag counts from 0 to 100,000,000.");
  const bagged = large * 50 + small * 25;
  const recorded = bagged * 1000 + grams(bulk, "Bulk feed", messages?.invalidWeight);
  return { bagged, recorded: recorded / 1000, unassigned: (batch - recorded) / 1000 };
}
