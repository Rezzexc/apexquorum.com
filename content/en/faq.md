# Frequently asked questions

## Where does my data go?

Business records and models stay on your server. Online activation sends the licence key and Installation ID to the issuer.

## How much capacity do I need?

Measure CPU, memory, disk growth and queue delays under typical and peak loads during the trial. Allow for retention and backups. There is no published universal hardware minimum.

## What does this add to logs or a SIEM?

A log can show a price edit. ApexQuorum compares the approved price with the one used on orders. You can investigate alongside your SIEM.

## Can I run without internet access?

Yes. Transfer the kit and signed license.json into the network. Ed25519 verification runs locally. Use an internal certificate with AQ_TLS_MODE=manual.

## How do I connect a custom application?

Use the HTTP webhook with an integration key. For retries, keep the same event_id and payload. Check whether the source provides prices, item IDs and approval references.

## How long does setup take? Do I need to write code?

Allow about 15 minutes for the first event if the agent is running and your fields and authentication match a preset. You won’t need to write a parser. Local ERP systems need export or reporting access. Permissions and field mapping can take longer. Webhooks deliver new events without importing past orders.

## Does Shopify connect automatically?

The Shopify and WooCommerce profiles accept webhook events. Configure the source or an integration to send them. The profile alone does not fetch order history.

## Why is there no ML result yet?

An accepted event confirms delivery. Models also need enough history and usable fields. Missing evidence can leave a check inconclusive. With sufficient history, available methods include Median/MAD, Isolation Forest, MAGI.

## Is the audit log immutable?

Routine cleanup skips it. Arrange a separate immutable export with checksums and test restoration. Archiving is manual.

## How do I update?

Back up the database, secrets, TLS keys and models. Follow the release guide, preserve volumes and skip first-time initialisation. Verify migration and event intake.

## Can I get a refund?

[Try Business for 14 days](https://account.apexquorum.com) before paying. For a purchase through Paddle, see the [refund policy](refund.md) and submit your request at [Paddle](https://paddle.net).
