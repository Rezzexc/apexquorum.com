# Preisfehler erkennen, bevor sie weitere Marge kosten

## Finden Sie Bestellungen mit zu niedrigen Preisen und prüfen Sie, wer die Änderung freigegeben hat.

ApexQuorum verknüpft Daten aus Shop, ERP und Lager auf Ihrem Server. Verfolgen Sie einen Vorgang vom Antrag bis zur tatsächlichen Buchung.

[14 Tage kostenlos testen](https://account.apexquorum.com)

## So funktioniert es

1. Binden Sie die Quellen in System Bridge an. Senden Sie je System ein signiertes Testereignis und prüfen Sie den Eingang.

2. ApexQuorum prüft jeden Vorgang anhand von Preisverlauf, Freigaben und Lagerbeständen. Abweichungen werden markiert, der manuelle Tabellenvergleich entfällt.

3. Öffnen Sie das Ereignis in SIGNAL. Vergleichen Sie in Divergence Field die abweichenden Einträge.

4. Halten Sie Ihre Entscheidung in Reviews fest. Die Aktion erscheint im Prüfprotokoll.

## Vier typische Prüffälle

### Ungeklärter Rabatt

Freigegeben waren 100 €, berechnet wurden 80 €. Prüfen Sie die betroffenen Bestellungen. Erklärt eine Aktion die Differenz von 20 € pro Stück?

### Falsches Gerät ausgegeben

Im Antrag und in der Freigabe steht Laptop A, im Ausgabebeleg Laptop B. Gleichen Sie vor der Rückfrage die Inventarnummern ab.

### Ungewöhnlich viele Bestandskorrekturen

Nach einem Import häufen sich Änderungen. Vergleichen Sie die betroffenen Artikel mit der geplanten Aktualisierung.

### Preisänderung durch ein Dienstkonto

Wenn die Quelle den Auslöser übermittelt, lässt sich prüfen, wer den Auftrag gestartet hat und welche Artikel freigegeben waren.

## Sicherheit auf Ihrem Server

Geschäftsdaten, Belege und Modelltraining bleiben in Ihrer Umgebung. Docker Compose startet die Dienste. Nach erfolgreicher Domainprüfung bezieht und erneuert Caddy das öffentliche HTTPS-Zertifikat automatisch.

Signierte Anfragen helfen, manipulierte Daten zu erkennen. Die reguläre Bereinigung lässt das Prüfprotokoll aus. Exportieren Sie es für eine unveränderbare Archivierung separat in einen schreibgeschützten Speicher und prüfen Sie die Prüfsummen.
