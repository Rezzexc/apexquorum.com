# Documentatie

Begin met een oefenzaak. Aan de hand van een laptopuitgifte volgt u een signaal terug naar de bron en leert u uw besluit te onderbouwen. Voor de serverinstallatie gaat u naar deel 6.

## 1. Uw eerste zaak in de demo

Wijzig na de eerste aanmelding het tijdelijke wachtwoord en kies ‘Демо · Навчальний стенд’ bij de organisaties. Een nieuwe installatie bevat al oefengegevens. U kunt ze bekijken voordat u een licentie activeert of uw winkel koppelt.

Laat alle systemen zichtbaar en open de laptopzaak. Aanvraag REQ-42 vermeldt NB-041. Goedkeuring APR-81 in Approval Demo noemt dezelfde laptop. Bij de uitgifte OUT-19 in Snipe-IT Demo staat NB-014. Wie alleen op Approval Demo filtert, mist het verschil.

Noteer wat vaststaat en wat nog open is. Bijvoorbeeld ‘De inventarisnummers verschillen. Controleer de uitgiftebon en de toestemming voor vervanging.’ De oefengegevens horen bij een aparte organisatie en tellen niet mee in de cijfers van uw winkel. Wissel terug naar uw eigen organisatie om verder te werken.

## 2. Overzicht en het Divergence Field

Open het Divergence Field in het overzicht. De bovenste tijdlijn toont activiteit en signalen in de gekozen periode. Hoe hoger de balk, hoe meer gebeurtenissen. Een actie staat op het tijdstip waarop die plaatsvond, een signaal op het tijdstip van detectie. De markering kan dus rechts van de piek staan. Een klik toont maximaal 45 minuten rond de laatste gebeurtenis in die balk.

Probeer deze oefening van dertig seconden. Om 09:13 zijn veel prijzen gewijzigd. Beweeg de muis over de hoge balk om de tijd te controleren en klik erop. Open de precieze intervalkeuze, vul op dezelfde datum 09:13:00 en 09:14:00 lokale tijd in en pas het interval toe. De zoom verandert alleen de weergave. Een vijfminutenregel blijft vijf minuten beoordelen.

Elk systeem heeft onderaan een eigen rij. Zoek de prijswijziging en kijk of daarna hetzelfde artikel is besteld. Open het record bij Live-activiteit en de bijbehorende zaak, indien aangemaakt, in de onderzoekswachtrij ernaast. Maak de periode ruimer als het signaal buiten de minuut valt. Tijd alleen bewijst geen verband.

## 3. Van signaal naar besluit

Selecteer in SIGNAL een gebeurtenis en controleer bron, tijd en artikel in de bewijsweergave. Neem een nieuwe zaak in de wachtrij in behandeling. Lees wat er gebeurde en vergelijk bij de reden van de melding de meting met de drempel, bijvoorbeeld twaalf wijzigingen in vijf minuten bij een grens van tien.

Vergelijk bij prijswijzigingen de oude en nieuwe waarden in het bewijs. Van 100 naar 10 betekent een daling van 90%. Voor een verliesberekening hebt u ook de kostprijs, hoeveelheid en verzendstatus nodig. Bij een melding over de frequentie bewijst het percentage op zichzelf niet dat CCM-P01a is afgegaan.

Noteer wat u hebt gecontroleerd, bijvoorbeeld het actienummer en de looptijd. Markeer de activiteit als veilig of verdacht of vermeld dat bewijs ontbreekt. Vergelijk bij late gebeurtenissen de eerste en huidige revisie voordat u de zaak heropent.

Met de juiste rechten in Business of Enterprise kunt u PDF voor afdrukken of JSON voor verwerking downloaden. Controleer vóór verzending naar Telegram wie de groepschat kan lezen. Beperk toegang tot het auditlogboek per rol. Gewone opschoning van gebeurtenissen laat dit logboek intact.

## 4. MAGI in de Shadow-modus

Een regel toetst of een grens is overschreden. Modellen schatten hoe ongebruikelijk het gedrag voor dit systeem is. MAGI vergelijkt die uitkomsten binnen hetzelfde tijdvak zodat u weet wat eerst aandacht verdient. Een derde model trainen is niet nodig.

