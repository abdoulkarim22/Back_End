Description du projet

Backend API développé avec Node.js, Express et MongoDB pour gérer les données d’une application.

Fonctionnalités principales :

Création, lecture, mise à jour et suppression de ressources (CRUD).

Gestion des routes et des middlewares avec Express.

Connexion et manipulation de la base de données MongoDB via Mongoose.

Gestion des erreurs et validation des données.

API prête pour être utilisée avec un frontend (React, Angular, Vue, etc.).

Tech Stack :

Backend : Node.js, Express

Base de données : MongoDB (NoSQL)

ORM / ODM : Mongoose

Outils de développement : Nodemon, Postman (pour tests d’API)


                            ================= plus de details =================
Structure
mon-backend/
├─ src/
│  ├─ index.ts           # point d’entrée : serveur + connexion MongoDB
│  ├─ routes/
│  │   └─ userRoutes.ts  # routes des utilisateurs
│  ├─ controllers/
│  │   └─ userController.ts # logique pour les routes
│  ├─ models/
│  │   └─ userModel.ts   # schéma MongoDB avec Mongoose
│  ├─ middleware/
│  │   └─ errorHandler.ts  # gestion globale des erreurs
│  └─ utils/
│      └─ db.ts          # fonction de connexion MongoDB
├─ package.json
├─ tsconfig.json
├─ .env                  # variables d’environnement : PORT, MONGO_URI