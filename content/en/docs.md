# Documentation

Connect your first source, check a price change and hand the findings to a colleague. The commands below assume a fresh ApexQuorum installation on Linux.

## 1. From order to investigation

After an overnight import, an item listed at 100 sells for 10. Look up its product code (SKU) in the event log, compare the change time with the sale and check the promotion approval. If the warehouse supplied unit cost, compare it with the sale price. A discrepancy alone does not prove misconduct.

Collector receives events on your server. Worker groups them by time and runs checks in the background. Records and models stay on the server. Online activation sends the key and installation ID. Sending a report to Telegram shares its contents outside your server.

ApexQuorum does not write to your source database, hold shipments, replace your ERP or take over security log management from a SIEM. Connecting Shopify or WooCommerce does not import past sales. Give each automation or AI agent a distinct service account ID so you can compare bursts of edits with scheduled imports.

## 2. Installation, licensing and updates

One test installation used about 286 MB of RAM at idle. This is not a server minimum. Use “docker stats” during peak imports to check memory and CPU. Measure daily database growth and queue drain time. Reserve disk space for images and backups.

Install Node.js 24 and Docker Compose 2.24.4 or later. Verify the ZIP signature with the trusted release public key. Extract it and enter the ApexQuorum directory. Stop if images.json verification fails. Run both init commands only once.

```
docker load -i images.tar
node scripts/distribution-manifest.mjs --verify images.json
node scripts/init-distribution.mjs
node scripts/init-tls.mjs
```

Check container user permissions in FIRST-RUN.uk.md. For a local test run the commands below. Wait for migrate to exit with code 0. Verify the certificate at https://127.0.0.1:24332. Sign in as admin using .local/distribution/activation/admin.password and change the password immediately.

On Linux with owner UID 1000, standard Docker and the acl package, grant Worker access to its login file and models. For another UID or rootless Docker check user mappings first. Never make secrets world-readable.

```
id -u
setfacl -m u:65532:r .local/distribution/sm_feature_login
setfacl -m u:65532:rwx .local/distribution/models
```

```
docker compose up -d --no-build --pull never
docker compose ps -a
```

For an isolated network, before startup set AQ_ACTIVATION_URL= (empty), AQ_TLS_MODE=manual and AQ_DOMAIN matching the certificate in .env. Put the chain and private key in certs/fullchain.pem and certs/privkey.pem. Use both Compose files as shown in HTTPS.md instead of the local startup command.

For a public domain, point DNS at the server, open TCP 80 and 443 and set AQ_DOMAIN and AQ_TLS_MODE=auto in .env. Caddy obtains and renews the certificate. Use the following command for both domain modes.

```
docker compose -f compose.yaml -f compose.edge.yaml up -d --no-build --pull never
```

Enter the key from account.apexquorum.com or give the account portal this server’s Installation ID and import the resulting license.json into the console. The Ed25519 signature verifies the licence issuer. Without activation you can use the demo. Paid licences allow seven more days of intake after expiry. Trials have no grace period. Live intake then pauses. Retention is a separate setting.

Pause senders before updating. Back up PostgreSQL, .env, .local/distribution and certs off the server. Test a restore on a copy. Load and verify the new images. Keep the Compose project name, postgres-data volume and secrets. Never repeat init or run down -v. Check migrate, an existing case and a new event before resuming traffic.

If the existing database needs migrations, set AIS_APPLY_UPGRADE=yes only for the upgrade after checking your backup. Start the new kit with the Compose command for your mode. Remove the flag afterwards. On failure stop and read the migrate log.

## 3. Connect a source with System Bridge

Create a working organisation. Open Systems, choose a profile and save the URL and key separately for each source. Enable the review queue for that system before testing. Older signals do not enter the queue automatically.

For Shopify and WooCommerce forward the original webhook body, topic and signature to the agent. A webhook is an HTTP message sent when something changes. Check context.id and context.updated_at for KeyCRM, data.id and data.updatedAt for SalesDrive, order_id and date_confirmed in Unix seconds for BaseLinker, and id, _model and write_date for Odoo. These are starting fields. Required details vary by action. A price drop also needs the previous price.

Find the action in CONNECTORS.md. Save agent.json and supply the agent with two distinct secrets, BRIDGE_SECRET and COLLECTOR_KEY. Forward HTTPS to 127.0.0.1:8787/events. For BAS adapt bas-export.mjs. For Subiekt GT / InsERT nexo and Comarch ERP Optima adapt subiekt.sql or optima.sql to your reporting views. Grant read access only. These are templates in bridge-agent. The console does not connect directly to the ERP database.

```
node bridge-agent/agent.mjs /etc/apexquorum/agent.json
```