Rules telt bewerkingen volgens ingestelde voorwaarden. Median/MAD vergelijkt een meting met de gebruikelijke waarde en spreiding. Isolation Forest zoekt ongebruikelijke combinaties van metingen die afzonderlijk normaal kunnen lijken. Lees de conclusie per methode. De scores hebben verschillende schalen en geven geen fraudekans aan.

Median/MAD vergelijkt een meting met de gebruikelijke waarde en spreiding. Isolation Forest zoekt ongebruikelijke combinaties. Selecteer het systeem in de analyse-instellingen en controleer geschikte tijdvakken voor training, validatie en eindtest. Start de training met voldoende historie. Een lege deelverzameling of te weinig trainingsgegevens kan een score verhinderen. Eén uur verzamelen biedt geen garantie.

De regel slaat aan maar beide modellen zien normale activiteit. Elke nacht om twee uur wijzigt een serviceaccount honderden prijzen. Dit overschrijdt de grens maar is gebruikelijk voor de winkel. Vergelijk account, tijd en artikelen met de importplanning. Ook een geplande import kan een verkeerde formule bevatten.

De regel en beide modellen melden een afwijking. Rond het middaguur heeft een manager meerdere categorieën gewijzigd. Begin bij de grootste prijsdalingen en controleer daarna de goedkeuringen en bestellingen. Geef de zaak voorrang zonder al misbruik te veronderstellen.

Bekijk bij uiteenlopende modeluitkomsten de afzonderlijke metingen. Laat de vraag open als gegevens niet vergelijkbaar zijn. In Shadow sluit MAGI geen zaken en verandert het uw besluit niet. U beoordeelt wat de stukken aantonen.

## 5. CCM-controles in de praktijk

Bekijk de licentie, ingeschakelde controles en drempels bij de organisatie-instellingen. Eenvoudige regels kunnen direct werken. Andere controles vereisen een volledige periode. De voorbeelden beschrijven het benodigde bewijs en zijn geen kant-en-klare webhookberichten.

Gebruik voor batches een vertrouwde bron en geef per record de ID en het tijdstip door. Vermeld ook de periodegrens en bevestig zo nodig dat de batch volledig is.

### CCM-P01a

Een import verlaagt de prijs van 100 naar 84. Bij een drempel van 15% gaat dit eroverheen, terwijl 100 naar 85 precies op de grens ligt. Lever de bevestigde wijziging met artikelcode, positieve oude prijs en nieuwe prijs in de ingestelde valuta.

### CCM-P02

Een actie laat weinig opslag over of leidt tot verkoop onder de kostprijs. Het eerste kan een waarschuwing geven, het tweede een kritieke melding. Lever de artikelcode, verkoopprijs en toen geldige kostprijs in dezelfde valuta en op dezelfde belastingbasis.

### CCM-P03

Een import verlaagt de prijzen van de hele catalogus. De controle telt verschillende artikelen in vijf minuten en berekent de mediane prijsdaling. Lever alle wijzigingen van één uitvoerder met tijd, artikel, valuta en beide prijzen. Vervolgwijzigingen moeten aansluiten bij de vorige prijs.

### CCM-P04

Na een afprijzing ontstaat een bestelpiek. Lever alle bestellingen van het artikel over tien minuten, het gebruikelijke volume, beide prijzen, valuta, tijdstip van de afprijzing binnen 24 uur en de status van prijsherstel.

### CCM-R01

Een medewerker verwerkt opvallend vaak kortingen of retouren handmatig. Lever alle bewerkingen van hetzelfde type van die medewerker, ook automatische, markeer handmatige ingrepen en geef het gebruikelijke aandeel door. Eén grote korting zegt niets over de frequentie.

### CCM-S01

Iemand keurt de eigen aanvraag goed of splitst facturen onder de grens. Voor het eerste zijn bevestigde identiteiten van aanvrager en goedkeurder nodig. Lever voor het tweede 24 volledige uren per uitvoerder en tegenpartij met bedragen, valuta en limiet. Markeer goedgekeurde termijnen apart.

### CCM-A01

