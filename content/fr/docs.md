# Documentation

Connectez une première source, vérifiez une variation de prix et transmettez vos conclusions. Les commandes supposent une nouvelle installation d’ApexQuorum sous Linux.

## 1. De la commande à la vérification

Après un import nocturne, un article à 100 se vend à 10. Recherchez sa référence (SKU) dans le journal, comparez les heures du changement et de la vente, puis vérifiez la validation de la promotion. Si l’entrepôt fournit le coût unitaire, comparez-le au prix de vente. Un écart seul ne prouve pas une faute.

Collector reçoit les événements sur votre serveur. Worker les regroupe par période et les analyse en arrière-plan. Données et modèles restent sur place. L’activation en ligne transmet la clé et l’identifiant d’installation. Envoyer un rapport à Telegram en communique le contenu à l’extérieur.

ApexQuorum ne modifie pas la base source, ne bloque pas les expéditions et ne remplace ni l’ERP ni le SIEM qui centralise les journaux de sécurité. La connexion à Shopify ou WooCommerce ne récupère pas les ventes passées. Donnez un identifiant de compte distinct à chaque automatisation ou agent IA pour comparer les modifications aux imports prévus.

## 2. Installation, licence et mises à jour

Un environnement de test utilisait environ 286 Mo de RAM au repos. Ce chiffre ne définit pas le minimum du serveur. Pendant un import de pointe, vérifiez mémoire et processeur avec « docker stats ». Mesurez la croissance quotidienne de la base et le délai de traitement. Réservez de la place pour les images et sauvegardes.

Installez Node.js 24 et Docker Compose 2.24.4 ou ultérieur. Vérifiez la signature du ZIP avec la clé publique de publication de confiance. Décompressez et ouvrez le dossier ApexQuorum. En cas d’échec du contrôle images.json, arrêtez-vous. Exécutez chaque commande init une seule fois.

```
docker load -i images.tar
node scripts/distribution-manifest.mjs --verify images.json
node scripts/init-distribution.mjs
node scripts/init-tls.mjs
```

Vérifiez les droits des utilisateurs des conteneurs dans FIRST-RUN.uk.md. Pour un test local, lancez les commandes suivantes. Attendez le code de sortie 0 de migrate. Vérifiez le certificat de https://127.0.0.1:24332. Connectez-vous comme admin avec .local/distribution/activation/admin.password et changez immédiatement le mot de passe.

Sous Linux avec UID propriétaire 1000, Docker standard et le paquet acl, autorisez Worker à lire son fichier de connexion et à gérer ses modèles. Pour un autre UID ou Docker sans privilèges, vérifiez les correspondances avant tout. Limitez l’accès aux secrets.

```
id -u
setfacl -m u:65532:r .local/distribution/sm_feature_login
setfacl -m u:65532:rwx .local/distribution/models
```

```
docker compose up -d --no-build --pull never
docker compose ps -a
```

En réseau fermé, avant le démarrage, définissez dans .env AQ_ACTIVATION_URL= (vide), AQ_TLS_MODE=manual et AQ_DOMAIN conforme au certificat. Placez la chaîne et la clé dans certs/fullchain.pem et certs/privkey.pem. Utilisez les deux fichiers Compose selon HTTPS.md au lieu du lancement local.

Pour un domaine public, pointez le DNS vers le serveur, ouvrez TCP 80 et 443 et réglez AQ_DOMAIN et AQ_TLS_MODE=auto dans .env. Caddy obtient et renouvelle le certificat. Utilisez cette commande pour les deux modes avec domaine.

```
docker compose -f compose.yaml -f compose.edge.yaml up -d --no-build --pull never
```

Saisissez la clé de account.apexquorum.com ou indiquez dans le portail l’Installation ID du serveur et importez le fichier license.json dans la console. La signature Ed25519 vérifie l’émetteur. Sans activation, la démo reste accessible. Après expiration, la réception continue sept jours pour une licence payante, sans délai pour l’essai. Elle s’arrête ensuite. Vérifiez séparément la conservation.

