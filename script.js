// Sayı Tahmini Oyunu
let targetNumber;
let guessCount = 0;
let bestScore = localStorage.getItem('bestScore') || null;

// Quiz Oyunu
let currentQuestionIndex = 0;
let quizScore = 0;
let questions = [];

// Quiz Soruları
const quizData = [
    {
        question: "Türkiye'nin başkenti neresidir?",
        options: ["İstanbul", "Ankara", "İzmir", "Bursa"],
        correct: 1
    },
    {
        question: "Dünyanın en büyük okyanusu hangisidir?",
        options: ["Atlantik Okyanusu", "Hint Okyanusu", "Pasifik Okyanusu", "Arktik Okyanusu"],
        correct: 2
    },
    {
        question: "Python programlama dilinin yaratıcısı kimdir?",
        options: ["Guido van Rossum", "James Gosling", "Brendan Eich", "Dennis Ritchie"],
        correct: 0
    },
    {
        question: "Hangi gezegen Güneş'e en yakındır?",
        options: ["Venüs", "Merkür", "Mars", "Dünya"],
        correct: 1
    },
    {
        question: "İstanbul Boğazı hangi iki denizi birleştirir?",
        options: ["Akdeniz - Ege", "Karadeniz - Marmara", "Ege - Marmara", "Akdeniz - Karadeniz"],
        correct: 1
    },
    {
        question: "Hangi elementin sembolü 'Au'dur?",
        options: ["Gümüş", "Altın", "Bakır", "Platin"],
        correct: 1
    },
    {
        question: "Dünyanın en yüksek dağı hangisidir?",
        options: ["K2", "Everest", "Kangchenjunga", "Lhotse"],
        correct: 1
    },
    {
        question: "Hangi yıl İstanbul fethedilmiştir?",
        options: ["1451", "1453", "1455", "1457"],
        correct: 1
    },
    {
        question: "JavaScript hangi yıl oluşturulmuştur?",
        options: ["1993", "1995", "1997", "1999"],
        correct: 1
    },
    {
        question: "Hangi renk kırmızı ve mavinin karışımıdır?",
        options: ["Yeşil", "Turuncu", "Mor", "Sarı"],
        correct: 2
    }
];

// DOM Elementleri
const numberGameBtn = document.getElementById('numberGameBtn');
const quizGameBtn = document.getElementById('quizGameBtn');
const numberGame = document.getElementById('numberGame');
const quizGame = document.getElementById('quizGame');
const numberInput = document.getElementById('numberInput');
const guessBtn = document.getElementById('guessBtn');
const numberFeedback = document.getElementById('numberFeedback');
const numberHistory = document.getElementById('numberHistory');
const guessCountEl = document.getElementById('guessCount');
const bestScoreEl = document.getElementById('bestScore');
const restartNumberBtn = document.getElementById('restartNumberBtn');
const questionText = document.getElementById('questionText');
const quizOptions = document.getElementById('quizOptions');
const quizFeedback = document.getElementById('quizFeedback');
const questionNumberEl = document.getElementById('questionNumber');
const totalQuestionsEl = document.getElementById('totalQuestions');
const quizScoreEl = document.getElementById('quizScore');
const restartQuizBtn = document.getElementById('restartQuizBtn');

// Oyun Seçimi
numberGameBtn.addEventListener('click', () => {
    numberGame.classList.remove('hidden');
    quizGame.classList.add('hidden');
    startNumberGame();
});

quizGameBtn.addEventListener('click', () => {
    quizGame.classList.remove('hidden');
    numberGame.classList.add('hidden');
    startQuizGame();
});

// Sayı Tahmini Oyunu Fonksiyonları
function startNumberGame() {
    targetNumber = Math.floor(Math.random() * 100) + 1;
    guessCount = 0;
    guessCountEl.textContent = guessCount;
    numberFeedback.textContent = '';
    numberFeedback.className = 'feedback';
    numberHistory.innerHTML = '';
    numberInput.value = '';
    numberInput.disabled = false;
    guessBtn.disabled = false;
    
    if (bestScore) {
        bestScoreEl.textContent = bestScore;
    } else {
        bestScoreEl.textContent = '-';
    }
}

