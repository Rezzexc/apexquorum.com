# Dokumentation

Beginnen Sie mit einem Übungsfall. An einer Notebook-Ausgabe sehen Sie, wie Sie vom Signal zum ursprünglichen Eintrag gelangen und Ihre Entscheidung begründen. Die Servereinrichtung beginnt in Abschnitt 6.

## 1. Der erste Fall in der Demo

Ändern Sie nach der ersten Anmeldung das vorläufige Passwort und wählen Sie unter Organisation „Демо · Навчальний стенд“. Eine neue Installation enthält bereits Übungsdaten. Dafür brauchen Sie weder einen Lizenzschlüssel noch eine Verbindung zum Shop.

Lassen Sie alle Systeme ausgewählt und öffnen Sie die Notebook-Ausgabe. Der Antrag REQ-42 nennt NB-041. Die Freigabe APR-81 in Approval Demo bestätigt genau dieses Gerät. Im Ausgabebeleg OUT-19 von Snipe-IT Demo steht jedoch NB-014. Wer nur nach Approval Demo filtert, übersieht den Unterschied.

Halten Sie fest, was belegt und was noch offen ist. Zum Beispiel „Inventarnummern weichen ab. Ausgabebeleg und Genehmigung für das Ersatzgerät prüfen.“ Die Übungsfälle gehören einer eigenen Organisation und fließen nicht in die Zahlen des Shops ein. Wechseln Sie für die tägliche Arbeit zurück in Ihre Organisation.

## 2. Übersicht und Divergence Field

Öffnen Sie in der Übersicht das Divergence Field. Die obere Zeitleiste zeigt Aktivität und Signale im gewählten Zeitraum. Hohe Balken stehen für viele Ereignisse. Für Aktionen zählt der Zeitpunkt der Ausführung, für Signale der Zeitpunkt der Erkennung. Die Markierung kann deshalb rechts von der Spitze liegen. Der Klick zeigt bis zu 45 Minuten um das letzte Ereignis dieses Balkens.

Ein Beispiel für die ersten 30 Sekunden. Um 09:13 wurden viele Preise geändert. Zeigen Sie mit der Maus auf die Spitze, prüfen Sie die Zeit und klicken Sie auf den Balken. Öffnen Sie die genaue Intervallauswahl, tragen Sie am selben Tag 09:13:00 und 09:14:00 Ortszeit ein und übernehmen Sie das Intervall. Die Ansicht ändert nicht die Berechnung. Eine Fünf-Minuten-Regel wertet weiterhin fünf Minuten aus.

Unten hat jedes System eine eigene Spur. Suchen Sie die Preisänderung und prüfen Sie, ob anschließend eine Bestellung desselben Artikels einging. Öffnen Sie den Eintrag in der Live-Aktivität und den zugehörigen Fall, falls vorhanden, in der Fallwarteschlange daneben. Erweitern Sie den Zeitraum, wenn das Signal außerhalb der Minute liegt. Zeitliche Nähe allein belegt keinen Zusammenhang.

## 3. Vom Signal zur Entscheidung

Wählen Sie in SIGNAL ein Ereignis und prüfen Sie Quelle, Zeitpunkt und Artikel im Beleginspektor. Übernehmen Sie einen neuen Fall aus der Warteschlange. Lesen Sie zuerst den Ablauf und vergleichen Sie beim Meldegrund den Messwert mit der Schwelle, etwa zwölf Änderungen in fünf Minuten bei einer Schwelle von zehn.

Vergleichen Sie bei Preisänderungen den alten und den neuen Wert in den Belegen. Von 100 auf 10 bedeutet 90 % Rückgang. Für einen Verlustbetrag brauchen Sie auch Kosten, Menge und Versandstatus. Ist die Änderungshäufigkeit der Auslöser, belegt der Prozentsatz allein keine Meldung von CCM-P01a.

Dokumentieren Sie vor Abschluss zum Beispiel Nummer und Laufzeit der Aktion. Bewerten Sie die Aktivität als unbedenklich oder verdächtig oder vermerken Sie unzureichende Belege. Treffen später Daten ein, vergleichen Sie die Revisionen und entscheiden Sie über die Wiederöffnung.