Suspendez les envois. Sauvegardez PostgreSQL, .env, .local/distribution et certs hors serveur. Testez la restauration sur une copie. Chargez et vérifiez les nouvelles images. Conservez le nom du projet Compose, le volume postgres-data et les secrets. Ne relancez pas init et évitez down -v. Vérifiez migrate, un ancien dossier et un nouvel événement avant de reprendre.

Si la base nécessite des migrations, après vérification de la sauvegarde activez AIS_APPLY_UPGRADE=yes uniquement pour la mise à jour. Lancez le nouveau kit avec la commande Compose adaptée, puis retirez cette option. En cas d’échec consultez le journal migrate avant de poursuivre.

## 3. Connecter une source avec System Bridge

Créez une organisation de travail. Dans Systèmes, choisissez le profil et conservez séparément l’adresse et la clé de chaque source. Activez la file de vérification de ce système avant le test. Les anciens signaux ne sont pas repris automatiquement.

Pour Shopify et WooCommerce, transmettez à l’agent le corps original, le sujet et la signature du webhook, un message HTTP envoyé lors d’un événement. Vérifiez context.id et context.updated_at pour KeyCRM, data.id et data.updatedAt pour SalesDrive, order_id et date_confirmed en secondes Unix pour BaseLinker, id, _model et write_date pour Odoo. Les autres champs dépendent de l’action. Une baisse exige aussi le prix précédent.

Consultez CONNECTORS.md. Enregistrez agent.json et fournissez à l’agent BRIDGE_SECRET + COLLECTOR_KEY. Redirigez HTTPS vers 127.0.0.1:8787/events. Adaptez bas-export.mjs pour BAS et les requêtes subiekt.sql ou optima.sql aux vues de votre version de Subiekt GT / InsERT nexo ou Comarch ERP Optima. Accordez uniquement la lecture. Ces modèles de bridge-agent évitent un accès direct de la console à la base ERP.

```
node bridge-agent/agent.mjs /etc/apexquorum/agent.json
```

Pour votre JSON, choisissez Universal HTTP Webhook. Associez l’identifiant à event_id et l’heure UTC à occurred_at. Dans cet exemple, associez auteur à actor_id, action à action, résultat à result, objet et produit à sku, type à operation, prix et devise aux champs correspondants. Remplacez l’heure par l’heure actuelle. Utilisez un ID par événement et conservez-le pour les nouvelles tentatives.

```
{
  "event_id": "price-001", "occurred_at": "<UTC ISO 8601>",
  "actor_id": "operator-01", "action": "update", "result": "success",
  "operation": "price.update", "sku": "QA-12",
  "old_price": 100, "new_price": 10, "currency": "UAH"
}
```

Pour un envoi direct à Collector, utilisez l’URL de l’assistant. La signature HMAC-SHA256 détecte les modifications. Calculez-la avec la clé d’intégration complète sur les octets UTF-8 exacts du JSON. Encodez-la en 64 caractères hexadécimaux minuscules et envoyez ces mêmes octets. Omettez les coordonnées des clients.

```
POST /v1/webhooks/<integration_id>
Content-Type: application/json
Authorization: Bearer <integration_key>
X-Hub-Signature: sha256=<hex>
```

## 4. Règles, modèles et MAGI

Rules applique des seuils sans apprentissage. Pour un webhook générique, Worker peut compter les modifications réussies en cinq minutes. Un prix de 100 → 10 dans les preuves décrit l’opération. Il ne prouve pas le déclenchement de CCM-P01a.

Median/MAD compare une mesure à sa valeur habituelle et à sa dispersion. Isolation Forest repère les combinaisons inhabituelles. Dans les paramètres d’analyse, choisissez le système et contrôlez les périodes utilisables pour l’apprentissage, la validation et le test final. Lancez l’apprentissage avec un historique suffisant. Un lot vide ou trop peu de périodes peut empêcher le calcul. Une heure de collecte ne garantit rien.

