document.addEventListener('DOMContentLoaded', () => {
    // 1. Omnibar Search Logic
    const urlInput = document.getElementById('url-input');
    
    urlInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = urlInput.value;
            if (query) {
                // If it looks like a URL, go there (mocked), else search
                if (query.includes('.') && !query.includes(' ')) {
                    alert(`Navigating to ${query}... (This is a UI demo)`);
                } else {
                    window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank');
                }
            }
        }
    });

    // 2. Copilot Toggle Logic
    const copilotBtn = document.getElementById('copilot-toggle');
    const closeCopilotBtn = document.getElementById('close-copilot');
    const copilotPanel = document.getElementById('copilot-panel');

    function toggleCopilot() {
        copilotPanel.classList.toggle('open');
    }

    copilotBtn.addEventListener('click', toggleCopilot);
    closeCopilotBtn.addEventListener('click', toggleCopilot);

    // 3. AI Chat Mock Logic
    const chatInput = document.getElementById('chat-input');
    const sendChatBtn = document.getElementById('send-chat');
    const chatHistory = document.getElementById('chat-history');

    function addMessage(text, type) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('msg', type);
        msgDiv.innerHTML = `<p>${text}</p>`;
        chatHistory.appendChild(msgDiv);
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    function handleUserMessage() {
        const text = chatInput.value.trim();
        if (!text) return;

        // User message
        addMessage(text, 'user');
        chatInput.value = '';

        // Simulate AI thinking and typing
        setTimeout(() => {
            const responses = [
                "I can certainly help with that. Browsing the web faster is my specialty!",
                "That's an interesting query. According to my database, there are 5 million results for that.",
                "I've analyzed the current page. It seems to be a secure, high-performance web application.",
                "Sure thing! Let me optimize your reading experience."
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            addMessage(randomResponse, 'ai');
        }, 1000);
    }

    sendChatBtn.addEventListener('click', handleUserMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleUserMessage();
    });

    // 4. Tab Logic (Visual Only)
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });

    // 5. Quick Actions
    const pills = document.querySelectorAll('.pill');
    pills.forEach(pill => {
        pill.addEventListener('click', function() {
            const action = this.innerText;
            addMessage(action, 'user');
            setTimeout(() => {
                if (action === 'Summarize Page') {
                    addMessage("This page appears to be the **UltraBrowser** homepage. It features a Speed Dial, Privacy Stats, and me, your AI Copilot.", 'ai');
                } else if (action === 'Translate') {
                    addMessage("Translating page to Spanish... (Simulation complete)", 'ai');
                }
            }, 800);
        });
    });
});
