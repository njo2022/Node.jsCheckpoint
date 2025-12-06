// Importer le module file system de Node.js
const fs = require('fs');

// Créer le fichier welcome.txt avec le contenu "Hello Node"
fs.writeFile('welcome.txt', 'Hello Node', (err) => {
    if (err) {
        // Afficher l'erreur si la création du fichier échoue
        console.error('Erreur lors de la création du fichier:', err);
    } else {
        // Confirmer la création du fichier
        console.log('Fichier welcome.txt créé avec succès!');
    }
});
