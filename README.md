# Mehrwertsteuer-Rechner

Eine schlanke, mobile-first Webanwendung zur Berechnung von Netto, Brutto und Mehrwertsteuer. Die Berechnung läuft vollständig im Browser; die Anwendung übermittelt keine Rechner-Eingaben an einen Server.

## Voraussetzungen

- Node.js 20 oder neuer
- npm

## Lokal starten (Windows / PowerShell)

1. ZIP entpacken.
2. Den Projektordner in VS Code öffnen.
3. In VS Code **Terminal → New Terminal** wählen.
4. Befehle ausführen:

```powershell
npm install
npm test
npm run build
npm run dev
```

Vite zeigt anschließend eine lokale Adresse an, normalerweise `http://localhost:5173/`.

## Netlify-Deployment (empfohlen: GitHub-Verbindung)

Die Datei `netlify.toml` ist bereits eingerichtet. Netlify verwendet automatisch:

- Build command: `npm run build`
- Publish directory: `dist`
- Node.js: Version 20 (über `.nvmrc`)

### 1. GitHub-Repository erstellen

1. Melden Sie sich bei GitHub an und erstellen Sie ein neues Repository, z. B. `mehrwertsteuer-rechner`.
2. Öffnen Sie den entpackten Projektordner in VS Code.
3. Öffnen Sie das Terminal und führen Sie die folgenden Befehle aus (ersetzen Sie die URL durch Ihre Repository-URL):

```powershell
git init
git add .
git commit -m "Initial Mehrwertsteuer Rechner"
git branch -M main
git remote add origin https://github.com/IHR-GITHUB-NAME/mehrwertsteuer-rechner.git
git push -u origin main
```

Falls Git noch nicht installiert oder eingerichtet ist, installieren Sie Git for Windows und starten Sie VS Code danach neu.

### 2. Netlify mit GitHub verbinden

1. Öffnen Sie https://app.netlify.com/ und melden Sie sich an.
2. Wählen Sie **Add new project** bzw. **Import an existing project**.
3. Wählen Sie **GitHub** und autorisieren Sie Netlify.
4. Wählen Sie das Repository `mehrwertsteuer-rechner`.
5. Prüfen Sie die Build-Einstellungen:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Base directory: leer lassen (Projekt-Root)
6. Klicken Sie auf **Deploy**.
7. Nach erfolgreichem Build erhalten Sie eine öffentliche `*.netlify.app`-Adresse.

Bei späteren Änderungen genügt ein Commit und `git push`; Netlify baut und veröffentlicht die neue Version automatisch.

## Alternative: manueller Deploy ohne GitHub

1. Im Projektordner ausführen:

```powershell
npm install
npm test
npm run build
```

2. Öffnen Sie https://app.netlify.com/drop und melden Sie sich an.
3. Ziehen Sie ausschließlich den erzeugten `dist`-Ordner in den Deploy-Bereich.

Wichtig: Ein manueller Upload des `dist`-Ordners führt keinen Build aus. Deshalb muss `npm run build` vorher erfolgreich abgeschlossen sein.

## Nach dem ersten Deploy prüfen

- Startseite und Rechner laden.
- `https://IHRE-DOMAIN/impressum/` und `https://IHRE-DOMAIN/datenschutz/` direkt in einem neuen Tab öffnen. Die Netlify-Rewrite-Regel ist bereits enthalten.
- Auf Mobilgerät und Desktop testen.
- Testen: 100,00 € netto bei 19 % ergibt 119,00 € brutto; 119,00 € brutto bei 19 % ergibt 100,00 € netto.
- Ergebnis kopieren und Zurücksetzen testen.

## Vor dem öffentlichen Launch unbedingt erledigen

1. In `index.html` den Canonical-Platzhalter `https://YOUR-DOMAIN/` durch Ihre endgültige HTTPS-Domain ersetzen. Bei Verwendung der Netlify-Adresse diese ebenfalls eintragen.
2. In `src/main.js` alle Impressum-Platzhalter und die Angaben zum Verantwortlichen in der Datenschutzerklärung vollständig und korrekt ersetzen.
3. Die Datenschutzangaben mit den tatsächlichen Netlify-Hosting- und Server-Log-Verfahren abgleichen.
4. Rechtliche Texte fachkundig prüfen lassen. Diese Vorlage ist keine Rechtsberatung.
5. Prüfen, ob die verwendeten Steuersätze und steuerlichen Hinweise zum Veröffentlichungszeitpunkt aktuell sind.
6. Wenn Sie eine eigene Domain verbinden, diese in Netlify unter **Domain management** hinzufügen und HTTPS aktivieren.

## Routen

- `/` – Rechner
- `/impressum/` – Impressum-Vorlage
- `/datenschutz/` – Datenschutzerklärung-Vorlage

Die `netlify.toml` enthält einen SPA-Fallback, damit direkte Aufrufe dieser URLs nicht mit 404 enden.

## Projektstruktur

```text
mehrwertsteuer-rechner/
├── .gitignore
├── .nvmrc
├── index.html
├── netlify.toml
├── package.json
├── README.md
├── src/
│   ├── calculator.js
│   ├── main.js
│   └── styles.css
└── tests/
    └── calculator.test.js
```

## Technische Hinweise

- Keine Datenbank, keine Anmeldung und kein API-Aufruf für Berechnungen.
- Keine Local Storage-, Cookie- oder Analytics-Nutzung in der Rechnerfunktion.
- Deutsche Zahlen- und Währungsformatierung über `Intl.NumberFormat`.
- Google Fonts werden extern geladen. Für vollständig selbst gehostete Assets können die Schriftdateien lokal eingebunden werden.
- Werbe- oder Affiliate-Integrationen sind bewusst nicht enthalten. Vor einer späteren Einbindung sind Datenschutz-, Einwilligungs- und Kennzeichnungspflichten zu prüfen.
