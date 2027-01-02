# Documentation

Commencez par un exercice. La remise d’un ordinateur vous montre comment remonter d’un signal au document d’origine et justifier une décision. Pour installer le serveur, passez à la section 6.

## 1. Premier dossier dans la démo

Après avoir remplacé le mot de passe provisoire, choisissez « Демо · Навчальний стенд » dans le sélecteur d’organisation. Une installation neuve contient déjà des événements d’exercice. Vous pouvez les examiner avant d’activer une licence ou de connecter la boutique.

Gardez toutes les sources visibles et ouvrez le dossier de remise de l’ordinateur. La demande REQ-42 concerne NB-041. Dans Approval Demo, la validation APR-81 porte sur le même appareil. Dans Snipe-IT Demo, le bon de sortie OUT-19 mentionne NB-014. Un filtre limité à Approval Demo masquerait cette différence.

Essayez de distinguer les faits des points à éclaircir. Par exemple, « Les numéros d’inventaire diffèrent. Vérifier le bon de remise et l’autorisation de remplacement. » Les exercices appartiennent à une organisation distincte et restent hors des statistiques de la boutique. Changez d’organisation pour reprendre votre travail.

## 2. Vue d’ensemble et Divergence Field

Ouvrez Divergence Field dans la vue d’ensemble. La chronologie supérieure présente l’activité et les signaux sur la période. Plus une barre est haute, plus elle représente d’événements. Les actions sont placées à l’heure où elles ont eu lieu, les signaux à l’heure de détection. Le repère peut donc suivre le pic. Le clic affiche jusqu’à 45 minutes autour du dernier événement de la barre.

Un exercice de trente secondes. Supposons une mise à jour massive à 09 h 13. Survolez la barre pour vérifier l’heure, puis cliquez dessus. Ouvrez le choix d’intervalle précis, indiquez 09:13:00 et 09:14:00 à la même date en heure locale et appliquez la sélection. Le zoom ne change que la vue. Une règle de cinq minutes continue de couvrir les cinq minutes.

Chaque ligne du bas représente un système. Repérez la modification et cherchez une commande ultérieure du même article. Ouvrez l’entrée dans Activité en direct et le dossier associé, s’il existe, dans la file voisine. Élargissez la période si le signal manque. La proximité des heures ne suffit pas à établir un lien.

## 3. Du signal à la décision

Dans SIGNAL, sélectionnez un événement et vérifiez la source, l’heure et l’article dans l’inspecteur des preuves. Prenez en charge un nouveau dossier dans la file. Lisez l’observation puis comparez la mesure au seuil dans le motif du signalement, par exemple douze modifications en cinq minutes pour un seuil de dix.

Pour les prix, comparez les valeurs avant et après dans les preuves. Passer de 100 à 10 représente une baisse de 90 %. Pour chiffrer une perte, il faut aussi connaître le coût, la quantité et l’état de l’expédition. Si le motif était la fréquence des modifications, le pourcentage seul ne prouve pas le déclenchement de CCM-P01a.

Notez les vérifications effectuées, par exemple la référence et les dates de la promotion. Classez l’activité comme légitime ou suspecte, ou signalez des preuves insuffisantes. Si un événement arrive en retard, comparez les révisions avant de rouvrir le dossier.

Avec les droits requis sous Business ou Enterprise, téléchargez un PDF pour impression ou du JSON pour traitement. Avant d’envoyer un PDF sur Telegram, vérifiez les membres du groupe. Limitez l’accès au journal d’audit par rôle. La purge des événements anciens conserve ce journal.

## 4. Comprendre MAGI en mode Shadow

Une règle vérifie si une limite est dépassée. Les modèles indiquent si le comportement est habituel pour ce système. MAGI rapproche ces réponses sur la même période pour vous aider à choisir quoi vérifier en premier. Aucun troisième modèle à entraîner.

Rules compte les opérations selon les conditions définies. Median/MAD compare une mesure à sa valeur habituelle et à sa dispersion. Isolation Forest repère des combinaisons inhabituelles de mesures qui semblent ordinaires séparément. Lisez la conclusion de chaque méthode. Les scores suivent des échelles différentes et ne mesurent pas la probabilité de fraude.

Median/MAD compare une mesure à sa valeur habituelle et à sa dispersion. Isolation Forest repère les combinaisons inhabituelles. Dans les paramètres d’analyse, choisissez le système et contrôlez les périodes utilisables pour l’apprentissage, la validation et le test final. Lancez l’apprentissage avec un historique suffisant. Un lot vide ou trop peu de périodes peut empêcher le calcul. Une heure de collecte ne garantit rien.

