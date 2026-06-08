# Website — Kurzanleitung

Öffne `index.html` im Browser, z. B. per Doppelklick oder mit einem lokalen Server.

- Lokales Öffnen: Datei `index.html` öffnen.
- Lokaler Server (empfohlen):

```bash
# mit Python 3
python3 -m http.server 8000
# dann http://localhost:8000 im Browser öffnen
```

Kontaktformular: Das Formular nutzt `mailto:` und öffnet das Standard-Mailprogramm. Für produktive Nutzung richte einen Backend-Endpunkt oder einen Dienst wie Formspree/Netlify Forms ein.

Deployment: GitHub Pages unterstützt dieses statische Setup: Branch `main` auswählen und als Source `root` setzen.
