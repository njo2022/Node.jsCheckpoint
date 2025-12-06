// Importer le module HTTP de Node.js
const http = require('http');

// Définir le port sur lequel le serveur va écouter
const PORT = 3000;

// Créer le serveur HTTP
const serveur = http.createServer((req, res) => {
    // Définir le type de contenu de la réponse
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    
    // Envoyer la réponse HTML
    res.end('<h1>Hello Node!!!!</h1>\n');
});

// Démarrer le serveur et écouter sur le port 3000
serveur.listen(PORT, () => {
    console.log(`Serveur en cours d'exécution sur http://localhost:${PORT}`);
});
