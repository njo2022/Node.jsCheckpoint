// Importer le module file system de Node.js
const fs = require('fs');

// Lire les données du fichier welcome.txt
fs.readFile('welcome.txt', 'utf8', (err, data) => {
    if (err) {
        // Afficher l'erreur si la lecture du fichier échoue
        console.error('Erreur lors de la lecture du fichier:', err);
    } else {
        // Afficher le contenu du fichier dans la console
        console.log(data);
    }
});
