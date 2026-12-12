import { calculateVat } from "./calculator.js";
import "./styles.css";

const app = document.querySelector("#app");
const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });
const percent = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 });

const faqs = [
  ["Wie berechne ich die Mehrwertsteuer von Netto zu Brutto?", "Multiplizieren Sie den Netto-Betrag mit 1 plus dem Steuersatz. Bei 19 % rechnen Sie also mit 1,19."],
  ["Wie rechne ich die Mehrwertsteuer aus einem Brutto-Betrag heraus?", "Teilen Sie den Brutto-Betrag durch 1 plus den Steuersatz. Bei 19 % teilen Sie durch 1,19."],
  ["Welche Mehrwertsteuersätze gibt es in Deutschland?", "Der Regelsatz beträgt 19 %. Für bestimmte Waren und Dienstleistungen gilt der ermäßigte Satz von 7 %."],
  ["Werden meine Daten gespeichert?", "Nein. Die Berechnung erfolgt ausschließlich in Ihrem Browser."]
];

function renderCalculator() {
  document.title = "Mehrwertsteuer-Rechner 2026 – Netto/Brutto mit 19 % & 7 %";
  app.innerHTML = `
    <header class="site-header">
      <a class="brand" href="/" aria-label="Mehrwertsteuer-Rechner Startseite">
        <span class="brand-mark">€</span><span>Mehrwertsteuer<span class="brand-light">Rechner</span></span>
      </a>
      <span class="header-note">Kostenlos · Ohne Anmeldung</span>
    </header>
    <main class="container">
      <section class="hero">
        <p class="eyebrow">Einfach. Schnell. Transparent.</p>
        <h1>Mehrwertsteuer-Rechner</h1>
        <p class="intro">Berechnen Sie schnell und einfach Netto, Brutto und Mehrwertsteuer. Wählen Sie 19 %, 7 % oder geben Sie einen eigenen Steuersatz ein.</p>
      </section>

      <section class="calculator card" aria-labelledby="calculator-title">
        <div class="section-heading">
          <div><p class="eyebrow">Online-Rechner</p><h2 id="calculator-title">Betrag berechnen</h2></div>
          <span class="lock-label"><span aria-hidden="true">●</span> Lokal im Browser</span>
        </div>
        <form id="vat-form" novalidate>
          <div class="field">
            <label for="amount">Betrag eingeben</label>
            <div class="amount-wrap"><span aria-hidden="true">€</span><input id="amount" name="amount" type="text" inputmode="decimal" autocomplete="off" placeholder="z. B. 100,00" aria-describedby="amount-error" /></div>
            <p class="error" id="amount-error" role="alert"></p>
          </div>

          <fieldset class="field">
            <legend>Berechnungsart</legend>
            <label class="choice"><input type="radio" name="direction" value="net-to-gross" checked /><span><strong>Netto → Brutto</strong><small>Mehrwertsteuer hinzufügen</small></span></label>
            <label class="choice"><input type="radio" name="direction" value="gross-to-net" /><span><strong>Brutto → Netto</strong><small>Mehrwertsteuer herausrechnen</small></span></label>
          </fieldset>

          <fieldset class="field">
            <legend>Mehrwertsteuersatz</legend>
            <div class="rate-options">
              <label class="rate-option"><input type="radio" name="rate-choice" value="19" checked /><span>19 %<small>Regelsatz</small></span></label>
              <label class="rate-option"><input type="radio" name="rate-choice" value="7" /><span>7 %<small>Ermäßigter Satz</small></span></label>
              <label class="rate-option"><input type="radio" name="rate-choice" value="custom" /><span>Eigener Satz<small>Individuell</small></span></label>
            </div>
            <div id="custom-rate-wrap" class="custom-rate" hidden>
              <label for="custom-rate">Eigener Steuersatz (%)</label>
              <input id="custom-rate" type="number" min="0" max="100" step="0.01" placeholder="z. B. 10" />
              <p class="error" id="rate-error" role="alert"></p>
            </div>
          </fieldset>

          <label class="rounding"><input id="rounding" type="checkbox" checked /> Auf 2 Nachkommastellen runden</label>
          <div class="form-actions">
            <button class="button button-primary" type="submit">Berechnen</button>
            <button class="button button-secondary" id="reset" type="button">Zurücksetzen</button>
          </div>
        </form>

        <section id="result" class="result" aria-live="polite" hidden>
          <div class="result-top"><div><p class="eyebrow">Ihre Berechnung</p><h2>Ergebnis</h2></div><span class="result-check" aria-hidden="true">✓</span></div>
          <div class="result-grid">
            <div class="result-item"><span>Netto-Betrag</span><strong id="result-net">–</strong></div>
            <div class="result-item highlight"><span>Mehrwertsteuer</span><strong id="result-vat">–</strong></div>
            <div class="result-item"><span>Brutto-Betrag</span><strong id="result-gross">–</strong></div>
          </div>
          <div class="result-meta"><span>Verwendeter Steuersatz</span><strong id="result-rate">–</strong></div>
          <div class="result-meta"><span>Berechnungsart</span><strong id="result-direction">–</strong></div>
          <button class="button button-copy" id="copy" type="button">Ergebnis kopieren</button>
          <p id="copy-status" class="copy-status" role="status"></p>
        </section>
      </section>

      <aside class="privacy-note"><span class="privacy-icon" aria-hidden="true">♢</span><div><strong>Hinweis zum Datenschutz</strong><p>Alle Berechnungen erfolgen direkt in Ihrem Browser. Es werden keine Eingaben gespeichert oder an einen Server gesendet.</p></div></aside>

      <section class="content-section">
        <h2>So funktioniert der MwSt Rechner</h2>
        <p>Mit diesem Netto Brutto Rechner können Sie die Mehrwertsteuer für einen Betrag hinzufügen oder aus einem Bruttopreis herausrechnen. Geben Sie Ihren Betrag ein und wählen Sie den passenden Steuersatz.</p>
        <div class="formula-grid">
          <article class="formula-card"><h3>Netto zu Brutto</h3><p>Netto × (1 + Steuersatz / 100) = Brutto</p><span>Beispiel: 100,00 € × 1,19 = 119,00 €</span></article>
          <article class="formula-card"><h3>Brutto zu Netto</h3><p>Brutto ÷ (1 + Steuersatz / 100) = Netto</p><span>Beispiel: 119,00 € ÷ 1,19 = 100,00 €</span></article>
        </div>
      </section>

      <section class="content-section faq-section">
        <h2>Häufige Fragen</h2>
        ${faqs.map(([q,a]) => `<details class="faq"><summary>${q}</summary><p>${a}</p></details>`).join("")}
      </section>

      <aside class="disclaimer"><strong>Rechtlicher Hinweis</strong><p>Dieser Rechner dient nur zur allgemeinen Information und ersetzt keine steuerliche oder rechtliche Beratung. Bitte prüfen Sie die Ergebnisse vor der Verwendung. Die tatsächliche steuerliche Behandlung kann vom Einzelfall abhängen.</p></aside>
    </main>
    <footer class="site-footer"><span>© ${new Date().getFullYear()} Mehrwertsteuer-Rechner</span><nav aria-label="Rechtliche Informationen"><a href="/impressum/">Impressum</a><a href="/datenschutz/">Datenschutz</a></nav></footer>
  `;

  const form = document.querySelector("#vat-form");
  const amountInput = document.querySelector("#amount");
  const customRateWrap = document.querySelector("#custom-rate-wrap");
  const customRateInput = document.querySelector("#custom-rate");
  const result = document.querySelector("#result");
  let lastResult = null;

  document.querySelectorAll('input[name="rate-choice"]').forEach(input => {
    input.addEventListener("change", () => {
      customRateWrap.hidden = input.value !== "custom" || !input.checked;
      document.querySelector("#rate-error").textContent = "";
    });
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    document.querySelector("#amount-error").textContent = "";
    document.querySelector("#rate-error").textContent = "";
    document.querySelector("#copy-status").textContent = "";

    const amount = parseGermanNumber(amountInput.value);
    if (amount === null) {
      document.querySelector("#amount-error").textContent = "Bitte geben Sie einen gültigen Betrag ein.";
      amountInput.focus();
      return;
    }
    if (amount <= 0) {
      document.querySelector("#amount-error").textContent = "Der Betrag muss größer als 0 sein.";
      amountInput.focus();
      return;
    }

    const rateChoice = document.querySelector('input[name="rate-choice"]:checked').value;
    const rate = rateChoice === "custom" ? Number(customRateInput.value) : Number(rateChoice);
    if (!Number.isFinite(rate) || rate < 0 || rate > 100 || (rateChoice === "custom" && customRateInput.value.trim() === "")) {
      document.querySelector("#rate-error").textContent = "Bitte geben Sie einen gültigen Steuersatz ein.";
      customRateInput.focus();
      return;
    }

    try {
      const direction = document.querySelector('input[name="direction"]:checked').value;
      lastResult = calculateVat({ amount, rate, direction, round: document.querySelector("#rounding").checked });
      showResult(lastResult);
      result.hidden = false;
    } catch (error) {
      document.querySelector("#amount-error").textContent = error.message;
    }
  });

  function showResult(data) {
    document.querySelector("#result-net").textContent = euro.format(data.net);
    document.querySelector("#result-vat").textContent = euro.format(data.vat);
    document.querySelector("#result-gross").textContent = euro.format(data.gross);
    document.querySelector("#result-rate").textContent = `${percent.format(data.rate)} %`;
    document.querySelector("#result-direction").textContent = data.direction === "net-to-gross" ? "Netto → Brutto" : "Brutto → Netto";
  }

  document.querySelector("#copy").addEventListener("click", async () => {
    if (!lastResult) return;
    const text = [
      "Ergebnis – Mehrwertsteuer-Rechner",
      `Netto-Betrag: ${euro.format(lastResult.net)}`,
      `Mehrwertsteuer (${percent.format(lastResult.rate)} %): ${euro.format(lastResult.vat)}`,
      `Brutto-Betrag: ${euro.format(lastResult.gross)}`,
      `Berechnungsart: ${lastResult.direction === "net-to-gross" ? "Netto → Brutto" : "Brutto → Netto"}`
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      document.querySelector("#copy-status").textContent = "Ergebnis wurde kopiert.";
    } catch {
      document.querySelector("#copy-status").textContent = "Kopieren nicht möglich. Bitte markieren Sie das Ergebnis manuell.";
    }
  });

  document.querySelector("#reset").addEventListener("click", () => {
    form.reset();
    customRateWrap.hidden = true;
    result.hidden = true;
    lastResult = null;
    document.querySelector("#amount-error").textContent = "";
    document.querySelector("#rate-error").textContent = "";
    document.querySelector("#copy-status").textContent = "";
    amountInput.focus();
  });
}

