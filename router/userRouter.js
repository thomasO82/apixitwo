// Cree un routeur Express dedie aux endpoints utilisateur.
const userRouter = require("express").Router();

// Importe le modele Mongoose utilise pour lire et modifier les utilisateurs.
const userModel = require("../models/userModel");

// GET /users
// Recupere tous les utilisateurs stockes en base de donnees.
userRouter.get("/", async (req, res) => {
    try {
        // find() sans filtre retourne tous les documents de la collection.
        const users = await userModel.find();

        // Renvoie la liste des utilisateurs au format JSON.
        res.json(users);
    } catch (error) {
        // Renvoie le message d'erreur si la lecture echoue.
        res.json({ err: error.message });
    }
});

// POST /users
// Cree un nouvel utilisateur a partir des donnees envoyees dans req.body.
userRouter.post("/", async (req, res) => {
    // Affiche les donnees recues, pratique pendant le developpement.
    console.log(req.body);

    try {
        // Construit un document Mongoose avec les champs attendus par le schema.
        const user = new userModel({
            userName: req.body.userName,
            email: req.body.email,
            password: req.body.password,
            age: req.body.age
        });

        // Sauvegarde le nouvel utilisateur dans MongoDB.
        await user.save();

        // Renvoie une confirmation avec l'utilisateur cree.
        res.json({ message: "L'user a bien ete cree", user: user });
    } catch (error) {
        // Les erreurs de validation Mongoose renvoient un statut 400.
        res.status(400).json({ err: error.message });
    }
});

// GET /users/:id
// Recupere un utilisateur precis grace a son identifiant MongoDB.
userRouter.get("/:id", async (req, res) => {
    try {
        // req.params.id contient la partie dynamique de l'URL.
        const user = await userModel.findById(req.params.id);

        // Renvoie l'utilisateur trouve, ou null si aucun document ne correspond.
        res.json(user);
    } catch (error) {
        // Un identifiant mal forme ou une erreur de requete renvoie un statut 400.
        res.status(400).json({ err: error.message });
    }
});

// DELETE /users/:id
// Supprime un utilisateur a partir de son identifiant MongoDB.
userRouter.delete("/:id", async (req, res) => {
    try {
        // findByIdAndDelete retourne le document supprime, ou null s'il n'existe pas.
        const userDeleted = await userModel.findByIdAndDelete(req.params.id);

        // Verifie si un utilisateur a vraiment ete trouve puis supprime.
        if (userDeleted) {
            res.json({ message: "l'utilisateur a bien ete supprime" });
        } else {
            // Aucun document ne correspond a l'identifiant fourni.
            res.status(404).json({ message: "aucun utilisateur n'a ete trouve" });
        }
    } catch (error) {
        // Les erreurs de format d'id ou de base de donnees renvoient un statut 400.
        res.status(400).json({ err: error.message });
    }
});

// PUT /users/:id
// Met a jour un utilisateur avec les champs envoyes dans req.body.
userRouter.put("/:id", async (req, res) => {
    try {
        // new: true renvoie le document apres modification.
        // runValidators: true applique les validations du schema pendant la mise a jour.
        const userUpdated = await userModel.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        // Verifie si un utilisateur a ete trouve puis mis a jour.
        if (userUpdated) {
            res.json({ message: "l'utilisateur a ete mis a jour", user: userUpdated });
        } else {
            // Aucun utilisateur n'a ete trouve pour cet identifiant.
            res.status(404).json({ message: "aucun utilisateur n'a ete trouve" });
        }
    } catch (error) {
        // Renvoie les erreurs de validation ou de requete au client.
        res.status(400).json({ err: error.message });
    }
});

// Exporte le routeur pour pouvoir le monter dans server.js.
module.exports = userRouter;