Mit entsprechenden Rechten in Business oder Enterprise können Sie PDF zum Drucken oder JSON zur Verarbeitung herunterladen. Prüfen Sie vor dem Telegram-Versand die Mitglieder des Zielchats. Beschränken Sie das Prüfprotokoll über Rollen. Die reguläre Ereignisbereinigung lässt es bestehen.

## 4. MAGI im Shadow-Modus verstehen

Eine Regel prüft, ob eine Grenze überschritten wurde. Modelle beurteilen, wie ungewöhnlich der Vorgang für dieses System ist. MAGI vergleicht die Antworten im selben Zeitfenster und hilft bei der Auswahl der ersten Prüfschritte. Ein drittes Modell müssen Sie nicht trainieren.

Rules zählt Vorgänge nach festen Bedingungen. Median/MAD vergleicht einen Messwert mit dem typischen Wert und der üblichen Streuung. Isolation Forest erkennt ungewöhnliche Kombinationen einzeln unauffälliger Werte. Lesen Sie das Ergebnis jeder Methode. Die Zahlen haben unterschiedliche Skalen und geben keine Betrugswahrscheinlichkeit an.

Median/MAD vergleicht Messwerte mit dem typischen Wert und der üblichen Streuung. Isolation Forest sucht ungewöhnliche Kombinationen. In den Analyseeinstellungen das System wählen und geeignete Zeitfenster für Training, Validierung und Abschlusstest prüfen. Training mit vorhandener Historie starten. Bei leeren Teilmengen oder zu wenig Trainingsdaten kann die Bewertung fehlen. Eine Stunde Betrieb genügt nicht unbedingt.

Die Regel meldet eine Überschreitung, beide Modelle sehen normale Aktivität. Jeden Morgen um zwei aktualisiert ein Dienstkonto Hunderte Preise. Der Umfang ist für den Shop üblich. Vergleichen Sie Konto, Zeitpunkt und Artikel mit dem Importauftrag. Auch ein geplanter Lauf kann eine falsche Formel enthalten.

Regel und beide Modelle melden eine Abweichung. Mittags hat das Konto eines Mitarbeiters mehrere Warengruppen geändert. Prüfen Sie zuerst die größten Preissenkungen, dann Freigaben und nachfolgende Bestellungen. Die Übereinstimmung erhöht die Dringlichkeit, beweist aber keinen Missbrauch.

Bei widersprüchlichen Ergebnissen prüfen Sie die einzelnen Messwerte. Fehlen vergleichbare Daten, bleibt die Bewertung offen. Im Shadow-Modus schließt MAGI keinen Fall und ändert Ihre Entscheidung nicht. Maßgeblich sind die geprüften Belege.

## 5. CCM-Kontrollen in der Praxis

Prüfen Sie in den Organisationseinstellungen Lizenzumfang, aktive Kontrollen und Schwellen. Einfache Regeln können sofort greifen. Andere benötigen alle Vorgänge eines Zeitraums. Die folgenden Angaben beschreiben benötigte Belege und kein Webhook-Format.

Für eine Stapelprüfung braucht das System eine vertrauenswürdige Quelle, ID und Zeitstempel je Eintrag, die Intervallgrenze und gegebenenfalls eine Bestätigung der Vollständigkeit.

### CCM-P01a

Nach einem Import sinkt der Preis von 100 auf 84. Bei 15 % ist die Grenze überschritten, 100 auf 85 erreicht sie nur. Erforderlich ist eine bestätigte Änderung mit Artikelnummer, positivem Altpreis und neuem Preis in der eingestellten Währung.

### CCM-P02

Eine Aktion lässt kaum Aufschlag oder führt zum Verkauf unter Kosten. Im ersten Fall ist eine Warnung möglich, im zweiten eine kritische Meldung. Liefern Sie Artikel, Verkaufspreis und die damals gültigen Kosten in derselben Währung und auf gleicher Steuerbasis.

### CCM-P03

