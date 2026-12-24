# Veelgestelde vragen

## Welke gegevens verlaten mijn server?

Bedrijfsgegevens en modellen blijven bij u. Online activering verstuurt de licentiesleutel en de Installation ID.

## Hoe bepaal ik de servercapaciteit?

Meet tijdens de proefperiode CPU-belasting, geheugen, opslaggroei en wachttijden bij normaal gebruik en op piekmomenten. Reserveer ruimte voor back-ups. Er is geen algemeen hardwareminimum gepubliceerd.

## Wat voegt dit toe aan logboeken en een SIEM?

Een logboek toont een prijswijziging. ApexQuorum vergelijkt de goedgekeurde prijs met de prijzen in bestellingen. U kunt uw SIEM daarnaast blijven gebruiken.

## Kan ik zonder internet werken?

Ja. Breng het pakket en het ondertekende bestand license.json over naar uw netwerk. De Ed25519-controle gebeurt lokaal. Gebruik een intern certificaat met AQ_TLS_MODE=manual.

## Hoe koppel ik eigen software?

Stuur gebeurtenissen via de HTTP-webhook met een integratiesleutel. Houd event_id en inhoud bij herhaling gelijk. Controleer prijzen, artikelcodes en verwijzingen naar goedkeuringen.

## Hoe lang duurt het koppelen? Moet ik zelf code schrijven?

Reken op ongeveer 15 minuten voor de eerste gebeurtenis als de agent draait en de velden en authenticatie bij het profiel passen. Je hoeft dan geen parser te schrijven. Bij een lokaal ERP kunnen exportrechten en veldkoppelingen meer tijd kosten. Webhooks sturen nieuwe gebeurtenissen door zonder oude orders te importeren.

## Haalt het Shopify-profiel de historie op?

De profielen voor Shopify en WooCommerce ontvangen webhooks. Stel verzending in bij de bron of via een integratie. Het profiel haalt zelf geen historie op.

## Waarom zie ik nog geen modelresultaat?

Ontvangst bevestigt de levering. Modellen vereisen bruikbare velden en voldoende historie. Bij ontbrekend bewijs kan de uitkomst onzeker blijven. Bij voldoende historie zijn deze methoden beschikbaar Median/MAD, Isolation Forest, MAGI.

## Is het auditlog onveranderbaar?

De opschoning slaat het over. Voor onveranderbare archivering zijn een aparte export, controlesommen en een hersteltest nodig. Archivering gebeurt handmatig.

## Hoe werk ik de installatie bij?

Maak back-ups van de database, geheimen, TLS-sleutels en modellen. Volg de versiehandleiding, behoud de volumes en sla de eerste initialisatie over. Controleer de migratie en ontvangst.

## Hoe vraag ik geld terug?

[Probeer Business 14 dagen](https://account.apexquorum.com) voordat u betaalt. Lees de [voorwaarden](refund.md) en dien voor aankopen via Paddle uw verzoek in bij [Paddle](https://paddle.net).
