const storyTemplates = {
    fantasy: [
        "In a realm where magic flows like rivers, {prompt} The ancient prophecy speaks of a chosen one who must...",
        "Deep within the Enchanted Forest, {prompt} As the last dragon awakens from its slumber...",
        "The mystical kingdom of Aethermoor faces its darkest hour when {prompt} Only the power of the seven sacred crystals can..."
    ],
    scifi: [
        "In the year 2157, humanity has colonized the stars, but {prompt} The quantum computer detected an anomaly that would change everything...",
        "On the space station Prometheus, {prompt} The alien signal contained a message that defied all known laws of physics...",
        "After the Great Solar Storm of 2089, {prompt} The survivors discovered that the radiation had given them extraordinary abilities..."
    ],
    mystery: [
        "The fog rolled in thick that November evening when {prompt} Detective Sarah Chen had seen many cases, but this one was different...",
        "The old Victorian mansion held secrets for over a century until {prompt} Every door opened led to more questions...",
        "When the famous author vanished from his locked study, {prompt} The only clue was a cryptic message written in invisible ink..."
    ],
    romance: [
        "In the charming coastal town of Moonrise Bay, {prompt} Two hearts, once broken, were about to discover that love finds a way...",
        "The chance encounter at the Parisian café seemed like fate when {prompt} Neither of them expected their lives to change forever...",
        "After years of avoiding commitment, {prompt} But this time, something was different about the way their eyes met..."
    ],
    adventure: [
        "The treasure map, yellowed with age, led our heroes to {prompt} What they found would test their courage like never before...",
        "High in the Himalayan peaks, {prompt} The storm was approaching fast, and they had to make a choice...",
        "The jungle expedition took an unexpected turn when {prompt} Survival would depend on their ability to work together..."
    ],
    horror: [
        "The old house at the end of Elm Street had been empty for decades until {prompt} The neighbors started hearing screams at midnight...",
        "In the abandoned hospital, {prompt} The medical records revealed a horrifying truth about the experiments...",
        "The antique mirror reflected more than just images when {prompt} Every night, the reflections moved independently..."
    ],
    comedy: [
        "Murphy's Law was in full effect when {prompt} What could possibly go wrong next? Everything, apparently...",
        "The day started normally until {prompt} By noon, three fire trucks, two ambulances, and a very confused elephant were involved...",
        "When the world's most accident-prone person {prompt} Chaos ensued in ways that defied the laws of probability..."
    ],
    drama: [
        "The family secret had been buried for thirty years until {prompt} Now, everything they thought they knew would be questioned...",
        "At the crossroads of life, {prompt} The decision made in the next five minutes would echo through generations...",
        "The letter arrived on a Tuesday morning, changing everything when {prompt} Sometimes the past refuses to stay buried..."
    ],
    "fairy-tale": [
        "Once upon a time, in a kingdom far, far away, {prompt} The wise old fairy godmother knew that true magic comes from within...",
        "In an enchanted castle where roses bloom eternal, {prompt} The curse could only be broken by an act of true courage...",
        "Long ago, when wishes still came true, {prompt} The magical creature granted three wishes, but each came with a price..."
    ],
    superhero: [
        "The city of New Haven had seen many heroes, but when {prompt} This threat required powers beyond anything they had faced...",
        "By day, an ordinary citizen, but when danger strikes, {prompt} The responsibility of great power weighed heavily on their shoulders...",
        "The superhero academy's newest student discovered that {prompt} Saving the world was harder than the textbooks made it seem..."
    ]
};