Ein Import reduziert den gesamten Katalog. Die Prüfung zählt verschiedene Artikel in fünf Minuten und ermittelt die mediane Preissenkung. Liefern Sie alle Änderungen eines Bearbeiters mit Zeit, Artikel, Währung und beiden Preisen. Folgeänderungen müssen am letzten Preis ansetzen.

### CCM-P04

Nach einer Preissenkung häufen sich Bestellungen. Erforderlich sind alle Bestellungen des Artikels in zehn Minuten, die übliche Menge, beide Preise, Währung, Zeitpunkt der Senkung innerhalb der letzten 24 Stunden und die Angabe, ob der Preis wiederhergestellt wurde.

### CCM-R01

Ein Mitarbeiter bearbeitet auffällig viele Rabatte oder Retouren manuell. Übermitteln Sie je Vorgangsart alle Einträge des Mitarbeiters einschließlich automatischer Vorgänge, kennzeichnen Sie manuelle Eingriffe und geben Sie den üblichen Anteil an. Ein hoher Rabatt allein zeigt keine Häufigkeit.

### CCM-S01

Jemand gibt den eigenen Antrag frei oder teilt Rechnungen auf. Für die erste Prüfung sind bestätigte Identitäten beider Beteiligten nötig. Für die zweite liefern Sie 24 vollständige Stunden je Bearbeiter und Geschäftspartner mit Beträgen, Währung und Grenze. Genehmigte Raten getrennt kennzeichnen.

### CCM-A01

Das Lager gibt ungewöhnlich viele Stück aus. Für den Medianvergleich sind mindestens sechs gleichartige Bewegungen desselben Artikels im selben Lager mit einheitlicher Mengeneinheit erforderlich. Für die Ticketprüfung kommen Ticketpflicht, Suchergebnis und gegebenenfalls angeforderte Artikelnummer hinzu.

### CCM-A02

Ein Mitarbeiter bucht mehrfach Beträge knapp unter der Grenze ab. Die Kontrolle prüft Anzahl und Summe gegen die eingestellten Grenzen. Liefern Sie sieben volle Tage für denselben bestätigten Bearbeiter und dasselbe Lager mit Beträgen, gemeinsamer Grenze und Währung.

## 6. Administration. Server, Lizenz und Updates

Collector empfängt Ereignisse auf Ihrem Server. Worker gruppiert sie nach Zeit und prüft sie im Hintergrund. Daten und Modelle liegen lokal. Die Online-Aktivierung überträgt Schlüssel und Installations-ID. Ein Bericht an Telegram verlässt Ihren Server.

ApexQuorum schreibt nicht in Ihre Quelldatenbank, sperrt keine Lieferungen und ersetzt weder Ihr ERP noch ein SIEM für Sicherheitsprotokolle. Shopify und WooCommerce liefern beim Anschluss keine Verkaufshistorie nach. Geben Sie jeder Automatisierung und jedem KI-Agenten eine eigene Dienstkonto-ID. So lassen sich Änderungen mit Importläufen abgleichen.

### Server vorbereiten

Ein Testsystem belegte im Leerlauf rund 286 MB RAM. Das ist keine Mindestgröße für den Server. Prüfen Sie RAM und CPU mit „docker stats“ zur Importspitze. Messen Sie Datenwachstum pro Tag und Abbauzeit der Warteschlange. Planen Sie Platz für Images und Sicherungen ein.

Installieren Sie Node.js 24 und Docker Compose ab 2.24.4. Prüfen Sie die ZIP-Signatur mit dem vertrauenswürdigen öffentlichen Releaseschlüssel. Entpacken und in ApexQuorum wechseln. Bei Fehlern der Prüfung von images.json abbrechen. Beide init-Befehle nur einmal ausführen.

```
docker load -i images.tar
node scripts/distribution-manifest.mjs --verify images.json
node scripts/init-distribution.mjs
node scripts/init-tls.mjs
```

### Lokaler Test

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

### Domain und abgeschottetes Netz

Im abgeschotteten Netz vor dem Start in .env AQ_ACTIVATION_URL= leer lassen, AQ_TLS_MODE=manual und AQ_DOMAIN passend zum Zertifikat setzen. Zertifikatskette und Schlüssel unter certs/fullchain.pem und certs/privkey.pem ablegen. Beide Compose-Dateien gemäß HTTPS.md statt des lokalen Starts verwenden.

