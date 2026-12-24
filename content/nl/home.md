# Spoor prijsfouten op die uw marge verkleinen

## Vind bestellingen met een te lage prijs en controleer wie de wijziging heeft goedgekeurd.

ApexQuorum vergelijkt gegevens uit uw webshop, ERP en magazijn op uw eigen server. Volg de verwerking van de oorspronkelijke aanvraag tot de uiteindelijke boeking.

[14 dagen gratis proberen](https://account.apexquorum.com)

## Zo werkt het

1. Koppel de bronnen in System Bridge. Stuur vanuit elk systeem een ondertekend testbericht en controleer de ontvangst.

2. ApexQuorum toetst elke transactie aan de prijshistorie, goedkeuringen en voorraadgegevens. U ziet afwijkingen zonder zelf tabellen te vergelijken.

3. Open de gebeurtenis in SIGNAL. Bekijk in Divergence Field welke registraties van elkaar afwijken.

4. Leg uw besluit vast in Reviews. Het auditlog registreert deze handeling.

## Vier situaties om te onderzoeken

### Een onverklaarde korting

De goedgekeurde prijs was € 100. De webshop rekende € 80. Zoek de betrokken bestellingen en ga na of een actie het verschil van € 20 per stuk verklaart.

### De verkeerde laptop meegegeven

De aanvraag en goedkeuring noemen laptop A. Het magazijn registreerde de uitgifte van B. Vergelijk de inventarisnummers voordat u contact opneemt met de ontvanger.

### Veel voorraadcorrecties tegelijk

Een import veroorzaakt opvallend veel wijzigingen. Vergelijk de betrokken artikelen met de geplande update.

### Een serviceaccount wijzigt prijzen

Als de bron de opdrachtgever vermeldt, kunt u nagaan wie de verwerking startte en welke artikelen onder de goedkeuring vielen.

## Beveiliging op uw server

Bedrijfsgegevens, bewijsstukken en modeltraining blijven in uw omgeving. Docker Compose start de diensten. Na domeincontrole vraagt Caddy automatisch een openbaar HTTPS-certificaat aan en vernieuwt het.

Ondertekende verzoeken helpen manipulatie te herkennen. De reguliere opschoning slaat het auditlog over. Exporteer voor een onveranderbaar archief de gegevens apart naar beveiligde opslag die wijzigingen uitsluit en controleer de controlesommen.