La règle se déclenche, les deux modèles voient une activité habituelle. À deux heures chaque nuit, un compte de service modifie des centaines de prix. Le volume dépasse le seuil mais reste habituel pour la boutique. Comparez le compte, l’heure et les articles à la tâche planifiée. Même un import prévu peut contenir une formule erronée.

La règle et les deux modèles signalent un écart. En milieu de journée, le compte d’un responsable a modifié plusieurs catégories. Vérifiez d’abord les plus fortes baisses, puis les validations et les commandes suivantes. Cet accord justifie un examen prioritaire sans prouver un abus.

Si les modèles divergent, examinez les mesures séparément. Sans données comparables, gardez la question ouverte. En mode Shadow, MAGI ne ferme pas le dossier et ne modifie pas la décision de l’opérateur. Vous décidez au vu des pièces vérifiées.

## 5. Les contrôles CCM en pratique

Dans les paramètres de l’organisation, consultez les droits de licence, les contrôles actifs et les seuils. Une règle simple peut agir immédiatement. D’autres exigent une période complète. Les exemples décrivent les preuves nécessaires, pas le corps d’un webhook.

Pour un lot, utilisez une source de confiance et indiquez l’identifiant et l’heure de chaque entrée, la limite de la période et, si nécessaire, une confirmation que le lot est complet.

### CCM-P01a

Un import fait passer le prix de 100 à 84. Pour un seuil de 15 %, cette baisse le dépasse alors que 100 à 85 l’atteint seulement. Fournissez une modification vérifiée avec référence, ancien prix positif et nouveau prix dans la devise configurée.

### CCM-P02

Une promotion réduit la marge ou fait vendre sous le coût. La première situation peut produire un avertissement, la seconde une alerte critique. Transmettez la référence, le prix de vente et le coût valable à cette date avec la même devise et la même base fiscale.

### CCM-P03

Un import a réduit tout le catalogue. Sur cinq minutes, le contrôle compte les références distinctes et calcule la baisse médiane. Transmettez toutes les modifications du même auteur avec heure, article, devise et prix avant et après. Les prix successifs doivent se suivre.

### CCM-P04

Les commandes se multiplient après une baisse. Fournissez toutes les commandes de cet article sur dix minutes, le volume habituel, les deux prix, la devise, l’heure de la baisse au cours des dernières 24 heures et l’éventuel rétablissement du prix.

### CCM-R01

Un salarié traite souvent les remises ou retours manuellement. Transmettez toutes ses opérations du même type, y compris les opérations automatiques, indiquez les interventions manuelles et leur proportion habituelle. Une remise isolée ne mesure pas la fréquence.

### CCM-S01

Une personne valide sa propre demande ou fractionne des factures. Le premier contrôle exige les identités vérifiées du demandeur et du valideur. Pour le second, fournissez 24 heures complètes pour le même auteur et le même partenaire avec montants, devise et plafond. Identifiez les tranches autorisées.

### CCM-A01

Un entrepôt délivre beaucoup plus d’unités que d’habitude. La comparaison à la médiane exige au moins six mouvements comparables du même article et du même entrepôt avec une unité commune. Pour vérifier la demande, indiquez si elle est obligatoire, le résultat de la recherche et, si elle existe, la référence demandée.

### CCM-A02

Un employé passe plusieurs sorties juste sous le plafond. Le contrôle compare leur nombre et leur somme aux limites définies. Fournissez sept jours complets du même auteur vérifié dans le même entrepôt, les montants, la devise et le plafond commun.

## 6. Administration du serveur, licence et mises à jour

Collector reçoit les événements sur votre serveur. Worker les regroupe par période et les analyse en arrière-plan. Données et modèles restent sur place. L’activation en ligne transmet la clé et l’identifiant d’installation. Envoyer un rapport à Telegram en communique le contenu à l’extérieur.

ApexQuorum ne modifie pas la base source, ne bloque pas les expéditions et ne remplace ni l’ERP ni le SIEM qui centralise les journaux de sécurité. La connexion à Shopify ou WooCommerce ne récupère pas les ventes passées. Donnez un identifiant de compte distinct à chaque automatisation ou agent IA pour comparer les modifications aux imports prévus.

### Préparer le serveur

Un environnement de test utilisait environ 286 Mo de RAM au repos. Ce chiffre ne définit pas le minimum du serveur. Pendant un import de pointe, vérifiez mémoire et processeur avec « docker stats ». Mesurez la croissance quotidienne de la base et le délai de traitement. Réservez de la place pour les images et sauvegardes.

