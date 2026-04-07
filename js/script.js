// QUIZ GAME APPLICATION
// Features: Single Select | Multi-Select | Fill in Blanks | True/False

const quizData = [
    // SINGLE SELECT (Multiple Choice) Questions
    {
        type: "single",
        typeName: "Single Select",
        question: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        correct: ["Paris"],
        explanation: "Paris is the capital and most populous city of France."
    },
    {
        type: "single",
        typeName: "Single Select",
        question: "Which planet is known as the Red Planet?",
        options: ["Mars", "Jupiter", "Venus", "Saturn"],
        correct: ["Mars"],
        explanation: "Mars appears red due to iron oxide (rust) on its surface."
    },
    
    // MULTI-SELECT Questions (More than one correct answer)
    {
        type: "multi",
        typeName: "Multi-Select",
        question: "Which of the following are programming languages? (Select all that apply)",
        options: ["Python", "HTML", "JavaScript", "CSS", "Java"],
        correct: ["Python", "JavaScript", "Java"],
        explanation: "Python, JavaScript, and Java are programming languages. HTML and CSS are markup/styling languages."
    },
    {
        type: "multi",
        typeName: "Multi-Select",
        question: "Which animals are mammals? (Select all that apply)",
        options: ["Dog", "Penguin", "Whale", "Snake", "Elephant"],
        correct: ["Dog", "Whale", "Elephant"],
        explanation: "Dogs, whales, and elephants are mammals. Penguins are birds, snakes are reptiles."
    },
    {
        type: "multi",
        typeName: "Multi-Select",
        question: "Which are primary colors? (Select all that apply)",
        options: ["Red", "Green", "Blue", "Yellow", "Purple"],
        correct: ["Red", "Blue", "Yellow"],
        explanation: "Red, Blue, and Yellow are primary colors in traditional color theory."
    },
    
    // TRUE/FALSE Questions
    {
        type: "truefalse",
        typeName: "True or False",
        question: "The Great Wall of China is visible from space with the naked eye.",
        correct: ["False"],
        explanation: "This is a common myth - the Great Wall is not visible from space without aid."
    },
    {
        type: "truefalse",
        typeName: "True or False",
        question: "Water boils at 100°C (212°F) at sea level.",
        correct: ["True"],
        explanation: "At standard atmospheric pressure, water boils at 100°C."
    },
    {
        type: "truefalse",
        typeName: "True or False",
        question: "Shakespeare invented the word 'bedroom'.",
        correct: ["False"],
        explanation: "The word 'bedroom' was actually first recorded in the 14th century, before Shakespeare."
    },
    
    // FILL IN THE BLANKS Questions
    {
        type: "fill",
        typeName: "Fill in the Blank",
        question: "The largest ocean on Earth is the __________ Ocean.",
        correct: ["Pacific", "pacific", "Pacific Ocean", "pacific ocean"],
        explanation: "The Pacific Ocean is the largest and deepest ocean, covering about 63.8 million square miles.",
        hint: "Starts with 'P' - touches Asia, Australia, and Americas"
    },
    {
        type: "fill",
        typeName: "Fill in the Blank",
        question: "The process of plants making food using sunlight is called __________.",
        correct: ["Photosynthesis", "photosynthesis", "PHOTOSYNTHESIS"],
        explanation: "Photosynthesis converts light energy into chemical energy in plants.",
        hint: "Combines 'photo' (light) and 'synthesis' (to make)"
    },
    {
        type: "fill",
        typeName: "Fill in the Blank",
        question: "The chemical symbol for Gold is __________.",
        correct: ["Au", "au", "AU"],
        explanation: "Au comes from the Latin word 'aurum' meaning gold.",
        hint: "Two letters - starts with 'A'"
    },
    {
        type: "single",
        typeName: "Single Select",
        question: "Which programming language is primarily used for web development?",
        options: ["Python", "Java", "JavaScript", "C++"],
        correct: ["JavaScript"],
        explanation: "JavaScript is the primary language for client-side web development."
    }
];

