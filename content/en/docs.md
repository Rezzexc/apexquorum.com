# Documentation

Start with a practice case. A laptop handover shows how to trace a signal back to a source record and explain your decision. If you are setting up the server, go to section 6.

## 1. Your first case in the demo organisation

After you sign in and change the temporary password, open the organisation selector and choose “Демо · Навчальний стенд”. A fresh installation already contains sample events. You can explore them before activating a licence or connecting your store.

Keep all systems in view and open the laptop case. Request REQ-42 lists NB-041. In Approval Demo, approval APR-81 names that same laptop. In Snipe-IT Demo, handover OUT-19 lists NB-014. Filtering by Approval Demo alone would hide the handover that reveals the mismatch.

Try recording what you know and what you still need. For example, “The asset tags differ. Check the handover record and permission to substitute the laptop.” Demo records belong to a separate organisation and stay out of your store’s figures. Switch organisations to return to work.

## 2. Overview and the Divergence Field

Open the Divergence Field on Overview. The upper activity and risk timeline shows when activity peaked. Taller bars mean more recorded events. Events appear at the time of the action, whereas signals appear at detection time. A signal may sit to the right of the peak that prompted it. A click opens up to 45 minutes around the last event in that bar.

Try this 30-second exercise. Suppose prices changed in bulk at 09:13. Hover over the tall bar to check its time, then click it. Open the precise interval controls, enter 09:13:00 and 09:14:00 on the same date in local time and apply the interval. Zoom changes the view only. A five-minute rule still evaluates the full five minutes.

Each system has a lane below. Find the price change and look for a subsequent order for the same item. Open the record in Live activity and the related case, if one was created, in the neighbouring Investigation queue. Widen the interval if the signal falls outside that minute. Timing alone cannot establish a link.

## 3. From signal to decision

Select an event in SIGNAL and check the source, time and item in the evidence inspector. In the queue, open a new case and start the review. Read What happened, then compare the measurement with the threshold under Why this was flagged. You might see 12 changes in five minutes against a limit of 10.

For price updates, compare Before and After in Evidence. A change from 100 to 10 is a 90% drop. Estimating the loss also requires unit cost, quantity and shipment status. If the case began with a high change rate, the percentage alone does not establish that CCM-P01a fired.

Record what you verified, such as the promotion reference and dates. Mark the activity benign or suspicious, or record insufficient evidence. If late events arrive, compare the original and current revisions before deciding whether to reopen the case.

With the required permissions on Business or Enterprise, download a PDF for printing or JSON for processing. Before sending a PDF to Telegram, check who can read the organisation’s chat. Restrict audit log access by role. Routine event retention leaves that log intact.

## 4. Reading MAGI in Shadow mode

A rule asks whether activity crossed a threshold. Models ask how unusual that activity is for this system. MAGI compares those answers for the same time window so you can decide what to check first. There is no third model to train.

Rules counts operations against configured conditions. Median/MAD compares a measurement with its usual value and spread. Isolation Forest looks for unusual combinations of measurements that may each seem ordinary on their own. Read each method’s conclusion. The scores use different scales and do not measure the probability of fraud.

Median/MAD compares a measurement with its typical value and spread. Isolation Forest looks for unusual combinations of measurements. In analytics settings select the system and check usable time windows for training, validation and a separate final test. Start training once history is available. An empty split or too few training windows can leave a model without a score. One hour of operation is no guarantee.

The rule fires but both models see ordinary activity. A service account updates hundreds of prices every night at two. That exceeds the limit but is typical for this store. Compare the account, time and products with the scheduled import. Even a scheduled job can use the wrong formula.

The rule and both models flag unusual activity. A manager’s account changed several categories at midday. Start with the largest price drops, then check approvals and subsequent orders. Agreement makes this a priority for review without establishing misconduct.

When the models disagree, inspect the individual measurements. When data cannot be compared, leave the question open. In Shadow mode MAGI cannot close the case or change an operator’s decision. You decide what the records support.

## 5. CCM business checks in practice

Check your organisation’s settings for licence coverage, enabled controls and saved thresholds. A simple rule can work immediately, while a check across multiple transactions may require a complete period. The examples describe the evidence each check needs, not a webhook payload.

For batch checks, use a trusted source and include each record’s ID and timestamp, the interval boundary and, where required, confirmation that the batch is complete.

### CCM-P01a

An import reduced a price from 100 to 84. At a 15% drop threshold this crosses the limit, whereas 100 to 85 only reaches it. Supply a verified change with the item code, positive previous price and new price in the configured currency.

### CCM-P02

A promotion left little markup or pushed the sale below cost. The first can trigger a warning and the second a critical signal. Send the item code, selling price and cost valid at the time, using the same currency and tax basis.

### CCM-P03

An import applied a markdown across the catalogue. Over five minutes the check counts distinct items and measures the median price drop. Supply all edits by one actor with time, item, currency and both prices. For repeated edits, each old price must match the previous new one.

### CCM-P04

Orders for a discounted item surged within ten minutes. Provide all orders for that item in the ten-minute window, usual volume, both prices, currency, the markdown time within the past day and whether the price was restored.

