# Documentatie

Koppel een bron, controleer een prijswijziging en deel de bevindingen met een collega. De opdrachten gelden voor een nieuwe installatie van ApexQuorum op Linux.

## 1. Van bestelling tot onderzoek

Na een nachtelijke import kost een artikel 10 in plaats van 100. Zoek de artikelcode (SKU) in het logboek, vergelijk het tijdstip van de wijziging met de verkoop en controleer de goedkeuring van de actie. Vergelijk de verkoopprijs met de kostprijs als het magazijn die doorgeeft. Een verschil bewijst op zichzelf geen misbruik.

Collector ontvangt gebeurtenissen op uw server. Worker groepeert ze op tijd en voert controles uit. Gegevens en modellen blijven lokaal. Online activering verstuurt de sleutel en installatie-ID. Een rapport naar Telegram sturen deelt de inhoud buiten uw server.

ApexQuorum schrijft niet naar de brondatabase, blokkeert geen verzendingen en vervangt geen ERP of SIEM voor beveiligingslogboeken. Bij het koppelen van Shopify of WooCommerce worden eerdere verkopen niet opgehaald. Geef elke automatisering of AI-agent een eigen serviceaccount-ID om wijzigingen naast de importplanning te leggen.

## 2. Installatie, licentie en updates

Eén testomgeving gebruikte in rust ongeveer 286 MB RAM. Dit is geen minimum voor de server. Meet tijdens een piekimport geheugen en CPU met ‘docker stats’. Meet hoeveel de database per dag groeit en hoe snel de wachtrij leegloopt. Reserveer ruimte voor images en back-ups.

Installeer Node.js 24 en Docker Compose 2.24.4 of hoger. Controleer de ZIP-handtekening met de vertrouwde openbare releasesleutel. Pak uit en open de map ApexQuorum. Stop als de controle van images.json mislukt. Voer beide init-opdrachten slechts één keer uit.

```
docker load -i images.tar
node scripts/distribution-manifest.mjs --verify images.json
node scripts/init-distribution.mjs
node scripts/init-tls.mjs
```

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

Stel in een afgesloten netwerk vóór de start in .env AQ_ACTIVATION_URL= (leeg), AQ_TLS_MODE=manual en AQ_DOMAIN volgens het certificaat in. Plaats de keten en sleutel in certs/fullchain.pem en certs/privkey.pem. Gebruik beide Compose-bestanden volgens HTTPS.md in plaats van de lokale start.

Verwijs voor een publiek domein DNS naar de server, open TCP 80 en 443 en stel AQ_DOMAIN en AQ_TLS_MODE=auto in .env in. Caddy regelt en vernieuwt het certificaat. Deze opdracht geldt voor beide domeinmodi.

```
docker compose -f compose.yaml -f compose.edge.yaml up -d --no-build --pull never
```

Voer de sleutel van account.apexquorum.com in of geef daar de Installation ID van deze server op en laad license.json in de console. De Ed25519-handtekening bevestigt de uitgever. Zonder activering is de demo beschikbaar. Na afloop van een betaald abonnement blijft ontvangst zeven dagen actief. De proefperiode heeft geen uitloop. Daarna stopt de ontvangst van echte gegevens. Controleer de bewaartermijn apart.

Pauzeer afzenders. Bewaar PostgreSQL, .env, .local/distribution en certs buiten de server. Test herstel op een kopie. Laad en controleer de nieuwe images. Behoud de Compose-projectnaam, het volume postgres-data en de geheimen. Herhaal init niet en gebruik nooit down -v. Controleer migrate, een oude zaak en een nieuwe gebeurtenis vóór hervatting.

Stel bij databasemigraties na controle van de back-up alleen voor de update AIS_APPLY_UPGRADE=yes in. Start de nieuwe versie met de juiste Compose-opdracht. Verwijder de instelling daarna. Stop bij fouten en lees het migrate-logboek.

## 3. Een bron koppelen met System Bridge

Maak een werkorganisatie. Kies in Systemen een profiel en bewaar per bron het adres en de sleutel. Schakel de controlewachtrij voor dit systeem vóór de test in. Oude signalen komen niet automatisch in de wachtrij.

Stuur voor Shopify en WooCommerce de oorspronkelijke inhoud, het onderwerp en de handtekening van de webhook naar de agent. Een webhook is een HTTP-bericht bij een gebeurtenis. Controleer context.id en context.updated_at voor KeyCRM, data.id en data.updatedAt voor SalesDrive, order_id en date_confirmed in Unix-seconden voor BaseLinker en id, _model en write_date voor Odoo. Andere velden hangen af van de actie. Voor een prijsdaling is ook de oude prijs nodig.

Zoek de actie in CONNECTORS.md. Bewaar agent.json en geef de agent BRIDGE_SECRET + COLLECTOR_KEY. Stuur HTTPS door naar 127.0.0.1:8787/events. Pas bas-export.mjs aan voor BAS en subiekt.sql of optima.sql aan de rapportweergaven van Subiekt GT / InsERT nexo of Comarch ERP Optima. Geef alleen leesrechten. Dit zijn sjablonen in bridge-agent. De console leest de ERP-database niet rechtstreeks.

```
node bridge-agent/agent.mjs /etc/apexquorum/agent.json
```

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