function addMessage(content, isUser = false) {
    const chatContainer = document.getElementById('chatContainer');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
    
    const bubbleDiv = document.createElement('div');
    bubbleDiv.className = 'message-bubble';
    bubbleDiv.innerHTML = content;
    
    messageDiv.appendChild(bubbleDiv);
    chatContainer.appendChild(messageDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function showTypingIndicator() {
    const chatContainer = document.getElementById('chatContainer');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
        <span>AI is crafting your story</span>
        <div class="typing-dots">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;
    typingDiv.style.display = 'flex';
    chatContainer.appendChild(typingDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function generateStory() {
    const prompt = document.getElementById('prompt').value.trim();
    const genre = document.getElementById('genre').value;
    const sendBtn = document.querySelector('.send-btn');
    
    if (!prompt) {
        alert('Please enter a story prompt!');
        return;
    }
    
    // Add user message
    addMessage(`<strong>Genre:</strong> ${genre.charAt(0).toUpperCase() + genre.slice(1)}<br><strong>Prompt:</strong> ${prompt}`, true);
    
    // Disable button and show typing
    sendBtn.disabled = true;
    sendBtn.textContent = 'Creating...';
    showTypingIndicator();
    
    // Clear input
    document.getElementById('prompt').value = '';
    
    // Simulate AI processing time
    setTimeout(() => {
        hideTypingIndicator();
        
        // Get random template for the genre
        const templates = storyTemplates[genre];
        const template = templates[Math.floor(Math.random() * templates.length)];
        
        // Generate story
        const story = generateStoryContent(template, prompt, genre);
        
        // Add story with stats
        const wordCount = story.split(' ').length;
        const readingTime = Math.ceil(wordCount / 200);
        
        const storyHtml = `
            ${story}
            <div class="story-stats">
                📊 Word Count: ${wordCount} | ⏱️ Reading Time: ~${readingTime} min | 🎭 Genre: ${genre.charAt(0).toUpperCase() + genre.slice(1)}
            </div>
        `;
        
        addMessage(storyHtml);
        
        // Re-enable button
        sendBtn.disabled = false;
        sendBtn.textContent = 'Create Story';
    }, 2000 + Math.random() * 2000);
}

function generateStoryContent(template, userPrompt, genre) {
    // Replace placeholder with user prompt
    let story = template.replace('{prompt}', userPrompt);
    
    // Add genre-specific story continuation
    const continuations = {
        fantasy: " The magical energies swirled around them as they embarked on a quest that would determine the fate of all realms. Ancient runes glowed with forgotten power, and mystical creatures emerged from the shadows to aid or hinder their journey.",
        scifi: " The technology they discovered defied all known scientific principles. As they delved deeper into the mystery, they realized that the fate of humanity hung in the balance, and time was running out.",
        mystery: " Each clue led to more questions, and every answer revealed a deeper conspiracy. The truth was more shocking than anyone could have imagined, hidden in plain sight all along.",
        romance: " Their hearts beat as one as they faced the challenges that threatened to tear them apart. Love, they discovered, was the strongest force in the universe, capable of overcoming any obstacle.",
        adventure: " The journey tested their limits and forged unbreakable bonds between them. Every step forward brought new dangers, but also new discoveries about themselves and the world around them.",
        horror: " The darkness grew stronger with each passing moment, feeding on their fears and threatening to consume everything they held dear. Some nightmares, they learned, were all too real.",
        comedy: " The situation spiraled into delightful chaos as one mishap led to another. Laughter echoed through the madness, proving that sometimes the best adventures are the most ridiculous ones.",
        drama: " The weight of their choices pressed down upon them as they faced the consequences of their actions. In the end, they discovered that redemption was possible, but it came at a price.",
        "fairy-tale": " And so, with courage in their hearts and magic at their fingertips, they learned that the greatest adventures begin when we dare to believe in the impossible. True love and brave hearts conquered all.",
        superhero: " With great power came great responsibility, and they rose to meet the challenge. The city watched in awe as good triumphed over evil, proving that heroes are not born, but made through their choices."
    };
    
    story += continuations[genre];
    
    // Add a satisfying conclusion
    const conclusions = [
        " As the sun set on their adventure, they realized that the journey had changed them forever, and they were ready for whatever came next.",
        " The story spread far and wide, inspiring others to find their own courage and write their own tales of wonder.",
        " And though this chapter had ended, they knew it was just the beginning of an even greater story yet to be told.",
        " In the end, they understood that every ending is just a new beginning in disguise.",
        " The memories of this adventure would live on in their hearts forever, a reminder that magic exists wherever we choose to find it."
    ];
    
    story += conclusions[Math.floor(Math.random() * conclusions.length)];
    
    return story;
}

// Allow Enter key to submit (with Shift+Enter for new line)
document.getElementById('prompt').addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        generateStory();
    }
});