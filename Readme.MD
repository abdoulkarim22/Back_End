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


TypeScript : installé correctement avec ts-node pour exécuter directement les .ts.

Express : installé avec ses types, ce qui permet à TypeScript de comprendre le framework.

Mongoose : installation standard pour manipuler MongoDB.

Nodemon : script de développement pour relancer automatiquement le serveur.

tsconfig.json : configuration simple mais complète, compatible avec Node.js moderne.

Structure des dossiers : classique pour un backend TypeScript.

Code du serveur : correct, se connecte à MongoDB, gère JSON et écoute sur un port.

Scripts package.json : dev pour le dev avec Nodemon, start pour production.



1️⃣ Créer le projet
mkdir mon-backend
cd mon-backend
npm init -y


npm init -y crée un package.json par défaut.

2️⃣ Installer TypeScript et Node.js types
npm install typescript ts-node @types/node --save-dev


typescript : pour utiliser TypeScript

ts-node : pour exécuter directement les fichiers .ts

@types/node : types Node.js

3️⃣ Installer Express et ses types
npm install express
npm install @types/express --save-dev


express : framework serveur

@types/express : types pour TypeScript

4️⃣ Installer MongoDB et Mongoose
npm install mongoose
npm install @types/mongoose --save-dev


mongoose : ODM pour MongoDB

@types/mongoose : types TypeScript (optionnel mais recommandé)

⚠️ Assure-toi d’avoir MongoDB installé et lancé sur ton PC ou d’utiliser MongoDB Atlas pour le cloud.

5️⃣ Installer Nodemon pour le développement
npm install nodemon --save-dev


Nodemon relance automatiquement ton serveur à chaque changement.

6️⃣ Configurer TypeScript

Créer un fichier tsconfig.json :

{
  "compilerOptions": {
    "target": "ES6",
    "module": "commonjs",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true
  }
}


rootDir : dossier source (src)

outDir : dossier de build (dist)

strict : active les vérifications strictes


9️⃣ Scripts package.json
"scripts": {
  "start": "ts-node src/index.ts",
  "dev": "nodemon --exec ts-node src/index.ts"
}


npm run dev → lance le serveur en mode développement avec relance automatique.

npm start → lance le serveur sans relance automatique.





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




===== code point d’entrée : serveur + connexion MongoDB ===

import express, { Request, Response } from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/monDB")
  .then(() => console.log("MongoDB connecté"))
  .catch(err => console.log(err));

app.get("/", (req: Request, res: Response) => {
  res.send("Hello world !");
});

const PORT: number = 3000;
app.listen(PORT, () => console.log(`Serveur lancé sur http://localhost:${PORT}`));