Een magazijn geeft veel meer stuks uit dan anders. Voor de mediaan zijn minimaal zes vergelijkbare bewegingen van hetzelfde artikel in hetzelfde magazijn met dezelfde eenheid nodig. Geef voor de aanvraagcontrole ook aan of een aanvraag verplicht is, wat de zoekactie opleverde en welk artikel eventueel was aangevraagd.

### CCM-A02

Een medewerker boekt herhaaldelijk net onder de limiet af. De controle vergelijkt aantal en totaalbedrag met de ingestelde grenzen. Lever zeven volledige dagen voor dezelfde bevestigde uitvoerder en hetzelfde magazijn met bedragen, gezamenlijke limiet en valuta.

## 6. Beheer van server, licentie en updates

Collector ontvangt gebeurtenissen op uw server. Worker groepeert ze op tijd en voert controles uit. Gegevens en modellen blijven lokaal. Online activering verstuurt de sleutel en installatie-ID. Een rapport naar Telegram sturen deelt de inhoud buiten uw server.

ApexQuorum schrijft niet naar de brondatabase, blokkeert geen verzendingen en vervangt geen ERP of SIEM voor beveiligingslogboeken. Bij het koppelen van Shopify of WooCommerce worden eerdere verkopen niet opgehaald. Geef elke automatisering of AI-agent een eigen serviceaccount-ID om wijzigingen naast de importplanning te leggen.

### Server voorbereiden

Eén testomgeving gebruikte in rust ongeveer 286 MB RAM. Dit is geen minimum voor de server. Meet tijdens een piekimport geheugen en CPU met ‘docker stats’. Meet hoeveel de database per dag groeit en hoe snel de wachtrij leegloopt. Reserveer ruimte voor images en back-ups.

Installeer Node.js 24 en Docker Compose 2.24.4 of hoger. Controleer de ZIP-handtekening met de vertrouwde openbare releasesleutel. Pak uit en open de map ApexQuorum. Stop als de controle van images.json mislukt. Voer beide init-opdrachten slechts één keer uit.

```
docker load -i images.tar
node scripts/distribution-manifest.mjs --verify images.json
node scripts/init-distribution.mjs
node scripts/init-tls.mjs
```

### Lokaal testen

Controleer de rechten voor containergebruikers in FIRST-RUN.uk.md. Voer voor een lokale test onderstaande opdrachten uit. Wacht op afsluitcode 0 van migrate. Controleer het certificaat van https://127.0.0.1:24332. Meld u aan als admin met .local/distribution/activation/admin.password en wijzig het wachtwoord meteen.

Geef op Linux met eigenaar-UID 1000, standaard Docker en acl de Worker toegang tot zijn aanmeldbestand en modellen. Controleer bij een andere UID of rootless Docker eerst de gebruikerskoppeling. Maak geheimen nooit voor iedereen leesbaar.

```
id -u
setfacl -m u:65532:r .local/distribution/sm_feature_login
setfacl -m u:65532:rwx .local/distribution/models
```

```
docker compose up -d --no-build --pull never
docker compose ps -a
```

### Domein en afgesloten netwerk

Stel in een afgesloten netwerk vóór de start in .env AQ_ACTIVATION_URL= (leeg), AQ_TLS_MODE=manual en AQ_DOMAIN volgens het certificaat in. Plaats de keten en sleutel in certs/fullchain.pem en certs/privkey.pem. Gebruik beide Compose-bestanden volgens HTTPS.md in plaats van de lokale start.

Verwijs voor een publiek domein DNS naar de server, open TCP 80 en 443 en stel AQ_DOMAIN en AQ_TLS_MODE=auto in .env in. Caddy regelt en vernieuwt het certificaat. Deze opdracht geldt voor beide domeinmodi.

```
docker compose -f compose.yaml -f compose.edge.yaml up -d --no-build --pull never
```

### Activering en verlenging

Voer de sleutel van account.apexquorum.com in of geef daar de Installation ID van deze server op en laad license.json in de console. De Ed25519-handtekening bevestigt de uitgever. Zonder activering is de demo beschikbaar. Na afloop van een betaald abonnement blijft ontvangst zeven dagen actief. De proefperiode heeft geen uitloop. Daarna stopt de ontvangst van echte gegevens. Controleer de bewaartermijn apart.

