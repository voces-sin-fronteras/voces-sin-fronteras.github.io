
// ============================================
// VOCES SIN FRONTERAS
// 04 - MURO DIGITAL
// ============================================

const wallForm = document.getElementById("wall-form");
const wallName = document.getElementById("wall-name");
const wallMessage = document.getElementById("wall-message");
const wallPosts = document.getElementById("wall-posts");
const wallCount = document.getElementById("wall-count");
const wallNotice = document.getElementById("wall-notice");

const STORAGE_KEY = "vocesSinFronterasMuro";

let messages = [];

try {
    const savedMessages = localStorage.getItem(STORAGE_KEY);
    messages = savedMessages ? JSON.parse(savedMessages) : [];

    if (!Array.isArray(messages)) {
        messages = [];
    }
} catch (error) {
    messages = [];
}

function saveMessages() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
        return true;
    } catch (error) {
        wallNotice.textContent =
            "No se pudo guardar el mensaje en este navegador.";
        return false;
    }
}

function renderMessages() {
    wallPosts.replaceChildren();

    wallCount.textContent =
        `${messages.length} ${messages.length === 1 ? "mensaje" : "mensajes"}`;

    if (messages.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.classList.add("wall-empty");
        emptyMessage.textContent =
            "Aún no hay mensajes. ¡Sé la primera persona en compartir tu voz!";

        wallPosts.appendChild(emptyMessage);
        return;
    }

    messages.forEach((message) => {
        const card = document.createElement("article");
        card.classList.add("wall-post");

        const header = document.createElement("div");
        header.classList.add("wall-post-header");

        const avatar = document.createElement("div");
        avatar.classList.add("wall-avatar");
        avatar.textContent = message.name.charAt(0).toUpperCase();

        const authorInfo = document.createElement("div");

        const author = document.createElement("span");
        author.classList.add("wall-author");
        author.textContent = message.name;

        const date = document.createElement("span");
        date.classList.add("wall-date");
        date.textContent = message.date;

        authorInfo.append(author, date);
        header.append(avatar, authorInfo);

        const text = document.createElement("p");
        text.classList.add("wall-post-text");
        text.textContent = message.text;

        card.append(header, text);
        wallPosts.appendChild(card);
    });
}

wallForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = wallName.value.trim();
    const text = wallMessage.value.trim();

    if (!name || !text) {
        wallNotice.textContent = "Completa tu nombre y tu mensaje.";
        return;
    }

    const newMessage = {
        name: name,
        text: text,
        date: new Date().toLocaleDateString("es-EC", {
            day: "numeric",
            month: "long",
            year: "numeric"
        })
    };

    messages.unshift(newMessage);

    if (!saveMessages()) {
        messages.shift();
        return;
    }

    renderMessages();
    wallForm.reset();

    wallNotice.textContent = "¡Tu mensaje se publicó correctamente!";
});

renderMessages();
