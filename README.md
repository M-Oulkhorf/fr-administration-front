## 1. Introduction

`fr-administration-front` est le **site web** qui permet à un utilisateur connecté de :

- se connecter avec son identifiant et son mot de passe ;
- voir, créer, modifier et supprimer des **utilisateurs** et des **associations** ;
- gérer les **membres** d'une association, leurs **rôles** (président, trésorier…) et ses **procès-verbaux** ;
- modifier son propre profil (nom, prénom, mot de passe) ;
- retrouver rapidement un utilisateur ou une association grâce à son identifiant.

### Technologies

- **Angular** (version 22) : le framework utilisé pour tout le site.
- **Angular Material** : les composants prêts à l'emploi (champs de formulaire, tableaux, icônes).
- **TypeScript** et **SCSS** pour le code et les styles.
- **Vitest** pour les tests.

### Contributeurs

| Nom | GitHub |
|---|---|
| Mohamed Oulkhorf | [@M-Oulkhorf](https://github.com/M-Oulkhorf) |
| Ndiaga GUEYE | [@ngueye123](https://github.com/ngueye123)  |

---

## 2. Démarrer le projet

### Ce qu'il faut avoir installé

- **Node.js** (avec `npm`), dans une version acceptée par Angular 22.
- **Git**.
- Le **backend** `fr-administration` (le projet NestJS du TP).

### Étape 1 — Démarrer le backend

Le front ne marche pas sans lui. Dans le dossier du backend :

```bash
npm install
npm run build
node dist/main.js
```

Le backend écoute alors sur **http://localhost:3000** (sa documentation est sur http://localhost:3000/api). Laisse ce terminal ouvert.

> **Important :** le backend doit autoriser le front à l'appeler. Dans son fichier `src/main.ts`, cette ligne doit être présente juste après `NestFactory.create(...)`, sinon le navigateur bloque les requêtes (erreur « CORS ») :
>
> ```ts
> app.enableCors({ origin: 'http://localhost:4200' });
> ```
>
> Après l'avoir ajoutée, refais `npm run build` puis relance `node dist/main.js`.

### Étape 2 — Récupérer et lancer le front

Dans un **autre** terminal :

```bash
git clone git@github.com:M-Oulkhorf/fr-administration-front.git
cd fr-administration-front
npm install
npm start
```

(Sans clé SSH, utilise l'adresse HTTPS : `https://github.com/M-Oulkhorf/fr-administration-front.git`.)

Ouvre ensuite **http://localhost:4200** dans ton navigateur. Le site se recharge tout seul quand tu modifies un fichier.

### Étape 3 — Se connecter

Sur la page de connexion :

- **Identifiant** : le numéro (`id`) d'un utilisateur existant dans la base du backend ;
- **Mot de passe** : le mot de passe de cet utilisateur.

Seuls les utilisateurs qui ont un mot de passe peuvent se connecter. Si tu n'en as pas, demande à ton binôme ou regarde la base du backend (`mydatabase.db`).

### Changer l'adresse du backend

L'adresse est écrite dans deux fichiers (un pour le développement, un pour la production) :

- `src/environments/environment.development.ts`
- `src/environments/environment.ts`

Modifie la valeur `base_url` dans les deux si ton backend n'est pas sur `http://localhost:3000`.

### Autres commandes utiles

| Commande | Ce qu'elle fait |
|---|---|
| `npm start` | Lance le site en mode développement (http://localhost:4200) |
| `npm test` | Lance les tests |
| `npm run build` | Prépare le site pour la mise en ligne (dossier `dist/`) |

### En cas de problème

| Symptôme | Cause probable | Solution |
|---|---|---|
| Erreur « CORS » dans la console du navigateur | Le backend n'autorise pas le front | Ajouter `app.enableCors(...)` (voir l'étape 1) |
| « Identifiant ou mot de passe incorrect » | Mauvais compte | Utiliser un utilisateur qui a un mot de passe |
| Le site te renvoie sur la page de connexion | Ta session a expiré (le jeton dure 1 heure) | Te reconnecter |
| Les icônes s'affichent comme des mots (`group`, `logout`…) | Les polices Google ne sont pas chargées (pas d'internet) | Se connecter à internet |
| `ng build` échoue sur le téléchargement d'une police | Pas d'internet pendant le build | Voir plus haut : se connecter, ou `ng build --configuration development` |

---

## 3. Structure des fichiers et dossiers

```
fr-administration-front/
├── public/
├── docs/
├── src/
│   ├── index.html
│   ├── main.ts
│   ├── styles.scss
│   ├── environments/
│   └── app/
│       ├── app.ts, app.html, app.scss, app.config.ts, app.routes.ts
│       ├── guards/
│       ├── interceptors/
│       ├── models/
│       ├── services/
│       ├── layout/        nav/        login/        home/
│       ├── users-list/    user-create/    user-detail/    profile/    search/
│       ├── associations-list/    association-create/    association-detail/    association-edit/
│       └── shared/collapse/
├── angular.json, package.json, package-lock.json
├── tsconfig.json, tsconfig.app.json, tsconfig.spec.json
└── .editorconfig, .prettierrc, .gitignore, .gitattributes, .vscode/
```

### À la racine

| Fichier ou dossier | À quoi ça sert |
|---|---|
| `public/` | Fichiers copiés tels quels sur le site : l'icône de l'onglet (`favicon`) et l'image de fond de la page de connexion (`images/background.png`) |
| `docs/` | Les parties du rapport (par exemple `partie-utilisateurs.md`) et leurs schémas |
| `angular.json` | Réglages d'Angular : comment compiler, quels fichiers de styles et d'images utiliser |
| `package.json` | La liste des bibliothèques du projet et des commandes (`npm start`, `npm test`…) |
| `package-lock.json` | Les versions exactes installées, pour que tout le monde ait la même chose |
| `tsconfig*.json` | Réglages de TypeScript (pour l'application et pour les tests) |
| `.editorconfig`, `.prettierrc` | Règles de mise en forme du code (indentation, guillemets…) |
| `.gitignore`, `.gitattributes` | Fichiers que Git ignore (par exemple `node_modules`) et gestion des fins de ligne |
| `.vscode/` | Réglages et tâches pour VS Code |

### Dans `src/`

| Fichier | À quoi ça sert |
|---|---|
| `index.html` | La page web unique de l'application, où Angular s'affiche ; elle charge aussi les polices (Roboto et icônes) |
| `main.ts` | Le point de départ : il démarre l'application |
| `styles.scss` | Le style commun à tout le site : couleurs, boutons, tableaux, panneaux, formulaires |
| `environments/` | L'adresse du backend (`base_url`) pour le développement et pour la production |

### Dans `src/app/` — le cœur de l'application

**Les fichiers de base**

| Fichier | À quoi ça sert |
|---|---|
| `app.ts`, `app.html`, `app.scss` | Le composant principal : il ne contient que la zone où les pages s'affichent |
| `app.config.ts` | La configuration : routes, requêtes HTTP, intercepteur du jeton, réglages des champs Material |
| `app.routes.ts` | La liste des adresses du site (`/login`, `/users`, `/associations/:id`…) et la page affichée pour chacune. Les pages protégées sont toutes dans le `Layout` |
| `app.spec.ts` | Le test du composant principal |

**Les dossiers « techniques »**

| Dossier | Contenu et utilité |
|---|---|
| `guards/auth-guard.ts` | Le « portier » : si tu n'es pas connecté, il te renvoie sur `/login` |
| `interceptors/token.interceptor.ts` | Ajoute automatiquement le jeton de connexion à chaque requête vers le backend. Si le backend répond « 401 » (jeton refusé), il te déconnecte |
| `models/models.ts` | La description des données : utilisateur, association, rôle, procès-verbal |
| `services/api-helper.service.ts` | Le seul endroit qui parle au backend (`get`, `post`, `put`, `delete`). Toutes les pages l'utilisent |
| `services/token-storage.service.ts` | Garde le jeton et l'identifiant de l'utilisateur connecté dans le navigateur (`localStorage`) et sait dire s'il est connecté |

**Les pages et composants**

Chaque dossier contient 4 fichiers : le code (`.ts`), le contenu de la page (`.html`), son style (`.scss`) et son test (`.spec.ts`).

| Dossier | Adresse | À quoi ça sert |
|---|---|---|
| `login/` | `/login` | Page de connexion |
| `layout/` | (toutes les pages connectées) | Le cadre commun : menu à gauche, barre du haut, et la page affichée au milieu |
| `nav/` | (dans le layout) | Le menu latéral : liens vers les pages et bouton de déconnexion ; il peut se replier |
| `home/` | `/home` | Le tableau de bord : nombre d'utilisateurs, d'associations et de procès-verbaux, et les associations récentes |
| `users-list/` | `/users` | La liste des utilisateurs, avec accès à la fiche et suppression |
| `user-create/` | `/users/new` | Le formulaire pour créer un utilisateur |
| `user-detail/` | `/users/:id` | La fiche d'un utilisateur et les associations dont il est membre |
| `profile/` | `/profile` | Modifier son nom, son prénom et son mot de passe |
| `search/` | `/search` | Retrouver un utilisateur ou une association avec son identifiant |
| `associations-list/` | `/associations` | La liste des associations, avec fiche, modification et suppression |
| `association-create/` | `/associations/new` | Créer une association en 3 étapes |
| `association-detail/` | `/associations/:id` | La fiche d'une association : infos, membres, procès-verbaux |
| `association-edit/` | `/associations/:id/edit` | Modifier le nom, les membres et les rôles |
| `shared/collapse/` | (composant réutilisable) | Une section avec un titre bleu qui se plie et se déplie, utilisée dans les fiches |

---

## 4. Logique métier du projet

### La connexion

1. Tu envoies ton identifiant et ton mot de passe au backend.
2. Il te répond avec un **jeton** (un « laissez-passer » valable 1 heure).
3. Le site garde ce jeton dans le navigateur et le joint automatiquement à chaque demande suivante.
4. Si tu n'es pas connecté, le portier (`authGuard`) te renvoie sur `/login`. Si le backend refuse le jeton (expiré par exemple), tu es déconnecté et renvoyé sur `/login`.
5. Le bouton **Logout** efface le jeton.

### Les utilisateurs

- **Création** : nom, prénom, âge et mot de passe sont obligatoires, et l'âge doit être **d'au moins 18 ans**. Après la création, la fiche du nouvel utilisateur s'ouvre.
- **Fiche** : affiche les informations de la personne et les associations dont elle est membre, avec son rôle (« membre » si elle n'en a pas). Le backend ne donne pas directement cette liste : le site parcourt les associations et regarde leurs membres.
- **Suppression** : une seule confirmation est demandée, puis la liste est rechargée.
- **Profil** : tu modifies ton nom et ton prénom. Le **mot de passe n'est changé que si tu en écris un nouveau**.
- **Recherche** : tu choisis « Utilisateur » ou « Association », tu entres un identifiant, et la fiche s'ouvre. Si l'identifiant n'existe pas, un message le dit.

### Les associations

**Création en 3 étapes**

1. **Association** : tu donnes un nom et tu choisis les membres. L'association est créée tout de suite.
2. **Rôles** : tu donnes un rôle aux membres que tu veux (laisser vide = pas de rôle).
3. **Procès-verbal** (facultatif) : tu écris un premier compte rendu ; les votants sont les membres. Tu peux aussi passer cette étape.

Les étapes sont dans cet ordre car un rôle ou un procès-verbal ne peut exister que si l'association existe déjà.

**Modification**

- Le nom et la liste des membres s'enregistrent ensemble.
- Si tu **retires un membre**, son rôle dans cette association est supprimé aussi.
- Pour chaque membre, le rôle suit la règle suivante : s'il en avait un et que tu en écris un autre, il est **modifié** ; s'il en avait un et que tu vides le champ, il est **supprimé** ; s'il n'en avait pas et que tu en écris un, il est **créé**.

**Fiche** : le nom, les membres avec leur rôle, et les procès-verbaux du plus récent au plus ancien. La **suppression** demande une confirmation.

### Le tableau de bord

La page d'accueil affiche trois chiffres (utilisateurs, associations, procès-verbaux) et les 5 associations les plus récentes (celles qui ont l'identifiant le plus grand).

### Limites connues

- Le portier de connexion améliore le confort, mais **ce n'est pas lui qui protège les données** : c'est le jeton vérifié par le backend.
- Le jeton est gardé dans le navigateur (`localStorage`) : il pourrait être lu par un script malveillant.
- Créer ou modifier une association demande **plusieurs appels successifs** au backend. Si l'un échoue au milieu, l'association peut rester à moitié configurée.
- La liste des utilisateurs renvoyée par le backend contient aussi les mots de passe **chiffrés** : le front ne les affiche jamais, mais c'est à corriger côté backend.
- Les dates des procès-verbaux sont saisies en texte (par exemple `12/12/2026`) sans contrôle de format.