function makeGuess() {
    const guess = parseInt(numberInput.value);
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
        numberFeedback.textContent = 'Lütfen 1 ile 100 arasında geçerli bir sayı girin!';
        numberFeedback.className = 'feedback error';
        return;
    }
    
    guessCount++;
    guessCountEl.textContent = guessCount;
    
    let feedbackText = '';
    let feedbackClass = '';
    let historyClass = '';
    
    if (guess === targetNumber) {
        feedbackText = `🎉 Tebrikler! ${guessCount} tahminde doğru sayıyı buldunuz!`;
        feedbackClass = 'success';
        historyClass = 'correct';
        numberInput.disabled = true;
        guessBtn.disabled = true;
        
        // En iyi skoru güncelle
        if (!bestScore || guessCount < bestScore) {
            bestScore = guessCount;
            localStorage.setItem('bestScore', bestScore);
            bestScoreEl.textContent = bestScore;
        }
    } else if (guess > targetNumber) {
        feedbackText = '📈 Çok yüksek! Daha küçük bir sayı dene.';
        feedbackClass = 'info';
        historyClass = 'high';
    } else {
        feedbackText = '📉 Çok düşük! Daha büyük bir sayı dene.';
        feedbackClass = 'info';
        historyClass = 'low';
    }
    
    numberFeedback.textContent = feedbackText;
    numberFeedback.className = `feedback ${feedbackClass}`;
    
    // Geçmişe ekle
    const historyItem = document.createElement('div');
    historyItem.className = `history-item ${historyClass}`;
    historyItem.innerHTML = `
        <span>Tahmin: <strong>${guess}</strong></span>
        <span>${guess > targetNumber ? '⬆️ Yüksek' : guess < targetNumber ? '⬇️ Düşük' : '✅ Doğru!'}</span>
    `;
    numberHistory.insertBefore(historyItem, numberHistory.firstChild);
    
    numberInput.value = '';
    numberInput.focus();
}

guessBtn.addEventListener('click', makeGuess);
numberInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        makeGuess();
    }
});

restartNumberBtn.addEventListener('click', startNumberGame);

// Quiz Oyunu Fonksiyonları
function startQuizGame() {
    questions = [...quizData].sort(() => Math.random() - 0.5).slice(0, 5);
    currentQuestionIndex = 0;
    quizScore = 0;
    quizScoreEl.textContent = quizScore;
    totalQuestionsEl.textContent = questions.length;
    showQuestion();
}

function showQuestion() {
    if (currentQuestionIndex >= questions.length) {
        showQuizResult();
        return;
    }
    
    const question = questions[currentQuestionIndex];
    questionNumberEl.textContent = currentQuestionIndex + 1;
    questionText.textContent = question.question;
    quizOptions.innerHTML = '';
    quizFeedback.textContent = '';
    quizFeedback.className = 'feedback';
    
    question.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'quiz-option';
        optionBtn.textContent = option;
        optionBtn.addEventListener('click', () => selectAnswer(index, question.correct));
        quizOptions.appendChild(optionBtn);
    });
}

function selectAnswer(selectedIndex, correctIndex) {
    const options = document.querySelectorAll('.quiz-option');
    options.forEach(btn => {
        btn.classList.add('disabled');
        btn.disabled = true;
    });
    
    if (selectedIndex === correctIndex) {
        options[selectedIndex].classList.add('correct');
        quizScore++;
        quizScoreEl.textContent = quizScore;
        quizFeedback.textContent = '✅ Doğru cevap!';
        quizFeedback.className = 'feedback success';
    } else {
        options[selectedIndex].classList.add('wrong');
        options[correctIndex].classList.add('correct');
        quizFeedback.textContent = '❌ Yanlış cevap!';
        quizFeedback.className = 'feedback error';
    }
    
    setTimeout(() => {
        currentQuestionIndex++;
        showQuestion();
    }, 1500);
}

function showQuizResult() {
    questionText.textContent = 'Quiz Tamamlandı!';
    quizOptions.innerHTML = '';
    
    const percentage = Math.round((quizScore / questions.length) * 100);
    let message = '';
    let messageClass = '';
    
    if (percentage === 100) {
        message = `🎉 Mükemmel! Tüm soruları doğru cevapladınız! (${quizScore}/${questions.length})`;
        messageClass = 'success';
    } else if (percentage >= 70) {
        message = `👍 İyi iş! ${quizScore}/${questions.length} soru doğru (${percentage}%)`;
        messageClass = 'success';
    } else if (percentage >= 50) {
        message = `😊 Fena değil! ${quizScore}/${questions.length} soru doğru (${percentage}%)`;
        messageClass = 'info';
    } else {
        message = `💪 Daha iyisini yapabilirsiniz! ${quizScore}/${questions.length} soru doğru (${percentage}%)`;
        messageClass = 'error';
    }
    
    quizFeedback.textContent = message;
    quizFeedback.className = `feedback ${messageClass}`;
}

restartQuizBtn.addEventListener('click', startQuizGame);

// Sayfa yüklendiğinde
window.addEventListener('load', () => {
    if (bestScore) {
        bestScoreEl.textContent = bestScore;
    }
});

