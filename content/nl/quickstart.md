# Snel aan de slag

Zorg voor Node.js 24, Docker met Compose 2.24.4 of hoger, vertrouwde TLS-certificaten en ruimte voor images, databaselogboeken en back-ups.

## 1. Maak een account aan

[14 dagen gratis proberen](https://account.apexquorum.com) Kies in je account ‘Business 14 dagen proberen’. Download het pakket en controleer de handtekening en de images volgens de instructies.

Ontbreekt het pakket in uw account? Vraag de proefversie aan via support@apexquorum.com.

## 2. Bereid een nieuwe server voor

Laad de images. Voer deze opdrachten één keer uit in de pakketmap. Beperk de toegang tot `.local/distribution`. Controleer de certificaatnamen en de vertrouwensketen.

```sh
node scripts/init-distribution.mjs
node scripts/init-tls.mjs
```

## 3. Start de diensten

Gebruik voor lokale toegang deze opdracht. Open https://127.0.0.1:24332 met een vertrouwd certificaat.

```sh
docker compose up -d --no-build --pull never
docker compose ps -a
```

Laat voor een openbaar domein de DNS-records naar de server verwijzen. Sta inkomend TCP-verkeer op 80 en 443 en uitgaand ACME-verkeer toe. Vul uw hostnaam in `.env` in. Gebruik dan de opdracht met beide Compose-bestanden in plaats van de lokale opdracht.

```ini
AQ_DOMAIN=monitor.example.org
AQ_TLS_MODE=auto
```

```sh
docker compose -f compose.yaml -f compose.edge.yaml up -d --no-build --pull never
docker compose -f compose.yaml -f compose.edge.yaml ps -a
```

Controleer of `migrate` met code 0 is afgesloten.

## 4. Activeer de licentie

`.local/distribution/activation/admin.password`

Meld u als admin aan met het wachtwoord uit dit bestand. Wijzig het en meld u opnieuw aan. De installatie-eigenaar voert de sleutel in of kiest het ondertekende bestand. Vul voor online activering de volledige HTTPS-URL van de activeringsdienst in bij `AQ_ACTIVATION_URL`.

Vóór activering zijn alleen oefengegevens beschikbaar. Maak een organisatie aan, kies de gewenste pakketten en controleer in System Bridge per bron één ondertekende gebeurtenis.

```ini
AQ_ACTIVATION_URL=https://account.apexquorum.com/v1/activate
```

## Systemen koppelen met System Bridge

Kies voor KeyCRM, SalesDrive, BaseLinker, Shopify, WooCommerce, Odoo het juiste profiel. Vul de HTTPS-URL van de agent in bij de webhook en stel de handtekening of het toegangstoken in. Wijzig een testbestelling en controleer deze in SIGNAL.

Gebruik voor BAS het sjabloon voor HTTP-export. Bij Subiekt GT en Comarch Optima past de beheerder het SQL-sjabloon aan de rapportageweergaven aan. De agent heeft alleen leesrechten. Koppel voor andere systemen de JSON-velden in `generic_webhook`.

Open CONNECTORS.md in het pakket. Maak per bron een sleutel aan en bewaar die op de server van de agent. Controleer de tijd en het ordernummer.
