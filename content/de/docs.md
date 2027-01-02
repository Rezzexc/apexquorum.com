# Dokumentation

Eine Quelle anschließen, eine Preisänderung prüfen und das Ergebnis weitergeben. Die Befehle gelten für eine neue ApexQuorum-Installation unter Linux.

## 1. Von der Bestellung zur Prüfung

Nach dem nächtlichen Import kostet ein Artikel 10 statt 100. Suchen Sie die Artikelnummer (SKU) im Protokoll, vergleichen Sie Änderungszeit und Verkauf und prüfen Sie die Freigabe der Aktion. Liegen Stückkosten aus dem Lager vor, vergleichen Sie diese mit dem Verkaufspreis. Eine Abweichung allein belegt kein Fehlverhalten.

Collector empfängt Ereignisse auf Ihrem Server. Worker gruppiert sie nach Zeit und prüft sie im Hintergrund. Daten und Modelle liegen lokal. Die Online-Aktivierung überträgt Schlüssel und Installations-ID. Ein Bericht an Telegram verlässt Ihren Server.

ApexQuorum schreibt nicht in Ihre Quelldatenbank, sperrt keine Lieferungen und ersetzt weder Ihr ERP noch ein SIEM für Sicherheitsprotokolle. Shopify und WooCommerce liefern beim Anschluss keine Verkaufshistorie nach. Geben Sie jeder Automatisierung und jedem KI-Agenten eine eigene Dienstkonto-ID. So lassen sich Änderungen mit Importläufen abgleichen.

## 2. Installation, Lizenz und Updates

Ein Testsystem belegte im Leerlauf rund 286 MB RAM. Das ist keine Mindestgröße für den Server. Prüfen Sie RAM und CPU mit „docker stats“ zur Importspitze. Messen Sie Datenwachstum pro Tag und Abbauzeit der Warteschlange. Planen Sie Platz für Images und Sicherungen ein.

Installieren Sie Node.js 24 und Docker Compose ab 2.24.4. Prüfen Sie die ZIP-Signatur mit dem vertrauenswürdigen öffentlichen Releaseschlüssel. Entpacken und in ApexQuorum wechseln. Bei Fehlern der Prüfung von images.json abbrechen. Beide init-Befehle nur einmal ausführen.

```
docker load -i images.tar
node scripts/distribution-manifest.mjs --verify images.json
node scripts/init-distribution.mjs
node scripts/init-tls.mjs
```

Dateirechte der Container gemäß FIRST-RUN.uk.md prüfen. Für einen lokalen Test die folgenden Befehle ausführen. migrate muss mit Code 0 enden. Zertifikat unter https://127.0.0.1:24332 prüfen. Als admin mit dem Passwort aus .local/distribution/activation/admin.password anmelden und es sofort ändern.

Unter Linux mit Eigentümer-UID 1000, Standard-Docker und acl dem Worker Zugriff auf Anmeldedatei und Modelle geben. Bei anderer UID oder Rootless Docker zuerst die Benutzerzuordnung klären. Geheimnisse niemals allgemein lesbar machen.

```
id -u
setfacl -m u:65532:r .local/distribution/sm_feature_login
setfacl -m u:65532:rwx .local/distribution/models
```

```
docker compose up -d --no-build --pull never
docker compose ps -a
```

Im abgeschotteten Netz vor dem Start in .env AQ_ACTIVATION_URL= leer lassen, AQ_TLS_MODE=manual und AQ_DOMAIN passend zum Zertifikat setzen. Zertifikatskette und Schlüssel unter certs/fullchain.pem und certs/privkey.pem ablegen. Beide Compose-Dateien gemäß HTTPS.md statt des lokalen Starts verwenden.

Für öffentliche Domains DNS auf den Server richten, TCP 80 und 443 öffnen und AQ_DOMAIN und AQ_TLS_MODE=auto in .env setzen. Caddy beschafft und erneuert das Zertifikat. Für beide Domainmodi gilt folgender Befehl.

```
docker compose -f compose.yaml -f compose.edge.yaml up -d --no-build --pull never
```

Schlüssel aus account.apexquorum.com eingeben oder dort die Installation ID dieses Servers angeben und license.json in die Konsole laden. Die Ed25519-Signatur bestätigt den Aussteller. Ohne Aktivierung steht die Demo bereit. Nach Ablauf einer bezahlten Lizenz läuft der Empfang sieben Tage weiter, beim Testzugang entfällt diese Frist. Danach pausiert der Empfang echter Daten. Aufbewahrung separat prüfen.

