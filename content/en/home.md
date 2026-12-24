# Find pricing errors that eat into your margins

## See which orders went through at the wrong price and who approved the change.

ApexQuorum links store, ERP and warehouse records on your own server. Your team can trace a discrepancy from the original request to the actual transaction.

[Try free for 14 days](https://account.apexquorum.com)

## How it works

1. Connect your sources in System Bridge. Send a signed sample from each system and check that it arrived.

2. ApexQuorum checks each transaction against price history, approvals and stock records. It flags discrepancies so you can skip the manual spreadsheet checks.

3. Open the event in SIGNAL. Use Divergence Field to compare the records and see where they differ.

4. Record your decision in Reviews. The audit log keeps a record of the action.

## Four cases worth checking

### An unexpected discount

A price of €100 was approved. The store recorded €80. Find orders at the lower price and check whether a separate discount explains the €20 difference per item.

### The wrong device left the warehouse

The ticket and approval reference laptop A. The issue record lists B. Compare the asset IDs before contacting the recipient.

### A bulk update changed stock levels

A single import triggered an unusual number of adjustments. Check the affected items against the planned update.

### A service account changed prices

Trace the automated action to its initiating user if the source supplies that link. Check the scope against the approved request.

## Security on your server

Business events, evidence and model training stay in your environment. Docker Compose runs the services. Caddy obtains and renews public HTTPS certificates once domain validation succeeds.

Signed requests help verify incoming data. Routine cleanup excludes the audit log. For an immutable archive, export separately to write-protected storage and verify checksums.
