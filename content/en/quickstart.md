# Quickstart

Prepare Node.js 24, Docker with Compose 2.24.4 or later, trusted TLS certificates and space for images, database logs and backups.

## 1. Create your account

[Try free for 14 days](https://account.apexquorum.com) In your account, select “Try Business for 14 days”. Download the kit and follow its instructions to verify the signature and images.

If the kit is missing from your account, request the trial build at support@apexquorum.com.

## 2. Prepare a new server

Load the supplied images. Run these commands once from the kit directory. Restrict access to `.local/distribution` and check certificate names and trust.

```sh
node scripts/init-distribution.mjs
node scripts/init-tls.mjs
```

## 3. Start the services

For access on this machine only, run the following command. Open https://127.0.0.1:24332 with a trusted certificate.

```sh
docker compose up -d --no-build --pull never
docker compose ps -a
```

For a public domain, point DNS to the server, open inbound TCP 80 and 443 and allow outbound ACME traffic. Set these values in `.env` with your hostname and use the two-file command instead.

```ini
AQ_DOMAIN=monitor.example.org
AQ_TLS_MODE=auto
```

```sh
docker compose -f compose.yaml -f compose.edge.yaml up -d --no-build --pull never
docker compose -f compose.yaml -f compose.edge.yaml ps -a
```

Check that `migrate` exited with code 0.

## 4. Activate and verify

`.local/distribution/activation/admin.password`

Sign in as admin with the password from the file above. Change it and sign in again. The installation owner enters the trial key or selects the signed file. Online activation requires the issuer’s full HTTPS endpoint in `AQ_ACTIVATION_URL`.

Until activation, only training data is available. Create an organisation, choose business packs and verify a signed event from each source in System Bridge.

```ini
AQ_ACTIVATION_URL=https://account.apexquorum.com/v1/activate
```

## Connect your systems with System Bridge

For KeyCRM, SalesDrive, BaseLinker, Shopify, WooCommerce, Odoo, select a profile, enter the agent’s HTTPS URL in the webhook settings and configure the signature or access token. Update a test order and check it in SIGNAL.

Use the HTTP export template for BAS. For Subiekt GT and Comarch Optima, have an administrator match the SQL template to your reporting views. The agent only reads data. For other systems, map JSON fields in `generic_webhook`.

Open CONNECTORS.md in the kit. Issue a separate key for each source and store it on the agent server. Check the event time and order number.