Vor Updates Sender pausieren. PostgreSQL, .env, .local/distribution und certs extern sichern. Wiederherstellung auf einer Kopie testen. Neue Images laden und prüfen. Compose-Projektname, Volume postgres-data und Geheimnisse beibehalten. Kein erneutes init und kein down -v. migrate, alten Fall und neues Ereignis prüfen, dann Sender starten.

Bei ausstehenden Migrationen nach Sicherungsprüfung AIS_APPLY_UPGRADE=yes nur für das Update setzen. Neues Paket mit dem passenden Compose-Befehl starten. Danach Schalter entfernen. Bei Fehlern anhalten und migrate-Protokoll prüfen.

## 3. Quellen mit System Bridge verbinden

Arbeitsorganisation anlegen. Unter Systeme ein Profil wählen und Adresse und Schlüssel je Quelle getrennt sichern. Vor dem Test die Prüfwarteschlange für dieses System aktivieren. Alte Signale werden nicht automatisch übernommen.

Bei Shopify und WooCommerce Originalinhalt, Thema und Signatur des Webhooks an den Agenten weitergeben. Ein Webhook meldet ein Ereignis per HTTP. Bei KeyCRM context.id und context.updated_at prüfen, bei SalesDrive data.id und data.updatedAt, bei BaseLinker order_id und date_confirmed in Unix-Sekunden, bei Odoo id, _model und write_date. Weitere Felder hängen vom Vorgang ab. Für einen Preisrückgang ist der alte Preis erforderlich.

Vorgang in CONNECTORS.md nachschlagen. agent.json speichern und dem Agenten BRIDGE_SECRET + COLLECTOR_KEY. HTTPS an 127.0.0.1:8787/events weiterleiten. Für BAS bas-export.mjs anpassen, für Subiekt GT / InsERT nexo und Comarch ERP Optima subiekt.sql oder optima.sql auf die Berichtsansichten abstimmen. Nur Leserechte vergeben. Die Vorlagen in bridge-agent erfordern keinen direkten ERP-Zugriff der Konsole.

```
node bridge-agent/agent.mjs /etc/apexquorum/agent.json
```

Für eigenes JSON Universal HTTP Webhook wählen. Ereignis-ID auf event_id und UTC-Zeit auf occurred_at setzen. Im Beispiel Akteur auf actor_id, Aktion auf action, Ergebnis auf result, Objekt und Artikel auf sku und Vorgangstyp auf operation abbilden. Preise und Währung wie unten zuordnen. Aktuelle Uhrzeit einsetzen. Neue ID je Ereignis, dieselbe ID bei Wiederholung.

```
{
  "event_id": "price-001", "occurred_at": "<UTC ISO 8601>",
  "actor_id": "operator-01", "action": "update", "result": "success",
  "operation": "price.update", "sku": "QA-12",
  "old_price": 100, "new_price": 10, "currency": "UAH"
}
```

Für direkte Anfragen an Collector die URL aus dem Assistenten verwenden. Die HMAC-SHA256-Signatur erkennt Veränderungen. Mit dem vollständigen Integrationsschlüssel über die exakten UTF-8-Bytes des JSON berechnen. Als 64 kleine Hexadezimalzeichen einsetzen und dieselben Bytes senden. Keine Kundenkontaktdaten mitsenden.

```
POST /v1/webhooks/<integration_id>
Content-Type: application/json
Authorization: Bearer <integration_key>
X-Hub-Signature: sha256=<hex>
```

## 4. Regeln, Modelle und MAGI

Rules prüft Schwellen ohne Training. Bei allgemeinen Webhooks kann Worker erfolgreiche Änderungen in fünf Minuten zählen. Der Preis 100 → 10 zeigt den gemeldeten Vorgang. Daraus folgt keine Auslösung von CCM-P01a.

Median/MAD vergleicht Messwerte mit dem typischen Wert und der üblichen Streuung. Isolation Forest sucht ungewöhnliche Kombinationen. In den Analyseeinstellungen das System wählen und geeignete Zeitfenster für Training, Validierung und Abschlusstest prüfen. Training mit vorhandener Historie starten. Bei leeren Teilmengen oder zu wenig Trainingsdaten kann die Bewertung fehlen. Eine Stunde Betrieb genügt nicht unbedingt.

MAGI vergleicht die Regelentscheidung mit den verfügbaren Ergebnissen beider Modelle für dasselbe Zeitfenster. Ein drittes Modell muss nicht trainiert werden. Im Shadow-Modus bleibt die Entscheidung des Bearbeiters unverändert. Meldet nur die Regel eine Abweichung, prüfen Sie den Importplan. Ohne vergleichbare Belege bleibt der Fall offen.

