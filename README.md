# Fotol-Jaay

Fotol-Jaay est une application web moderne conçue pour permettre aux vendeurs au Sénégal de publier des annonces de produits exclusivement via des photos. Axée sur la simplicité et l'efficacité, la plateforme permet aux vendeurs de présenter leurs produits de manière visuelle, facilitant des transactions rapides et engageantes sur les marchés locaux.

## Description

Dans un contexte où les descriptions textuelles peuvent être limitées, Fotol-Jaay se concentre sur les images pour créer des annonces attrayantes. Les vendeurs peuvent uploader des photos de leurs produits, spécifier des conditions (neuf, utilisé, reconditionné, endommagé) et des emplacements dans les principales villes du Sénégal. L'application inclut une authentification sécurisée, des tableaux de bord pour vendeurs et administrateurs, et une interface responsive pour une utilisation mobile.

## Fonctionnalités

- **Annonces Produits Photo-Uniquement** : Les vendeurs peuvent uploader et gérer des photos de produits sans besoin de descriptions détaillées.
- **Authentification Utilisateur** : Système de connexion et d'inscription sécurisé avec accès basé sur les rôles (Utilisateur, Vendeur, VIP, Modérateur, Administrateur).
- **Tableau de Bord Vendeur** : Interface dédiée pour les vendeurs afin de gérer leurs annonces de produits.
- **Panneau Administrateur** : Outils complets pour gérer les utilisateurs, les produits et les catégories.
- **Gestion des Produits** : Support pour les conditions de produits (Neuf, Utilisé, Reconditionné, Endommagé) et emplacements dans les villes majeures du Sénégal (Dakar, Saint-Louis, etc.).
- **Traitement d'Images** : Optimisation automatique des images et stockage utilisant Sharp et Multer.
- **Documentation API** : Interface Swagger intégrée pour explorer l'API backend.
- **Design Responsive** : Frontend mobile-friendly construit avec Angular et stylisé avec Tailwind CSS et DaisyUI.
- **Gestion des Catégories** : Organisation des produits par catégories pour une navigation facile.
- **Modération de Contenu** : Statuts de produits (En Attente, Approuvé, Rejeté, Expiré) pour contrôler la qualité des annonces.

## Pile Technologique

### Backend

- **Langage** : TypeScript
- **Framework** : Express.js
- **Base de Données** : MySQL avec Prisma ORM
- **Authentification** : JWT (JSON Web Tokens)
- **Uploads de Fichiers** : Multer avec Sharp pour le traitement d'images
- **Validation** : Schémas Zod
- **Sécurité** : Helmet, CORS, bcrypt pour le hachage des mots de passe
- **Documentation** : Swagger
- **Autres** : Morgan pour les logs, UUID pour les identifiants uniques

### Frontend

- **Framework** : Angular 20
- **Stylisation** : Tailwind CSS avec composants DaisyUI
- **Icônes** : Font Awesome et Lucide via @ng-icons
- **Routage** : Angular Router avec gardes pour l'authentification et l'accès basé sur les rôles
- **Formulaires** : Angular Forms pour la gestion des entrées utilisateur

## Prérequis

- Node.js (v18 ou supérieur)
- npm ou yarn
- Base de données MySQL
- Docker (optionnel, pour le déploiement conteneurisé)

## Installation

### Option 1: Installation Manuelle

1. **Cloner le dépôt** :

   ```bash
   git clone https://github.com/votre-utilisateur/fotol-jaay.git
   cd fotol-jaay
   ```

2. **Configuration du Backend** :

   ```bash
   cd backend
   npm install
   cp .env.example .env  # Configurer vos variables d'environnement (DATABASE_URL, JWT_SECRET, etc.)
   npm run migrate  # Appliquer les migrations Prisma
   npm run db:seed  # Alimenter la base avec des données initiales
   npm run dev  # Lancer le serveur en mode développement
   ```

