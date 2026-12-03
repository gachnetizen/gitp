/* ── Fleet: load-more (shows 12 at a time) ── */
(function () {
    var BATCH = 12;
    var shown = 0;

    function init() {
        var items = document.querySelectorAll('#fleetGrid .aircraft-card');
        items.forEach(function (item) { item.style.display = 'none'; });
        shown = 0;
        showBatch();
    }

    function showBatch() {
        var items = document.querySelectorAll('#fleetGrid .aircraft-card');
        var next = Math.min(shown + BATCH, items.length);
        for (var i = shown; i < next; i++) {
            items[i].style.display = '';
        }
        shown = next;
        var btn = document.getElementById('loadMoreBtn');
        if (btn) {
            btn.classList.toggle('hidden', shown >= items.length);
        }
    }

    window.fleetLoadMore = showBatch;
    document.addEventListener('DOMContentLoaded', init);
})();


/* ── Chatbot ── */
var chatOpen = false;

function toggleChat() {
    chatOpen = !chatOpen;
    document.getElementById('chatbotWindow').classList.toggle('open', chatOpen);
}

var responses = {
    'book a flight': 'To book a flight, please call us on <strong>+254 791 376 264</strong> or reach out via WhatsApp. Our team is available around the clock.',
    'our services': 'We offer:\n• Private & Charter Flights\n• Aircraft Charter Solutions\n• Aviation Consultancy\n• Aircraft Management\n• Flight Planning & Coordination\n• Corporate Aviation Solutions\n\nScroll to the Services section to learn more!',
    'contact us': 'You can reach us at:\n📞 <strong>+254 791 376 264</strong>\n📧 info.skyconnectaviation1@gmail.com\n📍 Wilson Business Center, Second Floor\n\nOr find us on Instagram, Facebook, TikTok and WhatsApp.',
    'our fleet': 'Our fleet includes a range of helicopters and private aircraft configured for VIP and corporate travel. Scroll up to the Fleet section to see them!'
};

function getBotReply(text) {
    var lower = text.trim().toLowerCase();
    for (var key in responses) {
        if (lower.indexOf(key) !== -1) return responses[key];
    }
    if (/hi|hello|hey|good (morning|afternoon|evening)/.test(lower)) {
        return 'Hello! Great to hear from you. How can I assist you today?';
    }
    if (/price|cost|rate|quote|how much/.test(lower)) {
        return 'Pricing depends on your route, aircraft type and requirements. Call <strong>+254 791 376 264</strong> for a personalised quote.';
    }
    if (/location|where|based|office/.test(lower)) {
        return 'We are based at Wilson Business Center, Second Floor. Contact us on <strong>+254 791 376 264</strong> for more details.';
    }
    if (/thank|thanks|great|awesome|perfect/.test(lower)) {
        return "You're welcome! Is there anything else I can help with? ✈️";
    }
    return 'Thanks for your message! For detailed assistance please call <strong>+254 791 376 264</strong> or email info.skyconnectaviation1@gmail.com and our team will be happy to help.';
}

function addMessage(text, sender) {
    var messages = document.getElementById('chatMessages');
    var div = document.createElement('div');
    div.className = 'chat-msg ' + sender;
    var span = document.createElement('span');
    span.innerHTML = text.replace(/\n/g, '<br>');
    div.appendChild(span);
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
}

function showTyping() {
    var messages = document.getElementById('chatMessages');
    var div = document.createElement('div');
    div.className = 'chat-msg bot chat-typing';
    div.id = 'typingIndicator';
    div.innerHTML = '<span><i></i><i></i><i></i></span>';
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
}

function removeTyping() {
    var el = document.getElementById('typingIndicator');
    if (el) el.remove();
}

function sendChat() {
    var input = document.getElementById('chatInput');
    var text = input.value.trim();
    if (!text) return;
    var qr = document.getElementById('quickReplies');
    if (qr) qr.remove();
    addMessage(text, 'user');
    input.value = '';
    showTyping();
    setTimeout(function () { removeTyping(); addMessage(getBotReply(text), 'bot'); }, 900);
}

function quickReply(text) {
    var qr = document.getElementById('quickReplies');
    if (qr) qr.remove();
    addMessage(text, 'user');
    showTyping();
    setTimeout(function () { removeTyping(); addMessage(getBotReply(text), 'bot'); }, 900);
}

function chatKeyDown(event) {
    if (event.key === 'Enter') sendChat();
}
