// ===== Question Pool (30 Questions) =====
const questions = [
    {question: "What is the capital of France?", options: ["Paris", "Rome", "Berlin", "Madrid"], answer: "Paris"},
    {question: "Who developed JavaScript?", options: ["Brendan Eich", "James Gosling", "Guido van Rossum", "Dennis Ritchie"], answer: "Brendan Eich"},
    {question: "Which planet is known as the Red Planet?", options: ["Earth", "Venus", "Mars", "Jupiter"], answer: "Mars"},
    {question: "What is the largest ocean on Earth?", options: ["Indian", "Pacific", "Atlantic", "Arctic"], answer: "Pacific"},
    {question: "What year did World War II end?", options: ["1939", "1945", "1918", "1955"], answer: "1945"},
    {question: "What is 5 + 7?", options: ["10", "11", "12", "13"], answer: "12"},
    {question: "National animal of India?", options: ["Peacock", "Tiger", "Elephant", "Lion"], answer: "Tiger"},
    {question: "Language that runs in browsers?", options: ["Python", "Java", "C++", "JavaScript"], answer: "JavaScript"},
    {question: "What does CSS stand for?", options: ["Cascading Style Sheets", "Creative Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], answer: "Cascading Style Sheets"},
    {question: "HTML stands for?", options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlink Text Makeup Language", "High Text Machine Language"], answer: "Hyper Text Markup Language"},
    {question: "Smallest prime number?", options: ["1", "2", "3", "5"], answer: "2"},
    {question: "Who painted the Mona Lisa?", options: ["Leonardo da Vinci", "Pablo Picasso", "Michelangelo", "Vincent van Gogh"], answer: "Leonardo da Vinci"},
    {question: "What is the boiling point of water?", options: ["100°C", "90°C", "80°C", "70°C"], answer: "100°C"},
    {question: "Which is the fastest land animal?", options: ["Lion", "Cheetah", "Horse", "Tiger"], answer: "Cheetah"},
    {question: "How many continents are there?", options: ["5", "6", "7", "8"], answer: "7"},
    {question: "Which gas do plants absorb?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], answer: "Carbon Dioxide"},
    {question: "What is H2O?", options: ["Hydrogen", "Water", "Oxygen", "Salt"], answer: "Water"},
    {question: "Who wrote 'Romeo and Juliet'?", options: ["William Shakespeare", "Charles Dickens", "J.K. Rowling", "Leo Tolstoy"], answer: "William Shakespeare"},
    {question: "Fastest bird in the world?", options: ["Peregrine Falcon", "Eagle", "Hawk", "Sparrow"], answer: "Peregrine Falcon"},
    {question: "What color is chlorophyll?", options: ["Blue", "Red", "Green", "Yellow"], answer: "Green"},
    {question: "Which planet has rings?", options: ["Earth", "Mars", "Jupiter", "Saturn"], answer: "Saturn"},
    {question: "Who invented the telephone?", options: ["Alexander Graham Bell", "Thomas Edison", "Nikola Tesla", "Guglielmo Marconi"], answer: "Alexander Graham Bell"},
    {question: "Largest mammal?", options: ["Elephant", "Blue Whale", "Giraffe", "Shark"], answer: "Blue Whale"},
    {question: "What is 25 × 4?", options: ["50", "75", "100", "125"], answer: "100"},
    {question: "Primary colors?", options: ["Red, Green, Blue", "Yellow, Pink, Orange", "Blue, White, Black", "Red, Black, Blue"], answer: "Red, Green, Blue"},
    {question: "Which is a scripting language?", options: ["C++", "C", "JavaScript", "Java"], answer: "JavaScript"},
    {question: "HTML element for line break?", options: ["<lb>", "<break>", "<br>", "<newline>"], answer: "<br>"},
    {question: "CSS property to change text color?", options: ["color", "font-color", "text-color", "style"], answer: "color"},
    {question: "What does URL stand for?", options: ["Uniform Resource Locator", "Universal Resource Locator", "Uniform Retrieval Locator", "Universal Retrieval Locator"], answer: "Uniform Resource Locator"},
    {question: "Largest desert in the world?", options: ["Sahara", "Arabian", "Gobi", "Kalahari"], answer: "Sahara"}
];

// ===== App State =====
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let correctAnswers = 0;
let username = '';
let selectedAnswerIndex = null;
let isAnswerSelected = false;

// ===== DOM Elements =====
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');
const usernameForm = document.getElementById('usernameForm');
const usernameInput = document.getElementById('usernameInput');
const usernameDisplay = document.getElementById('usernameDisplay');
const avatar = document.getElementById('avatar');
const currentScore = document.getElementById('currentScore');
const questionCounter = document.getElementById('questionCounter');
const progressFill = document.getElementById('progressFill');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const resultUsername = document.getElementById('resultUsername');
const resultScore = document.getElementById('resultScore');
const resultCorrect = document.getElementById('resultCorrect');
const resultAccuracy = document.getElementById('resultAccuracy');
const chartFill = document.getElementById('chartFill');
const restartBtn = document.getElementById('restartBtn');
const highScoreDisplay = document.getElementById('highScoreDisplay');
const highScoreResult = document.getElementById('highScoreResult');
const highScoreValue = document.getElementById('highScoreValue');
const performanceBadge = document.getElementById('performanceBadge');
const performanceEmoji = document.getElementById('performanceEmoji');
const performanceMessage = document.getElementById('performanceMessage');

// ===== Sound Effects =====
const clickSound = document.getElementById('clickSound');
const hoverSound = document.getElementById('hoverSound');
const notificationSound = document.getElementById('notificationSound');

// Play sound with error handling
function playSound(soundElement) {
    try {
        soundElement.currentTime = 0;
        soundElement.play().catch(() => {}); // Ignore autoplay errors
    } catch (e) {}
}

// ===== Particles Canvas =====
function initParticles() {
    const canvas = document.getElementById('particlesCanvas');
    const ctx = canvas.getContext('2d');
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    const particles = [];
    const particleCount = 50;
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 2 - 1;
            this.speedY = Math.random() * 2 - 1;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }
        
        draw() {
            ctx.fillStyle = `rgba(0, 255, 240, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// ===== Floating Bubbles =====
function initBubbles() {
    const container = document.getElementById('bubblesContainer');
    
    function createBubble() {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        const size = Math.random() * 20 + 10;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${Math.random() * 100}%`;
        bubble.style.animationDuration = `${Math.random() * 5 + 8}s`;
        bubble.style.animationDelay = `${Math.random() * 2}s`;
        container.appendChild(bubble);
        
        setTimeout(() => {
            bubble.remove();
        }, 12000);
    }
    
    // Create bubbles periodically
    setInterval(createBubble, 2000);
    // Create initial bubbles
    for (let i = 0; i < 5; i++) {
        setTimeout(createBubble, i * 400);
    }
}

// ===== Theme Toggle =====
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const body = document.body;
    
    // Load saved theme
    const savedTheme = localStorage.getItem('quizTheme') || 'light';
    body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('quizTheme', newTheme);
        updateThemeIcon(newTheme);
        playSound(clickSound);
    });
    
    function updateThemeIcon(theme) {
        themeIcon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// ===== Scroll Animations (Intersection Observer) =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all glass cards
    document.querySelectorAll('.glass-card').forEach(card => {
        observer.observe(card);
    });
}

// ===== Add Sound Effects to Buttons =====
function initSoundEffects() {
    // Click sounds
    document.querySelectorAll('button, a').forEach(el => {
        el.addEventListener('click', () => playSound(clickSound));
        el.addEventListener('mouseenter', () => {
            if (el.tagName === 'BUTTON' || el.tagName === 'A') {
                playSound(hoverSound);
            }
        });
    });
}

// ===== Initialize App =====
function init() {
    // Initialize new features
    initParticles();
    initBubbles();
    initThemeToggle();
    initScrollAnimations();
    initSoundEffects();
    
    // Load username from localStorage
    const savedUsername = localStorage.getItem('quizUsername');
    if (savedUsername) {
        usernameInput.value = savedUsername;
    }

    // Load and display high score
    displayHighScore();

    // Event listeners
    usernameForm.addEventListener('submit', handleStartQuiz);
    restartBtn.addEventListener('click', handleRestart);
}

// ===== High Score Management =====
function getHighScore() {
    return parseInt(localStorage.getItem('quizHighScore') || '0');
}

function setHighScore(newScore) {
    localStorage.setItem('quizHighScore', newScore.toString());
}

function displayHighScore() {
    const highScore = getHighScore();
    if (highScore > 0) {
        highScoreDisplay.innerHTML = `<i class="fas fa-crown"></i> High Score: ${highScore}`;
        highScoreDisplay.classList.add('show');
    }
}

// ===== Start Quiz =====
function handleStartQuiz(e) {
    e.preventDefault();
    
    const inputUsername = usernameInput.value.trim();
    
    if (!inputUsername) {
        alert('Please enter your name to start the quiz!');
        usernameInput.focus();
        return;
    }

    username = inputUsername;
    localStorage.setItem('quizUsername', username);

    // Select 10 random unique questions
    currentQuestions = getRandomQuestions(10);
    currentQuestionIndex = 0;
    score = 0;
    correctAnswers = 0;
    selectedAnswerIndex = null;
    isAnswerSelected = false;

    // Update UI
    usernameDisplay.textContent = username;
    // Avatar already has icon, just update if needed
    if (!avatar.querySelector('i')) {
        avatar.innerHTML = '<i class="fas fa-user"></i>';
    }
    currentScore.textContent = '0';
    
    // Play notification sound
    playSound(notificationSound);

    // Switch to quiz screen
    showScreen('quiz');
    loadQuestion();
}

// ===== Get Random Questions =====
function getRandomQuestions(count) {
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

// ===== Load Question =====
function loadQuestion() {
    if (currentQuestionIndex >= currentQuestions.length) {
        showResults();
        return;
    }

    const question = currentQuestions[currentQuestionIndex];
    isAnswerSelected = false;
    selectedAnswerIndex = null;

    // Update progress
    const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;
    progressFill.style.width = `${progress}%`;

    // Display question
    questionText.textContent = question.question;

    // Shuffle options and find correct answer index
    const shuffledOptions = shuffleArray([...question.options]);
    const correctAnswerIndex = shuffledOptions.indexOf(question.answer);

    // Create option buttons
    optionsContainer.innerHTML = '';
    shuffledOptions.forEach((option, index) => {
        const optionBtn = createOptionButton(option, index, index === correctAnswerIndex);
        optionsContainer.appendChild(optionBtn);
    });
}

// ===== Shuffle Array =====
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// ===== Create Option Button =====
function createOptionButton(optionText, index, isCorrect) {
    const option = document.createElement('button');
    option.className = 'option';
    option.type = 'button';
    option.dataset.index = index;
    option.dataset.isCorrect = isCorrect;

    const letter = document.createElement('span');
    letter.className = 'option-letter';
    letter.textContent = String.fromCharCode(65 + index); // A, B, C, D

    const text = document.createElement('span');
    text.className = 'option-text';
    text.textContent = optionText;

    option.appendChild(letter);
    option.appendChild(text);

    option.addEventListener('click', () => handleAnswerSelect(option, isCorrect));

    return option;
}

// ===== Handle Answer Selection =====
function handleAnswerSelect(optionElement, isCorrect) {
    if (isAnswerSelected) return;

    isAnswerSelected = true;
    selectedAnswerIndex = parseInt(optionElement.dataset.index);

    // Disable all options
    const allOptions = optionsContainer.querySelectorAll('.option');
    allOptions.forEach(opt => opt.disabled = true);

    // Add icon
    const icon = document.createElement('span');
    icon.className = 'option-icon';
    icon.textContent = isCorrect ? '✓' : '✗';
    optionElement.appendChild(icon);

    // Apply animation
    if (isCorrect) {
        optionElement.classList.add('correct');
        score += 10;
        correctAnswers++;
        currentScore.textContent = score;
        playSound(notificationSound);
    } else {
        optionElement.classList.add('incorrect');
        // Show correct answer
        allOptions.forEach(opt => {
            if (opt.dataset.isCorrect === 'true') {
                opt.classList.add('show-correct');
                const checkIcon = document.createElement('span');
                checkIcon.className = 'option-icon';
                checkIcon.textContent = '✓';
                opt.appendChild(checkIcon);
            }
        });
    }

    // Move to next question after delay
    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
    }, 1500);
}

