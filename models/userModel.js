// Importe Mongoose pour definir le schema et le modele utilisateur.
const mongoose = require("mongoose");

// Definit la structure d'un utilisateur dans MongoDB.
const userSchema = new mongoose.Schema({
    // Pseudo obligatoire: lettres, chiffres, espaces, apostrophes et tirets.
    userName: {
        type: String,
        required: [true, "le nom est requis"],
        match: [/^[a-zA-Z\u00C0-\u00FF0-9\s'-]{2,50}$/, "le pseudo n'est pas valide"]
    },

    // Email obligatoire avec une validation simple du format email.
    email: {
        type: String,
        required: [true, "l'email est requis"],
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "l'email est invalide"]
    },

    // Mot de passe obligatoire: minimum 8 caracteres avec minuscule, majuscule,
    // chiffre et caractere special.
    password: {
        type: String,
        required: [true, "le mot de passe est requis"],
        match: [/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, "le mot de passe n'est pas valide"]
    },

    // Age obligatoire, avec un minimum de 18 ans.
    age: {
        type: Number,
        required: [true, "l'age est requis"],
        min: 18
    }
});

// Cree le modele Mongoose associe a la collection users.
const userModel = mongoose.model("users", userSchema);

// Exporte le modele pour l'utiliser dans les routes.
module.exports = userModel;
