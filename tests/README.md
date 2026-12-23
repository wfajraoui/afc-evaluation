# Vérifier AFC Pulse

Depuis la racine du dépôt, avec Node.js 22 et pnpm 10.20.0 sur macOS ou Linux :

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium webkit
pnpm test
```

Sous Linux, les bibliothèques système des navigateurs peuvent être nécessaires.
La première exécution télécharge le binaire MongoDB via mongodb-memory-server-core.
Libérer le port local 43825. Aucun VPS, serveur Docker ou compte réel n’est nécessaire.

## Périmètre

- `pnpm test` compile les types partagés, le serveur et l’interface, puis exécute les tests API et navigateur. Le code de sortie doit être zéro.
- `pnpm test:api` utilise le serveur compilé et une base éphémère. Le script couvre le compte initial, le refus des inscriptions libres, les invitations expirées, remplacées, révoquées ou utilisées simultanément, les droits et la protection du propriétaire.
- `pnpm test:ui` utilise les derniers fichiers compilés. Les tests démarrent un serveur NestJS sur l’interface locale, une nouvelle base et un dossier temporaire pour les photos. Le serveur refuse de réutiliser un processus déjà lancé.
- Les projets Chromium couvrent le bureau (1366 × 840), le téléphone (360 × 800) et la tablette (768 × 1024). WebKit simule un écran tactile de 390 × 844. Un test complémentaire vérifie une largeur de 320 pixels. Conserver un seul worker pour les scénarios partageant une base.
- Les scénarios vérifient la connexion, la navigation, la délégation des droits, les invitations, les listes de référence, les candidats, les photos, les évaluations, les erreurs réseau simulées, la lecture seule et le guide. Les tests réseau interceptent uniquement des appels locaux.

## Reproduire un échec

Après une modification du code, relancer la compilation avant un test ciblé.

```sh
VITE_API_URL=/api/v1 pnpm build
pnpm exec playwright test tests/candidates.spec.ts --project=phone
pnpm exec playwright test tests/access.spec.ts --project=webkit --headed
```

Les traces et captures des échecs restent dans `tests/.artifacts/` jusqu’à la prochaine exécution.
Ouvrir une trace avec `pnpm exec playwright show-trace chemin/vers/trace.zip`.
Les traces peuvent contenir des identifiants de test. Ne pas les publier.
Pour ajouter un scénario, utiliser les fonctions de `helpers.ts`, des adresses fictives en example.org et des valeurs uniques par projet. Ne jamais viser une base ou une URL distante.

## Avant la production

Contrôler séparément le déploiement Coolify, les certificats, les volumes, la restauration d’une sauvegarde et l’affichage sur un téléphone réel. Vérifier la connexion et les rôles sur la préproduction sans modifier de compte réel. La suite locale ne reproduit ni le proxy ni les performances du VPS.
