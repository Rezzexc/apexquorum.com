# Questions fréquentes

## Quelles données sont transmises ?

Les opérations et les modèles restent chez vous. L’activation en ligne transmet la clé et l’Installation ID.

## Comment dimensionner le serveur ?

Pendant l’essai, mesurez la charge du processeur, la mémoire, la croissance du stockage et les délais en file d’attente, y compris aux heures de pointe. Prévoyez les sauvegardes. Aucun minimum matériel universel n’est publié.

## Que gagne-t-on en complément des journaux et du SIEM ?

Un journal indique qu’un prix a changé. ApexQuorum permet de comparer le tarif autorisé aux prix des commandes. Vous pouvez poursuivre vos investigations dans votre SIEM.

## Peut-on travailler sans Internet ?

Oui. Transférez le kit et le fichier license.json signé. La signature Ed25519 est vérifiée localement. Utilisez un certificat interne avec AQ_TLS_MODE=manual.

## Comment connecter une application interne ?

Envoyez les événements par webhook HTTP avec une clé d’intégration. Conservez event_id et le contenu lors d’un nouvel envoi. Vérifiez les prix, les références et les identifiants de validation.

## Combien de temps faut-il prévoir ? Dois-je écrire du code ?

Comptez environ 15 minutes pour le premier événement si l’agent est en service et que les champs et l’authentification correspondent au profil. Pas besoin de programmer un analyseur. Pour un ERP local, les droits d’export et la correspondance des champs peuvent demander plus de temps. Les webhooks transmettent les nouveaux événements sans importer l’historique.

## Shopify envoie-t-il automatiquement l’historique ?

Les profils Shopify et WooCommerce reçoivent des webhooks. Configurez l’envoi depuis la source ou une intégration. Le profil seul ne récupère pas l’historique.

## Pourquoi le modèle ne donne-t-il aucun résultat ?

La réception confirme la livraison. Le modèle demande aussi des champs exploitables et un historique suffisant. Faute de justificatifs, le contrôle peut rester sans conclusion. Avec un historique suffisant, les méthodes disponibles comprennent Median/MAD, Isolation Forest, MAGI.

## Le journal d’audit est-il immuable ?

Le nettoyage courant le préserve. Un archivage immuable exige un export séparé avec sommes de contrôle et test de restauration. L’archivage est manuel.

## Comment installer une mise à jour ?

Sauvegardez la base, les secrets, les clés TLS et les modèles. Suivez le guide de version, conservez les volumes et évitez toute réinitialisation. Vérifiez la migration et la réception.

## Comment obtenir un remboursement ?

[Essayez Business pendant 14 jours](https://account.apexquorum.com) avant l’achat. Consultez les [conditions](refund.md) et adressez votre demande à [Paddle](https://paddle.net) pour les achats concernés.