Installez Node.js 24 et Docker Compose 2.24.4 ou ultérieur. Vérifiez la signature du ZIP avec la clé publique de publication de confiance. Décompressez et ouvrez le dossier ApexQuorum. En cas d’échec du contrôle images.json, arrêtez-vous. Exécutez chaque commande init une seule fois.

```
docker load -i images.tar
node scripts/distribution-manifest.mjs --verify images.json
node scripts/init-distribution.mjs
node scripts/init-tls.mjs
```

### Test local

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

### Domaine et réseau fermé

En réseau fermé, avant le démarrage, définissez dans .env AQ_ACTIVATION_URL= (vide), AQ_TLS_MODE=manual et AQ_DOMAIN conforme au certificat. Placez la chaîne et la clé dans certs/fullchain.pem et certs/privkey.pem. Utilisez les deux fichiers Compose selon HTTPS.md au lieu du lancement local.

Pour un domaine public, pointez le DNS vers le serveur, ouvrez TCP 80 et 443 et réglez AQ_DOMAIN et AQ_TLS_MODE=auto dans .env. Caddy obtient et renouvelle le certificat. Utilisez cette commande pour les deux modes avec domaine.

```
docker compose -f compose.yaml -f compose.edge.yaml up -d --no-build --pull never
```

### Activation et renouvellement

Saisissez la clé de account.apexquorum.com ou indiquez dans le portail l’Installation ID du serveur et importez le fichier license.json dans la console. La signature Ed25519 vérifie l’émetteur. Sans activation, la démo reste accessible. Après expiration, la réception continue sept jours pour une licence payante, sans délai pour l’essai. Elle s’arrête ensuite. Vérifiez séparément la conservation.

### Mise à jour avec conservation des données

Suspendez les envois. Sauvegardez PostgreSQL, .env, .local/distribution et certs hors serveur. Testez la restauration sur une copie. Chargez et vérifiez les nouvelles images. Conservez le nom du projet Compose, le volume postgres-data et les secrets. Ne relancez pas init et évitez down -v. Vérifiez migrate, un ancien dossier et un nouvel événement avant de reprendre.

Si la base nécessite des migrations, après vérification de la sauvegarde activez AIS_APPLY_UPGRADE=yes uniquement pour la mise à jour. Lancez le nouveau kit avec la commande Compose adaptée, puis retirez cette option. En cas d’échec consultez le journal migrate avant de poursuivre.

## 7. Administration des sources

### Choix du profil

Créez une organisation de travail. Dans Systèmes, choisissez le profil et conservez séparément l’adresse et la clé de chaque source. Activez la file de vérification de ce système avant le test. Les anciens signaux ne sont pas repris automatiquement.

Pour Shopify et WooCommerce, transmettez à l’agent le corps original, le sujet et la signature du webhook, un message HTTP envoyé lors d’un événement. Vérifiez context.id et context.updated_at pour KeyCRM, data.id et data.updatedAt pour SalesDrive, order_id et date_confirmed en secondes Unix pour BaseLinker, id, _model et write_date pour Odoo. Les autres champs dépendent de l’action. Une baisse exige aussi le prix précédent.

Consultez CONNECTORS.md. Enregistrez agent.json et fournissez à l’agent BRIDGE_SECRET + COLLECTOR_KEY. Redirigez HTTPS vers 127.0.0.1:8787/events. Adaptez bas-export.mjs pour BAS et les requêtes subiekt.sql ou optima.sql aux vues de votre version de Subiekt GT / InsERT nexo ou Comarch ERP Optima. Accordez uniquement la lecture. Ces modèles de bridge-agent évitent un accès direct de la console à la base ERP.

```
node bridge-agent/agent.mjs /etc/apexquorum/agent.json
```

### Exemple de JSON personnalisé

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

## 8. Un événement reçu sans ouverture de dossier

202 confirme la réception. Vérifiez organisation, système, heure UTC, ID, action, résultat et version de correspondance dans le journal. Le démarrage d’un conteneur ne constitue pas une vente. Un webhook sans route ni statut HTTP ne décrit pas le trafic applicatif.

Dans Diagnostic, contrôlez le dernier signe d’activité de Worker, les files et les erreurs. Attendez la fin de la période. Vérifiez seuil, droits, licence et heure d’activation de la file. En test isolé avec un seuil de 10, envoyez 12 modifications réussies du même auteur avec des ID distincts en cinq minutes. Cherchez le signal de fréquence. Un seul événement peut indiquer un ID réutilisé.
