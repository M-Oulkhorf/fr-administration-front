# Partie utilisateurs, profil et recherche

## 1. Composants

| Composant | Route | Rôle |
|---|---|---|
| `UsersList` | `/users` | Liste les utilisateurs, ouvre une fiche, supprime un utilisateur |
| `UserCreate` | `/users/new` | Crée un utilisateur puis ouvre sa fiche |
| `UserDetail` | `/users/:id` | Affiche un utilisateur et les associations dont il est membre, avec son rôle |
| `Profile` | `/profile` | Modifie le nom, le prénom et le mot de passe de l'utilisateur connecté |
| `Search` | `/search` | Ouvre la fiche d'un utilisateur ou d'une association à partir de son identifiant |

Toutes ces routes sont protégées par `authGuard` et affichées dans le composant `Layout`.

## 2. Schéma des composants et des appels à l'API

![Composants et appels à l'API](schema-utilisateurs.svg)

## 3. Choix de conception

- **Accès à l'API** : tous les appels passent par `ApiHelperService`. Le jeton est ajouté par un intercepteur HTTP.
- **État des pages** : les données affichées sont stockées dans des `signal`.
- **Formulaires** : formulaires réactifs avec validation. Les champs sont obligatoires à la création et l'âge minimum est de 18 ans.
- **Suppression** : une confirmation est demandée, puis la liste est rechargée depuis le serveur.
- **Profil** : l'utilisateur connecté est retrouvé grâce à l'identifiant (`username`) mémorisé à la connexion. Le mot de passe n'est envoyé que s'il est saisi.
- **Jeton refusé** : sur une réponse 401, la session est effacée avant le retour à la page de connexion. Sans cela, l'application bouclait entre `/login` et `/users` après l'expiration du jeton (une heure).

## 4. Associations d'un utilisateur

L'API ne fournit pas directement les associations d'un utilisateur. `/users/:id/roles` ne donne que les associations où il a un rôle. La fiche parcourt donc `/associations`, puis `/associations/:id/members` pour chacune. Le rôle affiché vient de `/users/:id/roles`, avec « membre » par défaut.

## 5. Tests

Les tests utilisent Vitest et remplacent `ApiHelperService` par un faux service : le backend n'est pas nécessaire.

| Fichier | Tests | Ce qui est vérifié |
|---|---|---|
| `users-list.spec.ts` | 3 | Une ligne par utilisateur ; suppression après confirmation ; rien en cas d'annulation |
| `user-create.spec.ts` | 4 | Formulaire vide invalide ; âge inférieur à 18 refusé ; envoi et redirection ; message d'erreur |
| `user-detail.spec.ts` | 2 | Affichage des associations et du rôle ; utilisateur introuvable |
| `profile.spec.ts` | 2 | Préremplissage du profil ; mot de passe envoyé seulement s'il est saisi |
| `search.spec.ts` | 3 | Redirection si l'identifiant existe ; erreur sur 404 ; erreur sur réponse vide |

## 6. Limites connues

**Côté front**

- La fiche utilisateur fait une requête par association, l'une après l'autre : elle ralentit quand leur nombre augmente.
- La liste, la suppression, le profil et le chargement des associations d'une fiche n'affichent pas de message si la requête échoue.
- La recherche interroge l'API pour vérifier l'identifiant, puis la page ouverte le recharge.

**Côté backend**

- `/users` et `/associations/:id/members` renvoient aussi les mots de passe chiffrés.
- L'âge minimum n'est contrôlé que par le formulaire : l'API ne le vérifie pas.
- Tout utilisateur connecté peut modifier ou supprimer n'importe quel utilisateur.
