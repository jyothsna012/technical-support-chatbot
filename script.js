const intents = [
    {
        keywords: ["hello", "hi"],
        response: "Hello! How can I help you today?"
    },
    {
        keywords: ["internet", "wifi"],
        response: "Restart your router and check network cables."
    },
    {
        keywords: ["password", "forgot"],
        response: "Click on 'Forgot Password' on the login page."
    },
    {
        keywords: ["slow", "lag"],
        response: "Close background apps and restart your system."
    }
];

function sendMessage(text = null) {
    const inputField = document.getElementById("userInput");
    let userText = text || inputField.value.trim().toLowerCase();

    if (userText === "") return;

    addMessage(userText, "user-message");
    inputField.value = "";

    let botReply = getBotResponse(userText);
    setTimeout(() => addMessage(botReply, "bot-message"), 500);
}

function getBotResponse(input) {
    for (let intent of intents) {
        for (let keyword of intent.keywords) {
            if (input.includes(keyword)) {
                return intent.response;
            }
        }
    }
    return "I didn't understand. Please ask about login, internet, or password issues.";
}

function addMessage(text, className) {
    const chatBox = document.getElementById("chatBox");
    const msg = document.createElement("div");
    msg.className = className;
    msg.textContent = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

/* 🎤 VOICE INPUT */
function startListening() {
    if (!('webkitSpeechRecognition' in window)) {
        alert("Speech recognition not supported in this browser.");
        return;
    }

    const recognition = new webkitSpeechRecognition();
    recognition.lang = "en-US";

    recognition.onresult = function(event) {
        const speechText = event.results[0][0].transcript;
        document.getElementById("userInput").value = speechText;
        sendMessage(speechText);
    };

    recognition.start();
}

/* ENTER KEY */
document.getElementById("userInput")
.addEventListener("keypress", function(e) {
    if (e.key === "Enter") sendMessage();
});