function parseGermanNumber(raw) {
  const value = String(raw).trim().replace(/\s/g, "").replace(/€/g, "");
  if (!value || !/^[+-]?(?:\d{1,3}(?:\.\d{3})*|\d+)?(?:,\d+)?$/.test(value)) return null;
  const parsed = Number(value.replace(/\./g, "").replace(",", "."));
  return Number.isFinite(parsed) ? parsed : null;
}

function renderLegalPage(type) {
  const isPrivacy = type === "datenschutz";
  const title = isPrivacy ? "Datenschutzerklärung" : "Impressum";
  document.title = `${title} – Mehrwertsteuer-Rechner`;
  app.innerHTML = `
    <header class="site-header"><a class="brand" href="/"><span class="brand-mark">€</span><span>Mehrwertsteuer<span class="brand-light">Rechner</span></span></a><a class="back-link" href="/">Zum Rechner</a></header>
    <main class="container legal-page">
      <p class="eyebrow">Rechtliche Informationen</p><h1>${title}</h1>
      ${isPrivacy ? `
        <h2>1. Verantwortlicher</h2><p>[Name/Firma des Betreibers]<br />[Vollständige Anschrift]<br />E-Mail: [Kontakt-E-Mail]</p>
        <h2>2. Verarbeitung bei Nutzung des Rechners</h2><p>Die Berechnung findet ausschließlich lokal in Ihrem Browser statt. Die von Ihnen eingegebenen Beträge und Steuersätze werden durch diese Anwendung nicht an unseren Server übertragen und nicht durch die Anwendung gespeichert.</p>
        <h2>3. Server-Protokolle und Hosting</h2><p>Beim Aufruf der Website kann der Hosting-Anbieter technisch erforderliche Zugriffsdaten (z. B. IP-Adresse, Zeitpunkt, angeforderte Datei und Browserinformationen) in Server-Logfiles verarbeiten. Ergänzen Sie hier die tatsächlichen Angaben Ihres Hosting-Anbieters, Rechtsgrundlage und Speicherdauer.</p>
        <h2>4. Ihre Rechte</h2><p>Betroffene Personen haben nach Maßgabe der gesetzlichen Voraussetzungen Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Kontaktieren Sie dazu den oben genannten Verantwortlichen.</p>
        <h2>5. Cookies und externe Dienste</h2><p>Die Rechnerfunktion setzt keine Cookies und bindet standardmäßig keine externen Analyse- oder Werbedienste ein. Falls Sie später Werbung, Affiliate-Dienste, Analysewerkzeuge oder externe Inhalte integrieren, muss diese Erklärung entsprechend aktualisiert werden.</p>
      ` : `
        <h2>Angaben gemäß § 5 DDG</h2><p>[Vollständiger Name oder Unternehmensname]<br />[Rechtsform, falls zutreffend]<br />[Straße und Hausnummer]<br />[Postleitzahl und Ort]<br />[Land]</p>
        <h2>Kontakt</h2><p>Telefon: [Telefonnummer, falls vorhanden]<br />E-Mail: [Kontakt-E-Mail]</p>
        <h2>Umsatzsteuer-Identifikationsnummer</h2><p>[USt-IdNr., sofern vorhanden und anzugeben]</p>
        <h2>Verantwortlich für den Inhalt</h2><p>[Name und ladungsfähige Anschrift, sofern erforderlich]</p>
        <p class="legal-warning">Bitte ersetzen Sie sämtliche Platzhalter vor der Veröffentlichung durch zutreffende Angaben und lassen Sie die rechtlichen Pflichtangaben prüfen.</p>
      `}
    </main>
    <footer class="site-footer"><span>© ${new Date().getFullYear()} Mehrwertsteuer-Rechner</span><nav><a href="/impressum/">Impressum</a><a href="/datenschutz/">Datenschutz</a></nav></footer>
  `;
}

const path = window.location.pathname.replace(/\/+$/, "") || "/";
if (path === "/impressum") renderLegalPage("impressum");
else if (path === "/datenschutz") renderLegalPage("datenschutz");
else renderCalculator();