class QuizGame {
    constructor() {
        this.questions = quizData;
        this.currentIndex = 0;
        this.userAnswers = new Array(this.questions.length).fill(null);
        this.score = 0;
        this.totalQuestions = this.questions.length;
        
        // DOM Elements
        this.startScreen = document.getElementById('startScreen');
        this.quizScreen = document.getElementById('quizScreen');
        this.resultScreen = document.getElementById('resultScreen');
        this.questionContainer = document.getElementById('questionContainer');
        this.currentQuestionSpan = document.getElementById('currentQuestion');
        this.totalQuestionsSpan = document.getElementById('totalQuestions');
        this.currentScoreSpan = document.getElementById('currentScore');
        this.progressFill = document.getElementById('progressFill');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.submitBtn = document.getElementById('submitBtn');
        this.questionTypeBadge = document.getElementById('questionTypeBadge');
        
        // Event Listeners
        document.getElementById('startBtn').addEventListener('click', () => this.startQuiz());
        this.prevBtn.addEventListener('click', () => this.previousQuestion());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        document.getElementById('submitBtn').addEventListener('click', () => this.submitQuiz());
        document.getElementById('restartBtn').addEventListener('click', () => this.restartQuiz());
        document.getElementById('reviewBtn').addEventListener('click', () => this.toggleReview());
        
        this.totalQuestionsSpan.textContent = this.totalQuestions;
    }
    
    startQuiz() {
        this.startScreen.classList.remove('active');
        this.quizScreen.classList.add('active');
        this.currentIndex = 0;
        this.userAnswers.fill(null);
        this.loadQuestion();
        this.updateProgress();
    }
    
    loadQuestion() {
        const question = this.questions[this.currentIndex];
        this.currentQuestionSpan.textContent = this.currentIndex + 1;
        
        this.questionTypeBadge.className = `question-type-badge ${question.type}`;
        this.questionTypeBadge.innerHTML = `<i class="fas ${this.getTypeIcon(question.type)}"></i> ${question.typeName}`;
        
        let html = `<div class="question-text">${this.currentIndex + 1}. ${question.question}</div>`;
        
        switch(question.type) {
            case 'single':
                html += this.renderSingleSelect(question);
                break;
            case 'multi':
                html += this.renderMultiSelect(question);
                break;
            case 'truefalse':
                html += this.renderTrueFalse(question);
                break;
            case 'fill':
                html += this.renderFillBlank(question);
                break;
        }
        
        this.questionContainer.innerHTML = html;
        this.attachEventListeners();
        this.updateNavButtons();
    }
    
    getTypeIcon(type) {
        const icons = {
            single: 'fa-dot-circle',
            multi: 'fa-check-double',
            truefalse: 'fa-balance-scale',
            fill: 'fa-keyboard'
        };
        return icons[type] || 'fa-question';
    }
    
    renderSingleSelect(question) {
        let html = '<div class="options-list">';
        const letters = ['A', 'B', 'C', 'D'];
        const savedAnswer = this.userAnswers[this.currentIndex];
        
        question.options.forEach((option, idx) => {
            const isSelected = savedAnswer === option;
            html += `
                <div class="option ${isSelected ? 'selected' : ''}" data-value="${option.replace(/"/g, '&quot;')}">
                    <div class="option-letter">${letters[idx]}</div>
                    <div class="option-text">${option}</div>
                </div>
            `;
        });
        html += '</div>';
        return html;
    }
    
    renderMultiSelect(question) {
        let html = '<div class="options-list"><p class="hint-text"><i class="fas fa-info-circle"></i> Select ALL correct options</p>';
        const letters = ['A', 'B', 'C', 'D', 'E'];
        const savedAnswers = this.userAnswers[this.currentIndex] || [];
        
        question.options.forEach((option, idx) => {
            const isSelected = savedAnswers.includes(option);
            html += `
                <div class="multi-option ${isSelected ? 'selected' : ''}" data-value="${option.replace(/"/g, '&quot;')}">
                    <div class="checkbox-icon"></div>
                    <div class="option-letter">${letters[idx]}</div>
                    <div class="option-text">${option}</div>
                </div>
            `;
        });
        html += '</div>';
        return html;
    }
    