## 5. CCM-Geschäftskontrollen

CCM prüft Vorgänge anhand der Organisationsregeln. Lizenz und Schwellen in den Einstellungen prüfen. Die Felder beschreiben Belege, keine fertige Webhook-Nachricht. Stapel benötigen eine vertrauenswürdige Quelle, ID und Zeit je Eintrag, Fensterende und gegebenenfalls bestätigte Vollständigkeit. Ein Feldname allein schafft kein Vertrauen.

### CCM-P01a

Starke Preisänderung eines Artikels. Erforderlich sind bestätigte Änderung, SKU, positiver Altpreis und neuer Preis in der eingestellten Währung. Bei 15 % liegt 100 → 85 auf der Grenze, 100 → 84 überschreitet sie.

### CCM-P02

Verkauf unter Kosten ist kritisch, zu geringer Aufschlag löst eine Warnung aus. sku, after (Verkaufspreis), cost und currency mit gleicher Steuerbasis und zum Verkauf gültigen Kosten liefern.

### CCM-P03

Prüft Artikelanzahl und mittlere Preissenkung (Median) einer Sammeländerung. Fünf vollständige Minuten für einen actor mit sku, before, after und currency liefern. Folgeänderungen müssen am letzten Preis ansetzen.

### CCM-P04

Erkennt Bestellspitzen nach Preissenkungen. Für eine sku zehn vollständige Minuten Bestellungen, before, after, currency, dropAt (Senkung innerhalb eines Tages), restored (Preis wiederhergestellt) und baseline (übliche Menge) liefern.

### CCM-R01

Prüft den Anteil manueller Rabatte oder Retouren für einen actor. Vollständige Auswahl mit kind und manual auch für automatische Vorgänge sowie baseline zum Vergleich liefern. Ein einzelner Rabatt zeigt keine Häufigkeit.

### CCM-S01

Identische bestätigte initiator und approver zeigen Selbstfreigabe. Für aufgeteilte Rechnungen 24 vollständige Stunden je actor und counterparty mit amount, limit und currency liefern. Genehmigte Raten mit approvedTranche kennzeichnen.

### CCM-A01

Vergleicht die letzte Menge mit dem Median früherer Bewegungen. Mindestens sechs vergleichbare Einträge mit warehouse, sku, kind, unit und quantity liefern. Zur Ausgabeprüfung zusätzlich vollständige ticketCheck-Daten zu Ticketpflicht und Suchergebnis liefern.

### CCM-A02

Sucht Abschreibungen knapp unter dem Limit, deren Summe ein festgelegtes Vielfaches überschreitet. Sieben volle Tage je bestätigtem actor und warehouse mit amount, einheitlichem limit und currency liefern.

## 6. Prüfung und Bericht

In SIGNAL ein Ereignis wählen. Im Beleginspektor Quelle, Zeit und Artikel prüfen. Neuen Fall in der Warteschlange übernehmen. Erst den Vorgang lesen, dann Messwert und Schwelle unter dem Meldegrund vergleichen. Bei Preisbelegen alten und neuen Wert sowie Prozent prüfen. 100 auf 10 bedeutet 90 % Rückgang, keinen belegten Verlust von 90.

Grund festhalten, etwa Aktionsnummer und Zeitraum. Unbedenklich, verdächtig oder unzureichende Belege wählen. Bei verspäteten Daten vor Wiederöffnung Revisionen vergleichen. Mit passenden Rechten unter Business oder Enterprise PDF zum Drucken oder JSON zur Verarbeitung laden. Vor Telegram-Versand Zielchat prüfen. Prüfprotokoll über Rollen schützen. Die reguläre Ereignisbereinigung löscht es nicht.

## 7. HTTP 202, aber kein Prüffall

202 bestätigt den Empfang. Organisation, System, UTC-Zeit, ID, Aktion, Ergebnis und Zuordnungsversion im Protokoll prüfen. Ein Containerstart ist kein Verkauf. Webhooks ohne Pfad oder HTTP-Status liefern keine Anfragestatistik.

In Diagnose letztes Worker-Signal, Ereignis- und Fensterwarteschlangen sowie Fehler prüfen. Fensterende abwarten. Schwelle, Rechte, Lizenz und Aktivierungszeit der Warteschlange prüfen. Im isolierten Test bei Schwelle 10 zwölf erfolgreiche Änderungen eines Akteurs mit eigenen IDs in fünf Minuten senden. Nach hoher Änderungsrate suchen. Bei nur einem Ereignis wiederverwendete IDs prüfen.