MAGI compare la règle aux évaluations disponibles des deux modèles sur la même période. Aucun troisième modèle à entraîner. En mode Shadow, cette observation ne modifie pas la décision de l’opérateur. Si seule la règle signale une anomalie, vérifiez le calendrier des imports. Sans données comparables, gardez le dossier ouvert.

## 5. Contrôles métier CCM

CCM vérifie les opérations selon les règles de l’organisation. Vérifiez licence et seuils dans les paramètres. Les champs décrivent les preuves, pas un message webhook prêt à envoyer. Les lots exigent une source fiable, un ID et une heure par entrée, une fin de période et parfois une confirmation d’exhaustivité. Le nom du champ seul ne garantit rien.

### CCM-P01a

Variation forte du prix d’un article. Fournissez le changement vérifié, le SKU et les prix précédent positif et actuel dans la devise configurée. À 15 %, 100 → 85 atteint le seuil, 100 → 84 le dépasse.

### CCM-P02

La vente sous le coût est critique. Une marge trop faible déclenche un avertissement. Transmettez sku, after (prix de vente), cost et currency sur la même base fiscale, avec un coût valable à la vente.

### CCM-P03

Vérifie le nombre d’articles distincts et la baisse médiane lors d’une mise à jour groupée. Fournissez cinq minutes complètes pour un actor avec sku, before, after et currency. Les prix successifs doivent se suivre sans rupture.

### CCM-P04

Recherche un pic de commandes après une baisse. Pour un sku, fournissez dix minutes complètes de commandes, before, after, currency, dropAt (baisse dans les dernières 24 h), restored (prix rétabli ou non) et baseline (volume habituel).

### CCM-R01

Vérifie la part des remises ou retours manuels d’un actor. Transmettez un lot complet avec kind et manual pour chaque opération, même automatique, et baseline pour la comparaison. Une remise isolée ne mesure pas la fréquence.

### CCM-S01

Un initiator identique à l’approver vérifié indique une auto-approbation. Pour les factures fractionnées, fournissez 24 heures complètes par actor et counterparty avec amount, limit et currency. Identifiez les tranches autorisées par approvedTranche.

### CCM-A01

Compare la dernière quantité à la médiane des mouvements précédents. Fournissez au moins six entrées comparables avec warehouse, sku, kind, unit et quantity. Pour une sortie sur demande, ajoutez ticketCheck complet avec règle et résultat de recherche.

### CCM-A02

Recherche des sorties juste sous le seuil dont la somme dépasse un multiple fixé. Fournissez sept jours complets pour un actor vérifié et un warehouse avec amount, limit et currency identiques pour le plafond et la devise.

## 6. Vérification et rapport

Choisissez un événement dans SIGNAL. Vérifiez source, heure et article dans l’inspecteur. Prenez en charge un nouveau dossier dans la file. Lisez l’observation, puis comparez mesure et seuil dans le motif du signalement. Dans les preuves, comparez les prix avant et après. De 100 à 10, la baisse est de 90 %, sans prouver une perte de 90.

Notez le motif, par exemple la référence et les dates de la promotion. Choisissez activité légitime, suspecte ou preuves insuffisantes. Comparez les révisions avant de rouvrir un dossier après un envoi tardif. Avec les droits requis sous Business ou Enterprise, téléchargez le PDF pour impression ou le JSON pour traitement. Vérifiez le groupe Telegram avant l’envoi. Limitez l’accès au journal d’audit par rôle. La purge courante des événements ne le supprime pas.

## 7. HTTP 202, mais aucun dossier

202 confirme la réception. Vérifiez organisation, système, heure UTC, ID, action, résultat et version de correspondance dans le journal. Le démarrage d’un conteneur ne constitue pas une vente. Un webhook sans route ni statut HTTP ne décrit pas le trafic applicatif.

Dans Diagnostic, contrôlez le dernier signe d’activité de Worker, les files et les erreurs. Attendez la fin de la période. Vérifiez seuil, droits, licence et heure d’activation de la file. En test isolé avec un seuil de 10, envoyez 12 modifications réussies du même auteur avec des ID distincts en cinq minutes. Cherchez le signal de fréquence. Un seul événement peut indiquer un ID réutilisé.