### Bijwerken met behoud van historie

Pauzeer afzenders. Bewaar PostgreSQL, .env, .local/distribution en certs buiten de server. Test herstel op een kopie. Laad en controleer de nieuwe images. Behoud de Compose-projectnaam, het volume postgres-data en de geheimen. Herhaal init niet en gebruik nooit down -v. Controleer migrate, een oude zaak en een nieuwe gebeurtenis vóór hervatting.

Stel bij databasemigraties na controle van de back-up alleen voor de update AIS_APPLY_UPGRADE=yes in. Start de nieuwe versie met de juiste Compose-opdracht. Verwijder de instelling daarna. Stop bij fouten en lees het migrate-logboek.

## 7. Een bron koppelen als beheerder

### Een profiel kiezen

Maak een werkorganisatie. Kies in Systemen een profiel en bewaar per bron het adres en de sleutel. Schakel de controlewachtrij voor dit systeem vóór de test in. Oude signalen komen niet automatisch in de wachtrij.

Stuur voor Shopify en WooCommerce de oorspronkelijke inhoud, het onderwerp en de handtekening van de webhook naar de agent. Een webhook is een HTTP-bericht bij een gebeurtenis. Controleer context.id en context.updated_at voor KeyCRM, data.id en data.updatedAt voor SalesDrive, order_id en date_confirmed in Unix-seconden voor BaseLinker en id, _model en write_date voor Odoo. Andere velden hangen af van de actie. Voor een prijsdaling is ook de oude prijs nodig.

Zoek de actie in CONNECTORS.md. Bewaar agent.json en geef de agent BRIDGE_SECRET + COLLECTOR_KEY. Stuur HTTPS door naar 127.0.0.1:8787/events. Pas bas-export.mjs aan voor BAS en subiekt.sql of optima.sql aan de rapportweergaven van Subiekt GT / InsERT nexo of Comarch ERP Optima. Geef alleen leesrechten. Dit zijn sjablonen in bridge-agent. De console leest de ERP-database niet rechtstreeks.

```
node bridge-agent/agent.mjs /etc/apexquorum/agent.json
```

### Voorbeeld voor eigen JSON

Kies Universal HTTP Webhook voor eigen JSON. Koppel de gebeurtenis-ID aan event_id en de UTC-tijd aan occurred_at. Koppel uitvoerder aan actor_id, actie aan action, resultaat aan result, object en artikel aan sku, type aan operation en prijzen en valuta aan de overeenkomstige velden. Vul de actuele tijd in. Gebruik een nieuwe ID per gebeurtenis en dezelfde ID bij herhaling.

```
{
  "event_id": "price-001", "occurred_at": "<UTC ISO 8601>",
  "actor_id": "operator-01", "action": "update", "result": "success",
  "operation": "price.update", "sku": "QA-12",
  "old_price": 100, "new_price": 10, "currency": "UAH"
}
```

Gebruik voor Collector het adres uit de wizard. De HMAC-SHA256-handtekening detecteert wijzigingen. Bereken deze met de volledige integratiesleutel over de exacte UTF-8-bytes van het JSON-bericht. Gebruik 64 kleine hexadecimale tekens en verstuur dezelfde bytes. Laat contactgegevens van klanten weg.

```
POST /v1/webhooks/<integration_id>
Content-Type: application/json
Authorization: Bearer <integration_key>
X-Hub-Signature: sha256=<hex>
```

## 8. Wel een gebeurtenis maar geen onderzoek

202 bevestigt ontvangst. Controleer organisatie, systeem, UTC-tijd, ID, actie, resultaat en koppelversie in het logboek. Een containerstart is geen verkoop. Webhooks zonder route of HTTP-status leveren geen verkeersstatistiek.

Controleer in Diagnostiek de laatste activiteit van Worker, de wachtrijen en fouten. Wacht tot het tijdvak sluit. Controleer drempel, rechten, licentie en inschakeltijd van de wachtrij. Stuur in een aparte test met drempel 10 binnen vijf minuten 12 geslaagde wijzigingen van één uitvoerder met verschillende ID’s. Zoek de melding over wijzigingsfrequentie. Controleer bij één gebeurtenis op hergebruikte ID’s.