3. **Configuration du Frontend** :

   ```bash
   cd ../frontend
   npm install
   ng serve  # Lancer l'application Angular
   ```

4. **Accéder à l'application** :
   - Frontend : http://localhost:4200
   - API Backend : http://localhost:3000
   - Documentation API : http://localhost:3000/api-docs

### Option 2: Utilisation de Docker

Pour une installation simplifiée avec Docker :

```bash
docker compose up --build
```

Cela lancera :

- Backend sur http://localhost:3000
- Frontend sur http://localhost:4200
- Base de données MySQL sur le port 3306

Assurez-vous de configurer les variables d'environnement dans le docker-compose.yml si nécessaire.

## Utilisation

- **Pour les Vendeurs** : Inscrivez-vous en tant que vendeur, uploadez des photos de produits et gérez vos annonces via le tableau de bord vendeur.
- **Pour les Acheteurs** : Parcourez les annonces par catégorie, emplacement et condition.
- **Pour les Administrateurs** : Utilisez le panneau admin pour modérer les produits, gérer les utilisateurs et superviser les catégories.

## API

L'API RESTful fournit des endpoints pour l'authentification, la gestion des produits, des catégories et des utilisateurs. Voici un aperçu des principales routes :

- **Authentification** :

  - `POST /api/auth/login` : Connexion utilisateur
  - `POST /api/auth/register` : Inscription utilisateur

- **Produits** :

  - `GET /api/products` : Lister les produits
  - `POST /api/products` : Créer un produit (vendeurs uniquement)
  - `GET /api/products/:id` : Détails d'un produit
  - `PUT /api/products/:id` : Mettre à jour un produit
  - `DELETE /api/products/:id` : Supprimer un produit
  - `POST /api/products/:id/moderate` : Valider ou rejeter un produit (admins/modérateurs uniquement) - Corps : `{ "action": "APPROVED" | "REJECTED", "reason": "optionnel" }`

- **Catégories** :

  - `GET /api/categories` : Lister les catégories
  - `POST /api/categories` : Créer une catégorie (admins uniquement)

- **Uploads** :
  - `POST /api/upload` : Uploader des images

Consultez la documentation Swagger à http://localhost:3000/api-docs pour une liste complète.

## Base de Données

Le schéma Prisma définit les modèles suivants :

- **User** : Utilisateurs avec rôles (USER, VENDOR, VIP, MODERATOR, ADMIN)
- **Product** : Produits avec statut (PENDING, APPROVED, REJECTED, EXPIRED), condition (NEW, USED, REFURBISHED, DAMAGED) et emplacement (villes du Sénégal)
- **Category** : Catégories pour organiser les produits

Les migrations sont gérées via Prisma, avec des seeders pour initialiser des données de test.

## Déploiement

Pour un déploiement en production :

1. Construire le backend :

   ```bash
   cd backend
   npm run build
   npm run start:prod
   ```

2. Construire le frontend :

   ```bash
   cd ../frontend
   ng build --configuration production
   ```

3. Utiliser Docker pour conteneuriser :

   - Backend : Dockerfile fourni
   - Base de données : docker-compose.yml pour MySQL

4. Configurer les variables d'environnement pour la production (URL de base de données, secrets JWT, etc.).

## Contribution

Les contributions sont les bienvenues ! Suivez ces étapes :

1. Forkez le dépôt
2. Créez une branche de fonctionnalité (`git checkout -b fonctionnalite/incroyable-fonctionnalite`)
3. Commitez vos changements (`git commit -m 'Ajouter une incroyable fonctionnalité'`)
4. Pushez vers la branche (`git push origin fonctionnalite/incroyable-fonctionnalite`)
5. Ouvrez une Pull Request

Veuillez respecter les conventions de code et ajouter des tests pour les nouvelles fonctionnalités.

## Licence

Ce projet est sous licence ISC.

## Contact

Pour des questions ou du support, veuillez ouvrir une issue sur GitHub ou contacter l'équipe de développement.
