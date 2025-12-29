const sendBtn = document.getElementById("sendBtn");
const input = document.getElementById("messageInput");
const messages = document.getElementById("messages");

// Send message
sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
});

function sendMessage() {
    if (input.value.trim() === "") return;

    addMessage(input.value, "sent");
    input.value = "";

    // Auto reply after 1 second
    setTimeout(() => {
        addMessage("I received your message 👍", "received");
    }, 1000);
}

// Add message function
function addMessage(text, type) {
    const msg = document.createElement("div");
    msg.className = `message ${type}`;

    msg.innerHTML = `
        ${text}
        <div class="reactions"></div>
        <div class="react-buttons">
            <span>❤️</span>
            <span>😂</span>
            <span>👍</span>
        </div>
    `;

    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
}

// Reaction click
messages.addEventListener("click", (e) => {
    if (e.target.tagName === "SPAN") {
        const reactions = e.target.parentElement.previousElementSibling;
        reactions.textContent += e.target.textContent;
    }
});
