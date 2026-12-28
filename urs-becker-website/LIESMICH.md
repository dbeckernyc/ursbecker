# Website Urs Becker

Eine einzelne, statische Seite. Kein CMS, keine Datenbank, keine Cookies, kein Tracking.

## Aufbau

Alles im Ordner `website/` gehört auf den Server.

| Datei | Inhalt |
|---|---|
| `index.html` | alle Texte und Bilder |
| `css/style.css` | Gestaltung, nach Bereichen geordnet |
| `js/main.js` | Fotofenster und Menümarkierung |
| `img/` | Fotos, je eine grosse und eine kleine Fassung (`-800`) |
| `404.html`, `robots.txt`, `.htaccess` | Fehlerseite, Suchmaschinen, Apache-Einstellungen |

## Online stellen

1. Den **Inhalt** von `website/` (nicht den Ordner selbst) ins Hauptverzeichnis des Hostings laden. `.htaccess` ist eine versteckte Datei und muss mit.
2. HTTPS beim Anbieter einschalten.
3. Seite am Computer und am Handy prüfen: Menü, Fotofenster, E-Mail-Link.

Die heutige Seite ursbecker.ch läuft bei Squarespace. Dort lassen sich solche Dateien nicht hochladen. Es braucht ein eigenes Hosting. Beim Umstellen der Domain nur die Einträge für die Website ändern. Die Mail-Einträge (MX, SPF, DKIM) unverändert lassen, sonst fällt urs@ursbecker.ch aus.

## Vor dem Start klären

- [ ] Webadresse festlegen. Danach in `index.html` im `<head>` ergänzen:
      `<link rel="canonical" href="https://ADRESSE/">`
      `<meta property="og:url" content="https://ADRESSE/">`
      `<meta property="og:image" content="https://ADRESSE/img/vorschau.jpg">`
- [ ] Nutzungsrecht am Klassenfoto (Desborough) bestätigen, sonst Bild entfernen
- [ ] Impressum mit Postadresse prüfen
- [ ] Schrift Alegreya Sans selbst hosten. Heute kommt sie von Google Fonts, dabei geht die IP-Adresse der Besucher an Google

## Foto austauschen

Neue Datei als WebP in `img/` legen: gross (rund 1500 px breit) und klein (800 px, Endung `-800`). In `index.html` Dateinamen, `width`, `height` und `alt` anpassen, in Galerie und Landart zusätzlich `data-gross` und `--r` (Breite geteilt durch Höhe).
