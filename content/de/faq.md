# Häufige Fragen

## Welche Daten verlassen den Server?

Geschäftsvorgänge und Modelle bleiben bei Ihnen. Die Onlineaktivierung übermittelt Lizenzschlüssel und Installation ID.

## Wie ermittle ich den Ressourcenbedarf?

Messen Sie im Test CPU, Arbeitsspeicher, Speicherwachstum und Wartezeiten bei Normal- und Spitzenlast. Planen Sie Sicherungen ein. Allgemeine Hardware-Mindestwerte sind nicht veröffentlicht.

## Was ergänzt ApexQuorum gegenüber Protokollen und SIEM?

Ein Protokoll zeigt eine Preisänderung. ApexQuorum stellt der Freigabe die tatsächlichen Bestellpreise gegenüber. Ihr SIEM können Sie parallel nutzen.

## Funktioniert der Betrieb ohne Internet?

Ja. Übertragen Sie Paket und signierte license.json ins interne Netz. Die Ed25519-Prüfung erfolgt lokal. Nutzen Sie ein internes Zertifikat mit AQ_TLS_MODE=manual.

## Wie binde ich eigene Anwendungen an?

Senden Sie Ereignisse per HTTP-Webhook mit Integrationsschlüssel. Behalten Sie bei Wiederholungen event_id und Inhalt bei. Prüfen Sie Preise, Artikelkennungen und Freigabeverweise.

## Wie lange dauert die Anbindung? Muss ich programmieren?

Rechnen Sie mit etwa 15 Minuten bis zum ersten Ereignis, wenn der Agent läuft und Felder und Anmeldung zum Profil passen. Ein eigener Parser ist dann überflüssig. Bei lokaler ERP-Software können Exportrechte und Feldzuordnung mehr Zeit kosten. Webhooks liefern neue Ereignisse und laden keine alten Aufträge.

## Lädt das Shopify-Profil Bestellungen selbst?

Die Profile für Shopify und WooCommerce empfangen Webhooks. Richten Sie den Versand an der Quelle oder über eine Integration ein. Das Profil ruft die Historie nicht selbst ab.

## Warum fehlt ein Modellergebnis?

Der Eingang bestätigt die Zustellung. Modelle brauchen verwertbare Felder und genügend Historie. Bei fehlenden Belegen kann die Prüfung offenbleiben. Bei ausreichender Datenbasis stehen folgende Verfahren zur Verfügung Median/MAD, Isolation Forest, MAGI.

## Ist das Prüfprotokoll unveränderbar?

Die Bereinigung überspringt es. Für ein unveränderbares Archiv benötigen Sie einen separaten Export mit Prüfsummen und Wiederherstellungstest. Die Archivierung erfolgt manuell.

## Wie aktualisiere ich die Installation?

Sichern Sie Datenbank, Geheimnisse, TLS-Schlüssel und Modelle. Folgen Sie der Versionsanleitung, behalten Sie Volumes bei und überspringen Sie die Erstinitialisierung. Prüfen Sie Migration und Ereigniseingang.

## Wie beantrage ich eine Erstattung?

[Testen Sie Business 14 Tage](https://account.apexquorum.com) vor dem Kauf. Beachten Sie die [Erstattungsbedingungen](refund.md) und wenden Sie sich bei Paddle-Käufen an [Paddle](https://paddle.net).
