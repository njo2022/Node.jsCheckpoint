// Importer le module nodemailer
const nodemailer = require('nodemailer');

// Créer un transporteur SMTP
// Note: Pour utiliser Gmail, vous devez activer "Accès moins sécurisé" 
// ou utiliser un "Mot de passe d'application"
const transporter = nodemailer.createTransport({
    service: 'gmail', // Service email (gmail, outlook, yahoo, etc.)
    auth: {
        user: 'gejoigusseuhe-6924@yopmail.com',  // Remplacer par votre adresse email
        pass: '1111'       // Remplacer par votre mot de passe
    }
});

// Configuration du message email
const mailOptions = {
    from: 'expediteur@gmail.com',      // Adresse de l'expéditeur
    to: 'destinataire@gmail.com',        // Adresse du destinataire (vous-même)
    subject: 'Test Email avec Node.js', // Sujet de l'email
    text: 'Bonjour! Ceci est un email de test envoyé avec Node.js et Nodemailer.', // Corps du message en texte
    html: '<h1>Bonjour!</h1><p>Ceci est un email de test envoyé avec <strong>Node.js</strong> et <strong>Nodemailer</strong>.</p>' // Corps du message en HTML
};

// Fonction pour envoyer l'email
function envoyerEmail() {
    transporter.sendMail(mailOptions, (erreur, info) => {
        if (erreur) {
            // Afficher l'erreur si l'envoi échoue
            console.error('Erreur lors de l\'envoi de l\'email:', erreur);
        } else {
            // Confirmer l'envoi réussi
            console.log('Email envoyé avec succès!');
            console.log('ID du message:', info.messageId);
            console.log('Réponse:', info.response);
        }
    });
}

// Appeler la fonction pour envoyer l'email
envoyerEmail();
