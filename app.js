// SMART SOCIAL CARD
// Caricamento della configurazione
document.addEventListener("DOMContentLoaded", () => {
loadSocialCard();

document.getElementById("save-contact").addEventListener("click", saveContact);

document.getElementById("download-qr").addEventListener("click", downloadQRCode);
});

async function loadSocialCard() {
try {
const response = await fetch("config/socials.json");

    if (!response.ok) {
        throw new Error("Impossibile caricare la configurazione");
    }

    const data = await response.json();

    // Aggiorna le informazioni del profilo
    document.querySelector(".profile-name").textContent = data.profile.name;
    document.querySelector(".profile-subtitle").textContent = data.profile.subtitle;
    document.querySelector(".profile-description").textContent = data.profile.description;

    // Crea i pulsanti dei social
    const socialContainer = document.getElementById("social-links");
    socialContainer.innerHTML = "";

    data.socials
        .filter(social => social.enabled)
        .forEach(social => {
            const link = document.createElement("a");

            link.className = "social-card";
            link.href = social.url;

if (!social.url.startsWith("mailto:")) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
}

            link.innerHTML = `
                <span class="social-icon">${social.icon}</span>
                <span class="social-info">
                    <strong>${social.name}</strong>
                    <small>${social.description}</small>
                </span>
                <span class="social-arrow">→</span>
            `;

            socialContainer.appendChild(link);
        });

} catch (error) {
    console.error("Errore Smart Social Card:", error);

    document.getElementById("social-links").textContent =
        "Non è stato possibile caricare i social. Riprova più tardi.";
}
}
// GENERAZIONE CONTATTO DIGITALE
function saveContact() {
const contact = "BEGIN:VCARD\n" +
    "VERSION:3.0\n" +
    "N:Del Giacinto;Raffaela Maria;;;\n" +
    "FN:Raffaela Maria Del Giacinto\n" +
    "TEL;TYPE=CELL:+393279839495\n" +
    "EMAIL:raffmary@live.com\n" +
    "URL:https://raffmary.github.io/smart-social-card-clean/\n" +
    "END:VCARD";

const blob = new Blob([contact], {
    type: "text/vcard;charset=utf-8"
});

const url = URL.createObjectURL(blob);
const link = document.createElement("a");

link.href = url;
link.download = "Contatto.vcf";

document.body.appendChild(link);
link.click();

document.body.removeChild(link);
URL.revokeObjectURL(url);
}
// GENERAZIONE E DOWNLOAD QR CODE
function downloadQRCode() {
const qrContainer = document.createElement("div");

new QRCode(qrContainer, {
    text: "https://raffmary.github.io/smart-social-card-clean/",
    width: 500,
    height: 500,
    colorDark: "#51475b",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
});

setTimeout(() => {
    const qrImage = qrContainer.querySelector("canvas");

    if (!qrImage) {
        alert("Impossibile generare il QR Code. Riprova.");
        return;
    }

    const link = document.createElement("a");
    link.href = qrImage.toDataURL("image/png");
    link.download = "Smart-Social-Card-QR.png";
    link.click();
}, 300);
}