    renderTrueFalse(question) {
        const savedAnswer = this.userAnswers[this.currentIndex];
        return `
            <div class="truefalse-options">
                <div class="tf-option ${savedAnswer === 'True' ? 'selected' : ''}" data-value="True">✓ True</div>
                <div class="tf-option ${savedAnswer === 'False' ? 'selected' : ''}" data-value="False">✗ False</div>
            </div>
        `;
    }
    
    renderFillBlank(question) {
        const savedAnswer = this.userAnswers[this.currentIndex] || '';
        let hintHtml = question.hint ? `<div class="hint-text"><i class="fas fa-lightbulb"></i> Hint: ${question.hint}</div>` : '';
        return `
            <input type="text" class="fill-blank-input" placeholder="Type your answer here..." value="${savedAnswer.replace(/"/g, '&quot;')}">
            ${hintHtml}
        `;
    }
    
    attachEventListeners() {
        const question = this.questions[this.currentIndex];
        
        if (question.type === 'single') {
            document.querySelectorAll('.option').forEach(option => {
                option.addEventListener('click', () => {
                    const value = option.dataset.value;
                    this.userAnswers[this.currentIndex] = value;
                    this.loadQuestion();
                    this.updateCurrentScore();
                });
            });
        } else if (question.type === 'multi') {
            document.querySelectorAll('.multi-option').forEach(option => {
                option.addEventListener('click', () => {
                    const value = option.dataset.value;
                    let currentAnswers = this.userAnswers[this.currentIndex] || [];
                    
                    if (currentAnswers.includes(value)) {
                        currentAnswers = currentAnswers.filter(v => v !== value);
                    } else {
                        currentAnswers.push(value);
                    }
                    
                    this.userAnswers[this.currentIndex] = currentAnswers;
                    this.loadQuestion();
                    this.updateCurrentScore();
                });
            });
        } else if (question.type === 'truefalse') {
            document.querySelectorAll('.tf-option').forEach(option => {
                option.addEventListener('click', () => {
                    const value = option.dataset.value;
                    this.userAnswers[this.currentIndex] = value;
                    this.loadQuestion();
                    this.updateCurrentScore();
                });
            });
        } else if (question.type === 'fill') {
            const input = document.querySelector('.fill-blank-input');
            input.addEventListener('input', (e) => {
                this.userAnswers[this.currentIndex] = e.target.value;
                this.updateCurrentScore();
            });
        }
    }
    
    isAnswerCorrect(index) {
        const question = this.questions[index];
        const userAnswer = this.userAnswers[index];
        
        if (!userAnswer) return false;
        
        if (question.type === 'fill') {
            const userAnswerLower = userAnswer.toLowerCase().trim();
            return question.correct.some(correct => 
                correct.toLowerCase().trim() === userAnswerLower
            );
        } else if (question.type === 'multi') {
            if (!Array.isArray(userAnswer)) return false;
            const sortedUser = [...userAnswer].sort();
            const sortedCorrect = [...question.correct].sort();
            return sortedUser.length === sortedCorrect.length && 
                   sortedUser.every((val, idx) => val === sortedCorrect[idx]);
        } else {
            return userAnswer === question.correct[0];
        }
    }
    
    updateCurrentScore() {
        let tempScore = 0;
        for (let i = 0; i <= this.currentIndex; i++) {
            if (this.isAnswerCorrect(i)) {
                tempScore += 10;
            }
        }
        this.currentScoreSpan.textContent = tempScore;
    }
    