Für öffentliche Domains DNS auf den Server richten, TCP 80 und 443 öffnen und AQ_DOMAIN und AQ_TLS_MODE=auto in .env setzen. Caddy beschafft und erneuert das Zertifikat. Für beide Domainmodi gilt folgender Befehl.

```
docker compose -f compose.yaml -f compose.edge.yaml up -d --no-build --pull never
```

### Aktivierung und Verlängerung

Schlüssel aus account.apexquorum.com eingeben oder dort die Installation ID dieses Servers angeben und license.json in die Konsole laden. Die Ed25519-Signatur bestätigt den Aussteller. Ohne Aktivierung steht die Demo bereit. Nach Ablauf einer bezahlten Lizenz läuft der Empfang sieben Tage weiter, beim Testzugang entfällt diese Frist. Danach pausiert der Empfang echter Daten. Aufbewahrung separat prüfen.

### Update mit Erhalt des Verlaufs

Vor Updates Sender pausieren. PostgreSQL, .env, .local/distribution und certs extern sichern. Wiederherstellung auf einer Kopie testen. Neue Images laden und prüfen. Compose-Projektname, Volume postgres-data und Geheimnisse beibehalten. Kein erneutes init und kein down -v. migrate, alten Fall und neues Ereignis prüfen, dann Sender starten.

Bei ausstehenden Migrationen nach Sicherungsprüfung AIS_APPLY_UPGRADE=yes nur für das Update setzen. Neues Paket mit dem passenden Compose-Befehl starten. Danach Schalter entfernen. Bei Fehlern anhalten und migrate-Protokoll prüfen.

## 7. Administration. Quellen anschließen

### Profil auswählen

Arbeitsorganisation anlegen. Unter Systeme ein Profil wählen und Adresse und Schlüssel je Quelle getrennt sichern. Vor dem Test die Prüfwarteschlange für dieses System aktivieren. Alte Signale werden nicht automatisch übernommen.

Bei Shopify und WooCommerce Originalinhalt, Thema und Signatur des Webhooks an den Agenten weitergeben. Ein Webhook meldet ein Ereignis per HTTP. Bei KeyCRM context.id und context.updated_at prüfen, bei SalesDrive data.id und data.updatedAt, bei BaseLinker order_id und date_confirmed in Unix-Sekunden, bei Odoo id, _model und write_date. Weitere Felder hängen vom Vorgang ab. Für einen Preisrückgang ist der alte Preis erforderlich.

Vorgang in CONNECTORS.md nachschlagen. agent.json speichern und dem Agenten BRIDGE_SECRET + COLLECTOR_KEY. HTTPS an 127.0.0.1:8787/events weiterleiten. Für BAS bas-export.mjs anpassen, für Subiekt GT / InsERT nexo und Comarch ERP Optima subiekt.sql oder optima.sql auf die Berichtsansichten abstimmen. Nur Leserechte vergeben. Die Vorlagen in bridge-agent erfordern keinen direkten ERP-Zugriff der Konsole.

```
node bridge-agent/agent.mjs /etc/apexquorum/agent.json
```

### Beispiel für eigenes JSON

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

## 8. Ein Ereignis ist eingegangen, aber der Fall fehlt

202 bestätigt den Empfang. Organisation, System, UTC-Zeit, ID, Aktion, Ergebnis und Zuordnungsversion im Protokoll prüfen. Ein Containerstart ist kein Verkauf. Webhooks ohne Pfad oder HTTP-Status liefern keine Anfragestatistik.

In Diagnose letztes Worker-Signal, Ereignis- und Fensterwarteschlangen sowie Fehler prüfen. Fensterende abwarten. Schwelle, Rechte, Lizenz und Aktivierungszeit der Warteschlange prüfen. Im isolierten Test bei Schwelle 10 zwölf erfolgreiche Änderungen eines Akteurs mit eigenen IDs in fünf Minuten senden. Nach hoher Änderungsrate suchen. Bei nur einem Ereignis wiederverwendete IDs prüfen.
