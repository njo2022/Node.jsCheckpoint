// Importer le module generate-password
const generator = require('generate-password');

// Fonction pour générer un mot de passe aléatoire
function genererMotDePasse() {
    // Générer un mot de passe avec des paramètres personnalisés
    const motDePasse = generator.generate({
        length: 12,           // Longueur du mot de passe
        numbers: true,        // Inclure des chiffres
        symbols: true,        // Inclure des symboles
        uppercase: true,      // Inclure des majuscules
        lowercase: true,      // Inclure des minuscules
        strict: true          // Assurer au moins un caractère de chaque type
    });
    
    // Afficher le mot de passe généré dans la console
    console.log('Mot de passe généré:', motDePasse);
    
    return motDePasse;
}

// Appeler la fonction pour générer et afficher un mot de passe
genererMotDePasse();