    previousQuestion() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.loadQuestion();
            this.updateProgress();
        }
    }
    
    nextQuestion() {
        if (this.currentIndex < this.totalQuestions - 1) {
            this.currentIndex++;
            this.loadQuestion();
            this.updateProgress();
        }
    }
    
    updateProgress() {
        const progress = ((this.currentIndex + 1) / this.totalQuestions) * 100;
        this.progressFill.style.width = `${progress}%`;
        
        if (this.currentIndex === this.totalQuestions - 1) {
            this.nextBtn.style.display = 'none';
            this.submitBtn.style.display = 'flex';
        } else {
            this.nextBtn.style.display = 'flex';
            this.submitBtn.style.display = 'none';
        }
        
        this.updateCurrentScore();
    }
    
    updateNavButtons() {
        this.prevBtn.disabled = this.currentIndex === 0;
    }
    
    submitQuiz() {
        let correctCount = 0;
        
        for (let i = 0; i < this.totalQuestions; i++) {
            if (this.isAnswerCorrect(i)) {
                correctCount++;
            }
        }
        
        this.score = correctCount * 10;
        const percentage = (correctCount / this.totalQuestions) * 100;
        
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('correctCount').textContent = correctCount;
        document.getElementById('incorrectCount').textContent = this.totalQuestions - correctCount;
        document.getElementById('percentage').textContent = Math.round(percentage);
        document.getElementById('totalScore').textContent = this.totalQuestions * 10;
        
        let message = '';
        if (percentage >= 90) message = "✅ Excellent! You're a genius!";
        else if (percentage >= 70) message = '🎉 Great job! You did very well!';
        else if (percentage >= 50) message = '😊 Good effort! Keep practicing.';
        else message = '📚 Keep learning! Try again to improve!';
        
        document.getElementById('scoreMessage').textContent = message;
        
        // Switch to result screen
        this.quizScreen.classList.remove('active');
        this.resultScreen.classList.add('active');
        
        // Clear review container
        document.getElementById('reviewContainer').style.display = 'none';
        document.getElementById('reviewContainer').innerHTML = '';
    }
    
    toggleReview() {
        const reviewContainer = document.getElementById('reviewContainer');
        
        if (reviewContainer.style.display === 'none') {
            this.showReview();
            reviewContainer.style.display = 'block';
            document.getElementById('reviewBtn').innerHTML = '<i class="fas fa-eye-slash"></i> Hide Review';
        } else {
            reviewContainer.style.display = 'none';
            document.getElementById('reviewBtn').innerHTML = '<i class="fas fa-eye"></i> Review Answers';
        }
    }
    
    showReview() {
        const reviewContainer = document.getElementById('reviewContainer');
        reviewContainer.innerHTML = '<h3 style="margin-bottom: 15px;">📝 Answer Review</h3>';
        
        for (let i = 0; i < this.totalQuestions; i++) {
            const question = this.questions[i];
            const userAnswer = this.userAnswers[i] || 'Not answered';
            const isCorrect = this.isAnswerCorrect(i);
            
            const reviewItem = document.createElement('div');
            reviewItem.className = `review-item ${isCorrect ? 'correct' : 'incorrect'}`;
            
            let displayAnswer = userAnswer;
            if (question.type === 'fill' && userAnswer !== 'Not answered') {
                displayAnswer = `"${userAnswer}"`;
            }
            if (question.type === 'multi' && Array.isArray(userAnswer)) {
                displayAnswer = userAnswer.join(', ');
            }
            
            reviewItem.innerHTML = `
                <div class="review-question">${i + 1}. ${question.question}</div>
                <div class="review-answer">Your answer: ${displayAnswer}</div>
                <div class="review-answer">Correct answer: ${Array.isArray(question.correct) ? question.correct.join(', ') : question.correct}</div>
                <div class="review-correct">
                    <i class="fas ${isCorrect ? 'fa-check-circle' : 'fa-times-circle'}"></i>
                    ${isCorrect ? 'Correct!' : 'Incorrect'}
                </div>
                <div style="font-size: 0.8rem; color: #6b7280; margin-top: 5px;">
                    📖 ${question.explanation}
                </div>
            `;
            
            reviewContainer.appendChild(reviewItem);
        }
    }
    
    restartQuiz() {
        this.currentIndex = 0;
        this.userAnswers.fill(null);
        this.score = 0;
        this.resultScreen.classList.remove('active');
        this.startQuiz();
    }
}

// Initialize the quiz
document.addEventListener('DOMContentLoaded', () => {
    new QuizGame();
});