### CCM-R01

An employee applies manual discounts or returns unusually often. Send all operations of one type by that employee, including automatic ones, mark manual entries and provide the usual share for comparison. One large discount alone cannot establish frequency.

### CCM-S01

A buyer approved their own request, or invoices were split below a limit. Self-approval requires verified requester and approver IDs. For splitting, send a complete 24 hours for one actor and counterparty with amounts, currency and limit. Identify authorised instalments separately.

### CCM-A01

A warehouse issued many more units than usual. Comparison with the median requires at least six movements of the same type for one warehouse and item with quantities in the same unit. For ticket checks include the requirement, lookup result and requested item code if found.

### CCM-A02

An employee repeatedly wrote off amounts just below the limit. The check compares their count and combined value with configured limits. Supply seven complete days for the same verified actor and warehouse, with amounts, common limit and currency.

## 6. Administrator guide to installation, licensing and updates

Collector receives events on your server. Worker groups them by time and runs checks in the background. Records and models stay on the server. Online activation sends the key and installation ID. Sending a report to Telegram shares its contents outside your server.

ApexQuorum does not write to your source database, hold shipments, replace your ERP or take over security log management from a SIEM. Connecting Shopify or WooCommerce does not import past sales. Give each automation or AI agent a distinct service account ID so you can compare bursts of edits with scheduled imports.

### Prepare the host

One test installation used about 286 MB of RAM at idle. This is not a server minimum. Use “docker stats” during peak imports to check memory and CPU. Measure daily database growth and queue drain time. Reserve disk space for images and backups.

Install Node.js 24 and Docker Compose 2.24.4 or later. Verify the ZIP signature with the trusted release public key. Extract it and enter the ApexQuorum directory. Stop if images.json verification fails. Run both init commands only once.

```
docker load -i images.tar
node scripts/distribution-manifest.mjs --verify images.json
node scripts/init-distribution.mjs
node scripts/init-tls.mjs
```

### Local test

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

### Domains and isolated networks

For an isolated network, before startup set AQ_ACTIVATION_URL= (empty), AQ_TLS_MODE=manual and AQ_DOMAIN matching the certificate in .env. Put the chain and private key in certs/fullchain.pem and certs/privkey.pem. Use both Compose files as shown in HTTPS.md instead of the local startup command.

For a public domain, point DNS at the server, open TCP 80 and 443 and set AQ_DOMAIN and AQ_TLS_MODE=auto in .env. Caddy obtains and renews the certificate. Use the following command for both domain modes.

```
docker compose -f compose.yaml -f compose.edge.yaml up -d --no-build --pull never
```

### Activation and renewal

Enter the key from account.apexquorum.com or give the account portal this server’s Installation ID and import the resulting license.json into the console. The Ed25519 signature verifies the licence issuer. Without activation you can use the demo. Paid licences allow seven more days of intake after expiry. Trials have no grace period. Live intake then pauses. Retention is a separate setting.

### Updating without losing history

Pause senders before updating. Back up PostgreSQL, .env, .local/distribution and certs off the server. Test a restore on a copy. Load and verify the new images. Keep the Compose project name, postgres-data volume and secrets. Never repeat init or run down -v. Check migrate, an existing case and a new event before resuming traffic.

If the existing database needs migrations, set AIS_APPLY_UPGRADE=yes only for the upgrade after checking your backup. Start the new kit with the Compose command for your mode. Remove the flag afterwards. On failure stop and read the migrate log.

## 7. Administrator guide to connecting a source

### Choose a profile

Create a working organisation. Open Systems, choose a profile and save the URL and key separately for each source. Enable the review queue for that system before testing. Older signals do not enter the queue automatically.

For Shopify and WooCommerce forward the original webhook body, topic and signature to the agent. A webhook is an HTTP message sent when something changes. Check context.id and context.updated_at for KeyCRM, data.id and data.updatedAt for SalesDrive, order_id and date_confirmed in Unix seconds for BaseLinker, and id, _model and write_date for Odoo. These are starting fields. Required details vary by action. A price drop also needs the previous price.

Find the action in CONNECTORS.md. Save agent.json and supply the agent with two distinct secrets, BRIDGE_SECRET and COLLECTOR_KEY. Forward HTTPS to 127.0.0.1:8787/events. For BAS adapt bas-export.mjs. For Subiekt GT / InsERT nexo and Comarch ERP Optima adapt subiekt.sql or optima.sql to your reporting views. Grant read access only. These are templates in bridge-agent. The console does not connect directly to the ERP database.

```
node bridge-agent/agent.mjs /etc/apexquorum/agent.json
```

### Example for custom JSON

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

## 8. An event arrived but no case opened

202 confirms intake. In the event log check organisation, system, UTC time, ID, action, result and mapping version. A container startup log is not a sale. Webhooks without routes or HTTP status cannot describe application request traffic.

In Diagnostics check the last Worker heartbeat, event and window queues and errors. Wait for the window to close. Check threshold, permissions, licence and queue activation time. For an isolated test at threshold 10, send 12 successful changes by one actor with distinct IDs within five minutes. Look for the change-rate signal. If only one event appears, check for reused IDs.
