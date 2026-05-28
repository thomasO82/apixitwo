// Importe Express pour creer le serveur HTTP.
const express = require('express');

// Importe Mongoose pour communiquer avec MongoDB.
const mongoose = require('mongoose');

// Importe le routeur qui contient toutes les routes utilisateur.
const userRouter = require('./router/userRouter');

// Cree une instance de l'application Express.
const app = express();

// Permet a Express de lire les corps de requetes envoyes en JSON.
app.use(express.json());

// Toutes les routes declarees dans userRouter commencent par /users.
app.use("/users", userRouter);

// Demarre l'API sur le port 3000.
app.listen(3000, (err) => {
    if (err) {
        // Affiche l'erreur si le serveur ne demarre pas correctement.
        console.log(err);
    } else {
        // Confirme dans la console que le serveur est bien lance.
        console.log(`Le serveur tourne sur http://localhost:3000`);
    }
});

// Connecte l'application a la base MongoDB locale.
mongoose.connect("mongodb://localhost:27017/apixivtwo");
