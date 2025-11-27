document.addEventListener("DOMContentLoaded", () => {
    const chatBox = document.getElementById("chat-messages");
    const userInput = document.getElementById("user-input");
    const sendBtn = document.getElementById("send-button");

    const botAvatar = "https://cdn-icons-png.flaticon.com/512/3774/3774299.png";
    const userAvatar = "https://cdn-icons-png.flaticon.com/512/456/456212.png";

    // ✅ Correct Medical Bot Object (NO duplicate const)
    const medicalBot = {
        // Basic symptoms
        fever: "A fever usually means an infection. Drink plenty of water and rest. If fever is above 102°F or lasts 3 days, consult a doctor.",
        cold: "Common cold lasts 3–7 days. Take steam inhalation, warm water, and vitamin C.",
        cough: "Cough can be viral. Stay hydrated and take warm water.",
        headache: "Headaches often occur due to stress or dehydration. Drink water and rest.",
        migraine: "Migraine is severe. Rest in a dark room and avoid noise.",

        // Stomach issues
        stomach: "Stomach pain may be due to gas or acidity.",
        gas: "Gas issues are common; avoid fast food and drink warm water.",
        acidity: "Drink cold milk; avoid tea/coffee.",
        diarrhea: "Drink ORS solution and stay hydrated.",
        vomiting: "Drink ORS and rest. Avoid heavy food.",

        // Heart related
        chest: "Chest pain can be serious. Seek emergency care if severe.",
        breathing: "Breathing difficulty is dangerous. Sit upright and calm yourself.",

        // Skin issues
        allergy: "Skin allergy may be due to dust or food.",
        rash: "Rashes may be allergic. Avoid scratching.",

        // Chronic
        diabetes: "Diabetes symptoms include thirst, fatigue, and urination.",
        bp: "High BP causes dizziness. Reduce salt.",
        thyroid: "Thyroid causes tiredness and hair fall.",

        // Mental health
        anxiety: "Anxiety causes fast heartbeat. Take deep breaths slowly.",
        stress: "Take deep breaths and relax.",
        depression: "Talk to someone you trust. Seek counseling if needed.",

        // Body pain
        backpain: "Back pain occurs from long sitting. Do stretching.",
        neckpain: "Do slow neck rotations.",
        legpain: "Eat bananas and stretch.",

        // Women health
        periods: "Period pain is normal. Use warm compress.",
        cramps: "Warm water reduces cramps.",
        pregnancy: "Possible symptoms: nausea, tiredness.",
        pcos: "PCOS causes irregular periods.",

        // Kids
        childfever: "Give ORS and doctor-approved medicine.",
        teething: "Cold teether helps babies.",

        // Serious
        faint: "If someone faints, check breathing.",
        bleeding: "Apply pressure to stop bleeding.",
        burn: "Wash under cold water for 10 minutes.",
        fracture: "Do not move the injured part.",

        // Sexual health
        std: "Visit a doctor immediately.",
        urinepain: "UTI is common. Drink water.",

        // Lifestyle
        weightloss: "Eat protein foods and exercise.",
        weightgain: "Eat nuts, eggs, and rice.",

        // Covid
        covid: "Covid symptoms include fever and cough.",

        // Default fallback
        default: "Please describe your symptoms clearly. I can help with fever, cough, stomach pain, anxiety, periods, etc."
    };

    // Function to add message to chat
    function addMessage(message, isUser = false) {
        const msgDiv = document.createElement("div");
        msgDiv.classList.add("message", isUser ? "user-message" : "bot-message");

        if (!isUser) {
            msgDiv.innerHTML = `
                <img src="${botAvatar}" class="avatar">
                <div class="bubble">${message}</div>
            `;
        } else {
            msgDiv.innerHTML = `
                <div class="bubble">${message}</div>
                <img src="${userAvatar}" class="avatar">
            `;
        }

        chatBox.appendChild(msgDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    // Function to get medical reply
    function getMedicalResponse(msg) {
        msg = msg.toLowerCase();

        for (let key in medicalBot) {
            if (msg.includes(key)) return medicalBot[key];
        }
        return medicalBot.default;
    }

    // Send message
    function sendMessage() {
        const text = userInput.value.trim();
        if (!text) return;

        addMessage(text, true);
        userInput.value = "";

        setTimeout(() => {
            const reply = getMedicalResponse(text);
            addMessage(reply, false);
        }, 600);
    }

    // Button click
    sendBtn.addEventListener("click", sendMessage);

    // Enter key
    userInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") sendMessage();
    });
});
