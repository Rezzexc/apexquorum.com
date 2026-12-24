# Schnellstart

Sie benötigen Node.js 24, Docker mit Compose ab 2.24.4, vertrauenswürdige TLS-Zertifikate und Speicher für Images, Datenbankprotokolle und Sicherungen.

## 1. Konto anlegen

[14 Tage kostenlos testen](https://account.apexquorum.com) Wählen Sie im Konto „Business 14 Tage testen“. Laden Sie das Paket herunter und prüfen Sie Signatur und Images gemäß Anleitung.

Falls das Paket im Konto fehlt, erhalten Sie die Testversion auf Anfrage unter support@apexquorum.com.

## 2. Neuen Server vorbereiten

Importieren Sie die Images. Führen Sie diese Befehle einmal im Paketverzeichnis aus. Beschränken Sie den Zugriff auf `.local/distribution`. Prüfen Sie Zertifikatsnamen und Vertrauenskette.

```sh
node scripts/init-distribution.mjs
node scripts/init-tls.mjs
```

## 3. Dienste starten

Für lokalen Zugriff verwenden Sie diesen Befehl. Öffnen Sie https://127.0.0.1:24332 mit vertrauenswürdigem Zertifikat.

```sh
docker compose up -d --no-build --pull never
docker compose ps -a
```

Für eine öffentliche Domain richten Sie DNS auf den Server aus. Erlauben Sie eingehend TCP 80 und 443 sowie ausgehend ACME. Tragen Sie Ihren Hostnamen in `.env` ein und starten Sie stattdessen mit beiden Compose-Dateien.

```ini
AQ_DOMAIN=monitor.example.org
AQ_TLS_MODE=auto
```

```sh
docker compose -f compose.yaml -f compose.edge.yaml up -d --no-build --pull never
docker compose -f compose.yaml -f compose.edge.yaml ps -a
```

Prüfen Sie, ob `migrate` mit Code 0 beendet wurde.

## 4. Lizenz aktivieren

`.local/distribution/activation/admin.password`

Melden Sie sich als admin mit dem Passwort aus dieser Datei an. Ändern Sie es und melden Sie sich erneut an. Der Installationsinhaber gibt den Schlüssel ein oder wählt die signierte Datei. Online muss `AQ_ACTIVATION_URL` die vollständige HTTPS-Adresse des Aktivierungsdienstes enthalten.

Bis zur Aktivierung stehen nur Übungsdaten bereit. Legen Sie eine Organisation an, wählen Sie die Fachpakete aus und prüfen Sie in System Bridge ein signiertes Ereignis je Quelle.

```ini
AQ_ACTIVATION_URL=https://account.apexquorum.com/v1/activate
```

## Systeme mit System Bridge verbinden

Wählen Sie für KeyCRM, SalesDrive, BaseLinker, Shopify, WooCommerce, Odoo das passende Profil. Tragen Sie die HTTPS-Adresse des Agenten im Webhook ein und richten Sie die Signatur oder den Zugriff ein. Ändern Sie einen Testauftrag und prüfen Sie ihn in SIGNAL.

Für BAS gibt es eine HTTP-Exportvorlage. Für Subiekt GT und Comarch Optima passt die Administration die SQL-Vorlage an die Berichtsansichten an. Der Agent liest nur. Für andere Systeme ordnen Sie die JSON-Felder in `generic_webhook` zu.

Öffnen Sie CONNECTORS.md im Paket. Erstellen Sie einen Schlüssel je Quelle und speichern Sie ihn auf dem Agentenserver. Prüfen Sie Zeitpunkt und Auftragsnummer.