For custom JSON choose Universal HTTP Webhook. Map the event ID to event_id and the UTC timestamp to occurred_at. For this example map actor to actor_id, action to action, result to result, both object and item to sku, operation type to operation and both prices and currency to the matching fields. Replace the timestamp with the current time. Give each event a new ID and reuse it for retries.

```
{
  "event_id": "price-001", "occurred_at": "<UTC ISO 8601>",
  "actor_id": "operator-01", "action": "update", "result": "success",
  "operation": "price.update", "sku": "QA-12",
  "old_price": 100, "new_price": 10, "currency": "UAH"
}
```

For a direct request to Collector use the wizard URL. The HMAC-SHA256 signature detects changes to the message. Compute it over the exact UTF-8 JSON bytes using the full integration key. Encode it as 64 lowercase hexadecimal characters and send those same bytes. Omit customer contact details.

```
POST /v1/webhooks/<integration_id>
Content-Type: application/json
Authorization: Bearer <integration_key>
X-Hub-Signature: sha256=<hex>
```

## 4. Rules, models and MAGI

Rules checks thresholds without training. For a generic webhook Worker can count successful changes over five minutes. A price of 100 → 10 in evidence describes the record. It does not establish that CCM-P01a fired.

Median/MAD compares a measurement with its typical value and spread. Isolation Forest looks for unusual combinations of measurements. In analytics settings select the system and check usable time windows for training, validation and a separate final test. Start training once history is available. An empty split or too few training windows can leave a model without a score. One hour of operation is no guarantee.

MAGI compares the rule result with the two available model assessments for the same time window. There is no third model to train. In Shadow mode the observation leaves the operator’s decision unchanged. If a rule fires while both models see normal activity, check the import schedule. Without comparable evidence, leave the question open.

## 5. CCM business checks

CCM checks transactions against organisation policy. Check licence access and thresholds in Settings. The fields below describe evidence, not a webhook payload. Batches need a trusted source, ID and time for each record, a window end and, where required, confirmation of completeness. Naming a field does not make it trusted.

### CCM-P01a

A sharp price change for one item. Supply a verified change, SKU, positive old price and new price in the configured currency. At a 15% drop threshold, 100 → 85 equals the threshold and 100 → 84 exceeds it.

### CCM-P02

A sale below cost is critical. A low markup gives a warning. Supply sku, after (selling price), cost and currency on the same tax basis, with cost valid at the sale time.

### CCM-P03

Checks the number of distinct items and median price drop in a bulk edit. Supply five complete minutes for one actor with sku, before, after and currency. For repeated edits of an item the next old price must match the preceding new price.

### CCM-P04

Looks for an order surge after a markdown. For one sku supply ten complete minutes of orders, before, after, currency, dropAt (markdown within the past day), restored (price restored or not) and baseline (usual volume).

### CCM-R01

Checks the share of manual discounts or returns in a complete sample for one actor. Supply kind, manual for every transaction including automated ones, and baseline for comparison with normal activity. One large discount cannot establish frequency.

### CCM-S01

Matching verified initiator and approver indicates self-approval. Split invoices require a full 24 hours for one actor and counterparty with amount, limit and currency. Mark authorised instalments with approvedTranche.

### CCM-A01

Compares the latest quantity with the median of earlier movements. Supply at least six comparable records with warehouse, sku, kind, unit and quantity. Checking an issue against a ticket also requires complete ticketCheck evidence of the policy and lookup result.

### CCM-A02

Looks for repeated write-offs just below the limit whose total exceeds a configured multiple of that limit. Supply seven complete days for one verified actor and warehouse with amount, a common limit and currency.

## 6. Review and report

Select an event in SIGNAL. In the evidence inspector check source, time and item. Open a new case in the queue and start the review. Read What happened, then compare the measurement with the threshold under Why this was flagged. For price evidence check Before, After and Change. A move from 100 to 10 is a 90% drop, not proof of a loss of 90.

Record the reason, such as the promotion reference and dates. Choose benign, suspicious or insufficient evidence. Compare revisions if late records arrive before reopening. With appropriate permissions on Business or Enterprise, download PDF for printing or JSON for processing. Check the destination chat before sending to Telegram. Restrict audit log access by role. Routine event retention does not clear it.

## 7. HTTP 202 but no investigation

202 confirms intake. In the event log check organisation, system, UTC time, ID, action, result and mapping version. A container startup log is not a sale. Webhooks without routes or HTTP status cannot describe application request traffic.

In Diagnostics check the last Worker heartbeat, event and window queues and errors. Wait for the window to close. Check threshold, permissions, licence and queue activation time. For an isolated test at threshold 10, send 12 successful changes by one actor with distinct IDs within five minutes. Look for the change-rate signal. If only one event appears, check for reused IDs.
