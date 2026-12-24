# Démarrage rapide

Prévoyez Node.js 24, Docker avec Compose 2.24.4 ou version ultérieure, des certificats TLS de confiance et de l’espace pour les images, les journaux de la base et les sauvegardes.

## 1. Créez votre compte

[Essayer gratuitement pendant 14 jours](https://account.apexquorum.com) Dans votre compte, choisissez « Essayer Business pendant 14 jours ». Téléchargez le kit et suivez les instructions pour vérifier la signature et les images.

Si le kit ne figure pas dans votre compte, demandez la version d’essai à support@apexquorum.com.

## 2. Préparez un serveur neuf

Importez les images. Exécutez ces commandes une seule fois dans le dossier du kit. Limitez l’accès à `.local/distribution`. Vérifiez les noms et la chaîne de confiance des certificats.

```sh
node scripts/init-distribution.mjs
node scripts/init-tls.mjs
```

## 3. Lancez les services

Pour un accès local, exécutez cette commande et ouvrez https://127.0.0.1:24332 avec un certificat de confiance.

```sh
docker compose up -d --no-build --pull never
docker compose ps -a
```

Pour un domaine public, dirigez le DNS vers le serveur. Autorisez les connexions TCP entrantes sur les ports 80 et 443 et les connexions sortantes vers ACME. Dans `.env`, indiquez votre nom d’hôte. Remplacez la commande locale par celle qui utilise les deux fichiers Compose.

```ini
AQ_DOMAIN=monitor.example.org
AQ_TLS_MODE=auto
```

```sh
docker compose -f compose.yaml -f compose.edge.yaml up -d --no-build --pull never
docker compose -f compose.yaml -f compose.edge.yaml ps -a
```

Vérifiez que `migrate` s’est terminé avec le code 0.

## 4. Activez la licence

`.local/distribution/activation/admin.password`

Connectez-vous en tant qu’admin avec le mot de passe de ce fichier. Modifiez-le et reconnectez-vous. Le propriétaire de l’installation saisit la clé ou sélectionne le fichier signé. En ligne, renseignez l’adresse HTTPS complète du service dans `AQ_ACTIVATION_URL`.

Seules les données d’exercice sont accessibles avant activation. Créez une organisation, choisissez les modules métier et vérifiez un événement signé par source dans System Bridge.

```ini
AQ_ACTIVATION_URL=https://account.apexquorum.com/v1/activate
```

## Relier vos outils avec System Bridge

Pour KeyCRM, SalesDrive, BaseLinker, Shopify, WooCommerce, Odoo, choisissez le profil, indiquez l’URL HTTPS de l’agent dans le webhook et configurez la signature ou le jeton d’accès. Modifiez une commande test et vérifiez son arrivée dans SIGNAL.

BAS dispose d’un modèle d’export HTTP. Pour Subiekt GT et Comarch Optima, votre administrateur adapte la requête SQL aux vues de reporting. L’agent utilise un accès en lecture seule. Pour les autres outils, associez les champs JSON dans `generic_webhook`.

Ouvrez CONNECTORS.md dans le kit. Créez une clé par source et conservez-la sur le serveur de l’agent. Vérifiez l’heure et le numéro de commande.
