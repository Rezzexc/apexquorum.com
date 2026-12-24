# Repérez les erreurs de prix qui réduisent vos marges

## Retrouvez les commandes facturées au mauvais prix et vérifiez qui a validé la modification.

ApexQuorum rapproche les données de la boutique, de l’ERP et de l’entrepôt sur votre serveur. Suivez chaque opération de la demande initiale à son exécution.

[Essayer gratuitement pendant 14 jours](https://account.apexquorum.com)

## Comment ça marche

1. Connectez vos sources dans System Bridge. Envoyez un exemple signé depuis chaque système et vérifiez sa réception.

2. ApexQuorum compare chaque opération à l’historique des prix, aux validations et aux stocks. Les écarts ressortent sans avoir à comparer les tableaux à la main.

3. Ouvrez l’événement dans SIGNAL. Comparez les enregistrements dans Divergence Field pour localiser l’écart.

4. Consignez votre décision dans Reviews. Le journal d’audit conserve une trace de cette action.

## Quatre situations à examiner

### Une remise inexpliquée

Le tarif validé est de 100 €. La boutique a facturé 80 €. Retrouvez les commandes concernées et vérifiez si une promotion explique les 20 € d’écart par article.

### Un autre ordinateur a été remis

La demande et la validation désignent le portable A. Le registre de sortie indique B. Comparez les numéros d’inventaire avant de contacter le destinataire.

### Une série de corrections de stock

Un import entraîne un nombre inhabituel de modifications. Comparez les références touchées au périmètre prévu.

### Un compte de service modifie les prix

Si la source identifie la personne à l’origine du traitement, vérifiez qui l’a lancé et quels articles étaient concernés par l’autorisation.

## Sécurité sur votre serveur

Les opérations, les justificatifs et l’entraînement des modèles restent dans votre environnement. Docker Compose lance les services. Après validation du domaine, Caddy obtient et renouvelle automatiquement le certificat HTTPS public.

La signature des requêtes aide à détecter les altérations. Le nettoyage courant exclut le journal d’audit. Pour un archivage immuable, exportez les données séparément vers un stockage protégé en écriture et vérifiez les sommes de contrôle.
