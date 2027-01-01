# Business activity monitoring

## ApexQuorum compares data across your company’s systems to spot discrepancies in business transactions.

An item sold for €120, then for €12 two minutes later. Check who changed the price between orders and whether the discount was approved.

[Try free for 14 days](https://account.apexquorum.com)

## How it works

1. Connect your sources in System Bridge. Send a signed sample from each system and check that it arrived.

2. ApexQuorum checks each transaction against price history, approvals and stock records. It flags discrepancies so you can skip the manual spreadsheet checks.

3. Open the event in SIGNAL. Use Divergence Field to compare the records and see where they differ.

4. Record your decision in Reviews. The audit log keeps a record of the action.

## Connect your systems with System Bridge

For KeyCRM, SalesDrive, BaseLinker, Shopify, WooCommerce, Odoo, select a profile, enter the agent’s HTTPS URL in the webhook settings and configure the signature or access token. Update a test order and check it in SIGNAL.

Use the HTTP export template for BAS. For Subiekt GT and Comarch Optima, have an administrator match the SQL template to your reporting views. The agent only reads data. For other systems, map JSON fields in `generic_webhook`.

## Five cases worth checking

### An unexpected discount

A price of €100 was approved. The store recorded €80. Find orders at the lower price and check whether a separate discount explains the €20 difference per item.

### The wrong device left the warehouse

The ticket and approval reference laptop A. The issue record lists B. Compare the asset IDs before contacting the recipient.

### A bulk update changed stock levels

A single import triggered an unusual number of adjustments. Check the affected items against the planned update.

### A service account changed prices

Trace the automated action to its initiating user if the source supplies that link. Check the scope against the approved request.

### An overnight price import went wrong

A markup formula cut the price of a popular item from €100 to €60. It cost €75. Eight orders came in within ten minutes, compared with the usual two. Check the price change and order times in SIGNAL before releasing the shipment.

## Security on your server

Business events, evidence and model training stay in your environment. Docker Compose runs the services. Caddy obtains and renews public HTTPS certificates once domain validation succeeds.

Signed requests help verify incoming data. Routine cleanup excludes the audit log. For an immutable archive, export separately to write-protected storage and verify checksums.
