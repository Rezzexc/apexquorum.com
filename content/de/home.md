# Kontrolle von Geschäftsvorgängen

## ApexQuorum gleicht Daten aus verschiedenen Unternehmenssystemen ab und erkennt Abweichungen in Geschäftsabläufen.

Ein Artikel kostet beim ersten Verkauf 120 €, zwei Minuten später nur noch 12 €. Prüfen Sie, wer den Preis geändert hat und ob der Rabatt genehmigt war.

[14 Tage kostenlos testen](https://account.apexquorum.com)

## So funktioniert es

1. Binden Sie die Quellen in System Bridge an. Senden Sie je System ein signiertes Testereignis und prüfen Sie den Eingang.

2. ApexQuorum prüft jeden Vorgang anhand von Preisverlauf, Freigaben und Lagerbeständen. Abweichungen werden markiert, der manuelle Tabellenvergleich entfällt.

3. Öffnen Sie das Ereignis in SIGNAL. Vergleichen Sie in Divergence Field die abweichenden Einträge.

4. Halten Sie Ihre Entscheidung in Reviews fest. Die Aktion erscheint im Prüfprotokoll.

## Systeme mit System Bridge verbinden

Wählen Sie für KeyCRM, SalesDrive, BaseLinker, Shopify, WooCommerce, Odoo das passende Profil. Tragen Sie die HTTPS-Adresse des Agenten im Webhook ein und richten Sie die Signatur oder den Zugriff ein. Ändern Sie einen Testauftrag und prüfen Sie ihn in SIGNAL.

Für BAS gibt es eine HTTP-Exportvorlage. Für Subiekt GT und Comarch Optima passt die Administration die SQL-Vorlage an die Berichtsansichten an. Der Agent liest nur. Für andere Systeme ordnen Sie die JSON-Felder in `generic_webhook` zu.

## Fünf typische Prüffälle

### Ungeklärter Rabatt

Freigegeben waren 100 €, berechnet wurden 80 €. Prüfen Sie die betroffenen Bestellungen. Erklärt eine Aktion die Differenz von 20 € pro Stück?

### Falsches Gerät ausgegeben

Im Antrag und in der Freigabe steht Laptop A, im Ausgabebeleg Laptop B. Gleichen Sie vor der Rückfrage die Inventarnummern ab.

### Ungewöhnlich viele Bestandskorrekturen

Nach einem Import häufen sich Änderungen. Vergleichen Sie die betroffenen Artikel mit der geplanten Aktualisierung.

### Preisänderung durch ein Dienstkonto

Wenn die Quelle den Auslöser übermittelt, lässt sich prüfen, wer den Auftrag gestartet hat und welche Artikel freigegeben waren.

### Fehler beim nächtlichen Preisimport

Eine falsche Aufschlagsformel senkte den Preis eines gefragten Artikels von 100 auf 60 € bei Kosten von 75 €. In zehn Minuten gingen acht statt der üblichen zwei Bestellungen ein. Prüfen Sie vor dem Versand in SIGNAL, wann sich der Preis änderte und wann die Bestellungen eingingen.

## Sicherheit auf Ihrem Server

Geschäftsdaten, Belege und Modelltraining bleiben in Ihrer Umgebung. Docker Compose startet die Dienste. Nach erfolgreicher Domainprüfung bezieht und erneuert Caddy das öffentliche HTTPS-Zertifikat automatisch.

Signierte Anfragen helfen, manipulierte Daten zu erkennen. Die reguläre Bereinigung lässt das Prüfprotokoll aus. Exportieren Sie es für eine unveränderbare Archivierung separat in einen schreibgeschützten Speicher und prüfen Sie die Prüfsummen.
