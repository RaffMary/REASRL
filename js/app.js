const CONFIG_URL = "config/socials.json";

// Numero aziendale con prefisso internazionale
const PHONE_NUMBER = "+393427190532";

let profile = {};
let socials = [];

// Carica i dati dal file JSON
async function loadSocialCard() {
try {
const response = await fetch(CONFIG_URL);

    if (!response.ok) {
        throw new Error("Impossibile caricare socials.json");
    }

    const data = await response.json();

    profile = data.profile;
    socials = data.socials;

    renderSocials();

} catch (error) {
    console.error("Errore nel caricamento:", error);

    document.getElementById("social-links").innerHTML =
        "<p>Non è stato possibile caricare i contatti.</p>";
}
}

// Mostra i contatti nella Smart Card
function renderSocials() {
const container = document.getElementById("social-links");

container.innerHTML = "";

socials
    .filter(contact => contact.enabled)
    .forEach(contact => {
        const link = document.createElement("a");

        link.className = "social-card";

        // Corregge il link WhatsApp senza modificare il numero originale
        let url = contact.url;

        if (url.startsWith("https://wa.me/")) {
            url = "https://wa.me/" + url
                .replace("https://wa.me/", "")
                .replace("+", "");
        }

        link.href = url;
        link.target = url.startsWith("http") ? "_blank" : "_self";
        link.rel = "noopener noreferrer";

        link.innerHTML = `
            <span class="social-icon">${contact.icon}</span>
            <span class="social-info">
                <strong>${contact.name}</strong>
                <small>${contact.description}</small>
            </span>
        `;

        container.appendChild(link);
    });
}
// Salva il contatto aziendale in rubrica
function saveContact() {
const contact =
"BEGIN:VCARD\r\n" +
"VERSION:3.0\r\n" +
"FN:REA srl\r\n" +
"ORG:REA srl\r\n" +
"TEL;TYPE=WORK,VOICE:" + PHONE_NUMBER + "\r\n" +
"EMAIL;TYPE=INTERNET:vinzesposito70@gmail.com\r\n" +
"EMAIL;TYPE=WORK:reasrl@reasrlgroup.com\r\n" +
"URL:https://www.instagram.com/rea_s.r.l/\r\n" +
"END:VCARD";

const blob = new Blob([contact], {
    type: "text/vcard;charset=utf-8"
});

const url = URL.createObjectURL(blob);

const link = document.createElement("a");
link.href = url;
link.download = "REA-srl.vcf";

document.body.appendChild(link);
link.click();
document.body.removeChild(link);

URL.revokeObjectURL(url);
}

// Genera il QR Code della Smart Card
function downloadQRCode() {
const qrContainer = document.createElement("div");

new QRCode(qrContainer, {
    text: window.location.href,
    width: 300,
    height: 300,
    correctLevel: QRCode.CorrectLevel.H
});

const canvas = qrContainer.querySelector("canvas");

if (!canvas) {
    console.error("Impossibile generare il QR Code.");
    return;
}

const link = document.createElement("a");
link.href = canvas.toDataURL("image/png");
link.download = "REA-srl-QR.png";
link.click();
}

// Collega i pulsanti alle funzioni
document.addEventListener("DOMContentLoaded", () => {
loadSocialCard();

document.getElementById("save-contact")
    ?.addEventListener("click", saveContact);

document.getElementById("download-qr")
    ?.addEventListener("click", downloadQRCode);
});