// ===== Show Results =====
function showResults() {
    const accuracy = Math.round((correctAnswers / currentQuestions.length) * 100);
    
    // Update result values
    resultUsername.textContent = username;
    resultScore.textContent = `${score} points`;
    resultCorrect.textContent = `${correctAnswers} / ${currentQuestions.length}`;
    resultAccuracy.textContent = `${accuracy}%`;
    
    // Update chart
    chartFill.style.width = `${accuracy}%`;
    chartFill.textContent = `${accuracy}%`;

    // Performance message
    let emojiIcon, message;
    if (accuracy >= 90) {
        emojiIcon = '<i class="fas fa-trophy"></i>';
        message = 'Outstanding!';
    } else if (accuracy >= 70) {
        emojiIcon = '<i class="fas fa-star"></i>';
        message = 'Great Job!';
    } else if (accuracy >= 50) {
        emojiIcon = '<i class="fas fa-thumbs-up"></i>';
        message = 'Good Effort!';
    } else {
        emojiIcon = '<i class="fas fa-dumbbell"></i>';
        message = 'Keep Practicing!';
    }
    performanceEmoji.innerHTML = emojiIcon;
    performanceMessage.textContent = message;
    
    // Play notification sound
    playSound(notificationSound);

    // Check for high score
    const highScore = getHighScore();
    if (score > highScore) {
        setHighScore(score);
        highScoreResult.style.display = 'flex';
        highScoreValue.textContent = `${score} points`;
    } else if (highScore > 0) {
        highScoreResult.style.display = 'flex';
        highScoreValue.textContent = `${highScore} points`;
    }

    showScreen('results');
}

// ===== Restart Quiz =====
function handleRestart() {
    // Reset state
    currentQuestions = [];
    currentQuestionIndex = 0;
    score = 0;
    correctAnswers = 0;
    selectedAnswerIndex = null;
    isAnswerSelected = false;

    // Keep username, go back to start screen
    showScreen('start');
    usernameInput.focus();
}

// ===== Screen Management =====
function showScreen(screenName) {
    startScreen.classList.remove('active');
    quizScreen.classList.remove('active');
    resultsScreen.classList.remove('active');

    switch(screenName) {
        case 'start':
            startScreen.classList.add('active');
            break;
        case 'quiz':
            quizScreen.classList.add('active');
            break;
        case 'results':
            resultsScreen.classList.add('active');
            break;
    }
}

// ===== Initialize on Load =====
document.addEventListener('DOMContentLoaded', init);

