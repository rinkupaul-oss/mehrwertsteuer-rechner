/**
 * Reine Berechnungsfunktionen ohne Netzwerkzugriff oder Speicherung.
 * Rundung auf Cent erfolgt für die einzelnen Ergebniswerte.
 */
export function roundMoney(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateVat({ amount, rate, direction = "net-to-gross", round = true }) {
  const value = Number(amount);
  const taxRate = Number(rate);

  if (!Number.isFinite(value) || value <= 0) {
    throw new Error("Bitte geben Sie einen gültigen Betrag ein. Der Betrag muss größer als 0 sein.");
  }
  if (!Number.isFinite(taxRate) || taxRate < 0 || taxRate > 100) {
    throw new Error("Bitte geben Sie einen gültigen Steuersatz ein (0 bis 100 %).");
  }
  if (!["net-to-gross", "gross-to-net"].includes(direction)) {
    throw new Error("Die gewählte Berechnungsart ist ungültig.");
  }

  const factor = 1 + taxRate / 100;
  let net;
  let gross;
  let vat;

  if (direction === "net-to-gross") {
    net = value;
    gross = value * factor;
    vat = gross - net;
  } else {
    gross = value;
    net = gross / factor;
    vat = gross - net;
  }

  if (round) {
    net = roundMoney(net);
    gross = roundMoney(gross);
    vat = roundMoney(gross - net);
  }

  return { net, vat, gross, rate: taxRate, direction };
}