## 4. Regels, modellen en MAGI

Rules toetst drempels zonder training. Bij een algemene webhook kan Worker geslaagde wijzigingen in vijf minuten tellen. De prijs 100 → 10 beschrijft de gebeurtenis. Dit bewijst niet dat CCM-P01a is afgegaan.

Median/MAD vergelijkt een meting met de gebruikelijke waarde en spreiding. Isolation Forest zoekt ongebruikelijke combinaties. Selecteer het systeem in de analyse-instellingen en controleer geschikte tijdvakken voor training, validatie en eindtest. Start de training met voldoende historie. Een lege deelverzameling of te weinig trainingsgegevens kan een score verhinderen. Eén uur verzamelen biedt geen garantie.

MAGI vergelijkt het regelresultaat met de beschikbare beoordelingen van beide modellen voor hetzelfde tijdvak. Er is geen derde model om te trainen. In Shadow blijft het oordeel van de behandelaar ongewijzigd. Slaat alleen de regel aan, controleer dan de importplanning. Houd de zaak open als vergelijkbare gegevens ontbreken.

## 5. Bedrijfscontroles met CCM

CCM toetst transacties aan organisatieregels. Controleer licentie en drempels in Instellingen. De velden beschrijven bewijs, geen kant-en-klaar webhookbericht. Batches vereisen een vertrouwde bron, ID en tijd per record, eindtijd en waar nodig bevestigde volledigheid. Een veldnaam alleen bewijst niets.

### CCM-P01a

Sterke prijswijziging van één artikel. Geef de bevestigde wijziging, SKU, positieve oude prijs en nieuwe prijs in de ingestelde valuta door. Bij 15% ligt 100 → 85 op de grens en overschrijdt 100 → 84 die grens.

### CCM-P02

Verkoop onder kostprijs is kritiek. Een lage opslag geeft een waarschuwing. Geef sku, after (verkoopprijs), cost en currency op dezelfde belastingbasis door, met de geldige kostprijs.

### CCM-P03

Toetst het aantal verschillende artikelen en de mediane prijsdaling. Lever vijf volledige minuten voor één actor met sku, before, after en currency. Opeenvolgende prijzen per artikel moeten aansluiten.

### CCM-P04

Zoekt een bestelpiek na afprijzing. Lever voor één sku tien volledige minuten bestellingen, before, after, currency, dropAt (afprijzing binnen 24 uur), restored (prijs hersteld of niet) en baseline (gebruikelijk volume).

### CCM-R01

Controleert het aandeel handmatige kortingen of retouren per actor. Lever de volledige reeks met kind, manual voor elke bewerking inclusief automatische en baseline ter vergelijking. Eén korting zegt niets over frequentie.

### CCM-S01

Gelijke bevestigde initiator en approver wijzen op zelfgoedkeuring. Lever voor gesplitste facturen 24 volledige uren per actor en counterparty met amount, limit en currency. Markeer goedgekeurde termijnen met approvedTranche.

### CCM-A01

Vergelijkt de laatste hoeveelheid met de mediaan van eerdere bewegingen. Lever minimaal zes vergelijkbare records met warehouse, sku, kind, unit en quantity. Voor uitgifte op aanvraag zijn ook volledige ticketCheck-gegevens over beleid en zoekresultaat nodig.

### CCM-A02

Zoekt herhaalde afboekingen vlak onder de grens waarvan het totaal een ingesteld veelvoud overschrijdt. Lever zeven volledige dagen voor één bevestigde actor en warehouse met amount en dezelfde limit en currency.

## 6. Onderzoek en rapport

Kies in SIGNAL een gebeurtenis. Controleer bron, tijdstip en artikel in de bewijsweergave. Neem een nieuwe zaak in de wachtrij in behandeling. Lees de waarneming en vergelijk de meting met de drempel bij de reden van de melding. Controleer de oude en nieuwe prijs. Van 100 naar 10 is een daling van 90%, geen bewezen verlies van 90.

Noteer de reden, bijvoorbeeld actienummer en looptijd. Kies veilig, verdacht of onvoldoende bewijs. Vergelijk revisies bij late gegevens voordat u de zaak heropent. Met de juiste rechten in Business of Enterprise kunt u PDF voor afdrukken of JSON voor verwerking downloaden. Controleer de Telegram-chat vóór verzending. Beperk toegang tot het auditlogboek per rol. De gewone opschoning van gebeurtenissen wist dit logboek niet.

## 7. HTTP 202 maar geen onderzoek

202 bevestigt ontvangst. Controleer organisatie, systeem, UTC-tijd, ID, actie, resultaat en koppelversie in het logboek. Een containerstart is geen verkoop. Webhooks zonder route of HTTP-status leveren geen verkeersstatistiek.

Controleer in Diagnostiek de laatste activiteit van Worker, de wachtrijen en fouten. Wacht tot het tijdvak sluit. Controleer drempel, rechten, licentie en inschakeltijd van de wachtrij. Stuur in een aparte test met drempel 10 binnen vijf minuten 12 geslaagde wijzigingen van één uitvoerder met verschillende ID’s. Zoek de melding over wijzigingsfrequentie. Controleer bij één gebeurtenis op hergebruikte ID’s.
