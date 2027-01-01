# Controle van bedrijfsactiviteiten

## ApexQuorum vergelijkt gegevens uit verschillende bedrijfssystemen en signaleert afwijkingen in bedrijfsprocessen.

Een artikel is verkocht voor € 120 en twee minuten later voor € 12. Controleer wie de prijs tussen de bestellingen heeft gewijzigd en of de korting was goedgekeurd.

[14 dagen gratis proberen](https://account.apexquorum.com)

## Zo werkt het

1. Koppel de bronnen in System Bridge. Stuur vanuit elk systeem een ondertekend testbericht en controleer de ontvangst.

2. ApexQuorum toetst elke transactie aan de prijshistorie, goedkeuringen en voorraadgegevens. U ziet afwijkingen zonder zelf tabellen te vergelijken.

3. Open de gebeurtenis in SIGNAL. Bekijk in Divergence Field welke registraties van elkaar afwijken.

4. Leg uw besluit vast in Reviews. Het auditlog registreert deze handeling.

## Systemen koppelen met System Bridge

Kies voor KeyCRM, SalesDrive, BaseLinker, Shopify, WooCommerce, Odoo het juiste profiel. Vul de HTTPS-URL van de agent in bij de webhook en stel de handtekening of het toegangstoken in. Wijzig een testbestelling en controleer deze in SIGNAL.

Gebruik voor BAS het sjabloon voor HTTP-export. Bij Subiekt GT en Comarch Optima past de beheerder het SQL-sjabloon aan de rapportageweergaven aan. De agent heeft alleen leesrechten. Koppel voor andere systemen de JSON-velden in `generic_webhook`.

## Vijf situaties om te onderzoeken

### Een onverklaarde korting

De goedgekeurde prijs was € 100. De webshop rekende € 80. Zoek de betrokken bestellingen en ga na of een actie het verschil van € 20 per stuk verklaart.

### De verkeerde laptop meegegeven

De aanvraag en goedkeuring noemen laptop A. Het magazijn registreerde de uitgifte van B. Vergelijk de inventarisnummers voordat u contact opneemt met de ontvanger.

### Veel voorraadcorrecties tegelijk

Een import veroorzaakt opvallend veel wijzigingen. Vergelijk de betrokken artikelen met de geplande update.

### Een serviceaccount wijzigt prijzen

Als de bron de opdrachtgever vermeldt, kunt u nagaan wie de verwerking startte en welke artikelen onder de goedkeuring vielen.

### Fout bij de nachtelijke prijsimport

Door een fout in de opslagformule daalde de prijs van een populair artikel van € 100 naar € 60 bij een kostprijs van € 75. In tien minuten kwamen er acht bestellingen binnen in plaats van de gebruikelijke twee. Vergelijk in SIGNAL vóór verzending het tijdstip van de prijswijziging met de besteltijden.

## Beveiliging op uw server

Bedrijfsgegevens, bewijsstukken en modeltraining blijven in uw omgeving. Docker Compose start de diensten. Na domeincontrole vraagt Caddy automatisch een openbaar HTTPS-certificaat aan en vernieuwt het.

Ondertekende verzoeken helpen manipulatie te herkennen. De reguliere opschoning slaat het auditlog over. Exporteer voor een onveranderbaar archief de gegevens apart naar beveiligde opslag die wijzigingen uitsluit en controleer de controlesommen.
