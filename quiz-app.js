// Enhanced Quiz Application Logic
class QuizApp {
    constructor() {
        this.currentQuestionIndex = 0;
        this.userAnswers = {};
        this.markedQuestions = new Set();
        this.quizStarted = false;
        this.quizCompleted = false;
        this.dataLoaded = false;
        this.startTime = null;
        this.endTime = null;
        this.timer = null;
        
        // Initialize the app
        this.init();
    }

    async init() {
        this.showWelcomeScreen();
        this.updateProgress();
        
        // Load quiz data from XML
        await this.loadData();
    }

    async loadData() {
        try {
            // Show loading message with modern design
            const welcomeScreen = document.getElementById('welcomeScreen');
            welcomeScreen.innerHTML = `
                <div class="welcome-hero">
                    <div class="welcome-icon">
                        <i class="fas fa-spinner fa-spin"></i>
                    </div>
                    <h2>Loading Quiz Data...</h2>
                    <p class="welcome-description">Please wait while we prepare your ServiceNow CSA quiz questions.</p>
                </div>
            `;
            
            console.log('Starting data load process...');
            const success = await loadQuizData();
            
            if (success && quizData && quizData.length > 0) {
                this.dataLoaded = true;
                console.log(`Data loaded successfully: ${quizData.length} questions`);
                
                // Update total questions display
                const totalQuestionsDisplay = document.getElementById('totalQuestionsDisplay');
                if (totalQuestionsDisplay) {
                    totalQuestionsDisplay.textContent = quizData.length;
                }
                
                // Restore welcome screen content
                this.showWelcomeScreen();
                console.log(`Successfully loaded ${quizData.length} questions`);
            } else {
                console.error('Failed to load data or no questions found');
                this.showDataLoadError();
            }
        } catch (error) {
            console.error('Error in loadData method:', error);
            this.showDataLoadError(error);
        }
    }

    showDataLoadError(error = null) {
        const welcomeScreen = document.getElementById('welcomeScreen');
        const errorDetails = error ? error.message : 'Unknown error occurred';
        
        welcomeScreen.innerHTML = `
            <div class="welcome-hero">
                <div class="welcome-icon" style="background: linear-gradient(135deg, var(--danger-color), #C71E47);">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <h2>Unable to Load Quiz Data</h2>
                <p class="welcome-description">We encountered an issue loading the quiz questions.</p>
            </div>
            
            <div class="quiz-instructions">
                <h3><i class="fas fa-info-circle"></i> Troubleshooting Steps</h3>
                <div class="instruction-list">
                    <div class="instruction-item">
                        <i class="fas fa-server"></i>
                        <span><strong>Recommended:</strong> Use a local HTTP server (see instructions below)</span>
                    </div>
                    <div class="instruction-item">
                        <i class="fas fa-file"></i>
                        <span>Ensure MCQs.xml file is in the same directory as index.html</span>
                    </div>
                    <div class="instruction-item">
                        <i class="fas fa-browser"></i>
                        <span>Try opening in a different browser or check console for errors</span>
                    </div>
                    <div class="instruction-item">
                        <i class="fas fa-shield-alt"></i>
                        <span>Browser security may block local file access</span>
                    </div>
                </div>
            </div>

            <div class="feature-grid" style="margin: 2rem 0;">
                <div class="feature-card">
                    <i class="fas fa-terminal"></i>
                    <h3>Using Python</h3>
                    <p style="font-family: monospace; background: #f8f9fa; padding: 0.5rem; border-radius: 4px; margin-top: 1rem;">python -m http.server 8080</p>
                </div>
                <div class="feature-card">
                    <i class="fas fa-code"></i>
                    <h3>Using Node.js</h3>
                    <p style="font-family: monospace; background: #f8f9fa; padding: 0.5rem; border-radius: 4px; margin-top: 1rem;">npx serve -s .</p>
                </div>
                <div class="feature-card">
                    <i class="fas fa-globe"></i>
                    <h3>Using PHP</h3>
                    <p style="font-family: monospace; background: #f8f9fa; padding: 0.5rem; border-radius: 4px; margin-top: 1rem;">php -S localhost:8080</p>
                </div>
                <div class="feature-card">
                    <i class="fas fa-laptop-code"></i>
                    <h3>Live Server Extension</h3>
                    <p>Use VS Code Live Server extension or similar</p>
                </div>
            </div>

            <div class="start-quiz-section">
                <button class="btn btn-primary" onclick="location.reload()">
                    <i class="fas fa-redo"></i>
                    Try Again
                </button>
                <p class="start-note">After starting a local server, refresh this page</p>
                ${error ? `<p style="color: var(--danger-color); font-size: 0.9rem; margin-top: 1rem;">Error: ${errorDetails}</p>` : ''}
            </div>
        `;
    }

    showWelcomeScreen() {
        const welcomeScreen = document.getElementById('welcomeScreen');
        
        // Only restore content if data is loaded
        if (this.dataLoaded && quizData && quizData.length > 0) {
            welcomeScreen.innerHTML = `
                <div class="welcome-hero">
                    <div class="welcome-icon">
                        <i class="fas fa-graduation-cap"></i>
                    </div>
                    <h2>Ready to Test Your ServiceNow Knowledge?</h2>
                    <p class="welcome-description">Challenge yourself with ${quizData.length} comprehensive questions covering all aspects of the ServiceNow platform.</p>
                </div>
                
                <div class="quiz-features">
                    <div class="feature-grid">
                        <div class="feature-card">
                            <i class="fas fa-brain"></i>
                            <h3>Comprehensive Coverage</h3>
                            <p>Questions covering platform fundamentals, ITSM, security, workflows, and more</p>
                        </div>
                        <div class="feature-card">
                            <i class="fas fa-chart-line"></i>
                            <h3>Track Progress</h3>
                            <p>Monitor your performance with detailed analytics and progress tracking</p>
                        </div>
                        <div class="feature-card">
                            <i class="fas fa-certificate"></i>
                            <h3>CSA Preparation</h3>
                            <p>Designed specifically for ServiceNow CSA certification preparation</p>
                        </div>
                        <div class="feature-card">
                            <i class="fas fa-mobile-alt"></i>
                            <h3>Mobile Friendly</h3>
                            <p>Practice anywhere with our responsive design that works on all devices</p>
                        </div>
                    </div>
                </div>

                <div class="quiz-instructions">
                    <h3><i class="fas fa-info-circle"></i> Instructions</h3>
                    <div class="instruction-list">
                        <div class="instruction-item">
                            <i class="fas fa-check-circle"></i>
                            <span>Some questions may have multiple correct answers</span>
                        </div>
                        <div class="instruction-item">
                            <i class="fas fa-eye"></i>
                            <span>Read each question carefully before answering</span>
                        </div>
                        <div class="instruction-item">
                            <i class="fas fa-arrows-alt-h"></i>
                            <span>Navigate freely between questions using Previous/Next buttons</span>
                        </div>
                        <div class="instruction-item">
                            <i class="fas fa-save"></i>
                            <span>Your answers are automatically saved as you progress</span>
                        </div>
                    </div>
                </div>

                <div class="start-quiz-section">
                    <button class="btn btn-start" onclick="startQuiz()">
                        <i class="fas fa-play"></i>
                        Start Your Journey
                    </button>
                    <p class="start-note">Good luck on your ServiceNow CSA preparation!</p>
                </div>
            `;
        }
        
        // Show/hide appropriate screens
        document.getElementById('welcomeScreen').style.display = 'block';
        document.getElementById('quizScreen').style.display = 'none';
        document.getElementById('resultsScreen').style.display = 'none';
        document.getElementById('reviewScreen').style.display = 'none';
    }

    startQuiz() {
        if (!this.dataLoaded || quizData.length === 0) {
            alert('Quiz data is not loaded yet. Please wait and try again.');
            return;
        }
        
        this.quizStarted = true;
        this.startTime = new Date();
        this.currentQuestionIndex = 0;
        this.userAnswers = {};
        this.markedQuestions = new Set();
        this.quizCompleted = false;
        
        // Start timer
        this.startTimer();
        
        document.getElementById('welcomeScreen').style.display = 'none';
        document.getElementById('quizScreen').style.display = 'block';
        document.getElementById('resultsScreen').style.display = 'none';
        document.getElementById('reviewScreen').style.display = 'none';
        
        this.displayQuestion();
        this.updateProgress();
        this.updateNavigationButtons();
    }

    startTimer() {
        this.timer = setInterval(() => {
            if (this.startTime) {
                const now = new Date();
                const elapsed = Math.floor((now - this.startTime) / 1000);
                const minutes = Math.floor(elapsed / 60);
                const seconds = elapsed % 60;
                
                const timerDisplay = document.getElementById('timerDisplay');
                if (timerDisplay) {
                    timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                }
            }
        }, 1000);
    }

    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        this.endTime = new Date();
    }

    markForReview() {
        if (this.markedQuestions.has(this.currentQuestionIndex)) {
            this.markedQuestions.delete(this.currentQuestionIndex);
            document.getElementById('markBtn').innerHTML = '<i class="fas fa-bookmark"></i> Mark for Review';
        } else {
            this.markedQuestions.add(this.currentQuestionIndex);
            document.getElementById('markBtn').innerHTML = '<i class="fas fa-bookmark"></i> Marked';
        }
    }

    showQuestionOverview() {
        const modal = document.getElementById('overviewModal');
        const grid = document.getElementById('overviewGrid');
        
        // Generate overview grid
        let gridHTML = '';
        for (let i = 0; i < quizData.length; i++) {
            const isAnswered = this.userAnswers.hasOwnProperty(i);
            const isCurrent = i === this.currentQuestionIndex;
            const isMarked = this.markedQuestions.has(i);
            
            let className = 'overview-item';
            if (isCurrent) className += ' current';
            else if (isAnswered) className += ' answered';
            
            gridHTML += `<div class="${className}" onclick="quiz.goToQuestion(${i})" title="Question ${i + 1}${isMarked ? ' (Marked)' : ''}">${i + 1}</div>`;
        }
        
        grid.innerHTML = gridHTML;
        modal.style.display = 'flex';
    }

    closeQuestionOverview() {
        document.getElementById('overviewModal').style.display = 'none';
    }

    goToQuestion(index) {
        this.currentQuestionIndex = index;
        this.displayQuestion();
        this.updateProgress();
        this.updateNavigationButtons();
        this.closeQuestionOverview();
    }

    exportResults() {
        const results = this.calculateResults();
        const totalTime = this.endTime - this.startTime;
        const minutes = Math.floor(totalTime / 60000);
        const seconds = Math.floor((totalTime % 60000) / 1000);
        
        const data = {
            score: results.percentage,
            correct: results.correct,
            incorrect: results.incorrect,
            unanswered: results.unanswered,
            total: quizData.length,
            timeTaken: `${minutes}:${seconds.toString().padStart(2, '0')}`,
            date: new Date().toLocaleDateString()
        };
        
        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `servicenow-quiz-results-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
    }

    filterReview(filter) {
        // Update filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-filter="${filter}"]`).classList.add('active');
        
        // Filter review items
        const reviewQuestions = document.querySelectorAll('.review-question');
        reviewQuestions.forEach((question, index) => {
            const userAnswer = this.userAnswers[index];
            const correctAnswer = quizData[index].answer;
            
            let show = false;
            switch (filter) {
                case 'all':
                    show = true;
                    break;
                case 'correct':
                    show = userAnswer && this.arraysEqual(userAnswer.sort(), correctAnswer.sort());
                    break;
                case 'incorrect':
                    show = userAnswer && !this.arraysEqual(userAnswer.sort(), correctAnswer.sort());
                    break;
                case 'unanswered':
                    show = !userAnswer;
                    break;
            }
            
            question.style.display = show ? 'block' : 'none';
        });
    }

    displayQuestion() {
        const question = quizData[this.currentQuestionIndex];
        const questionText = document.getElementById('questionText');
        const optionsContainer = document.getElementById('optionsContainer');
        
        // Update question number and counter
        const questionNumber = document.getElementById('questionNumber');
        const questionCounter = document.getElementById('questionCounter');
        if (questionNumber) {
            questionNumber.textContent = `Question ${this.currentQuestionIndex + 1}`;
        }
        if (questionCounter) {
            questionCounter.textContent = `${this.currentQuestionIndex + 1} of ${quizData.length}`;
        }
        
        // Set question text
        questionText.textContent = question.text;
        
        // Update question type
        const questionType = document.getElementById('questionType');
        if (questionType) {
            questionType.textContent = question.multipleChoice ? 'Multiple Choice' : 'Single Choice';
        }
        
        // Update mark button
        const markBtn = document.getElementById('markBtn');
        if (markBtn) {
            if (this.markedQuestions.has(this.currentQuestionIndex)) {
                markBtn.innerHTML = '<i class="fas fa-bookmark"></i> Marked';
                markBtn.classList.add('marked');
            } else {
                markBtn.innerHTML = '<i class="fas fa-bookmark"></i> Mark for Review';
                markBtn.classList.remove('marked');
            }
        }
        
        // Clear previous options
        optionsContainer.innerHTML = '';
        
        // Create options
        question.options.forEach(option => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.onclick = () => this.selectOption(option.letter, question.multipleChoice);
            
            // Check if this option was previously selected
            const userAnswer = this.userAnswers[question.id];
            const isSelected = userAnswer && userAnswer.includes(option.letter);
            if (isSelected) {
                optionElement.classList.add('selected');
            }
            
            optionElement.innerHTML = `
                <div class="option-letter">${option.letter}</div>
                <div class="option-text">${option.text}</div>
            `;
            
            optionsContainer.appendChild(optionElement);
        });
    }

    selectOption(letter, isMultipleChoice) {
        const question = quizData[this.currentQuestionIndex];
        
        if (!isMultipleChoice) {
            // Single choice - replace the answer
            this.userAnswers[question.id] = [letter];
        } else {
            // Multiple choice - toggle the answer
            if (!this.userAnswers[question.id]) {
                this.userAnswers[question.id] = [];
            }
            
            const currentAnswers = this.userAnswers[question.id];
            const index = currentAnswers.indexOf(letter);
            
            if (index > -1) {
                currentAnswers.splice(index, 1);
            } else {
                currentAnswers.push(letter);
            }
        }
        
        // Update the display
        this.displayQuestion();
    }

    nextQuestion() {
        if (this.currentQuestionIndex < quizData.length - 1) {
            this.currentQuestionIndex++;
            this.displayQuestion();
            this.updateProgress();
            this.updateNavigationButtons();
        } else {
            this.showSubmitButton();
        }
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.displayQuestion();
            this.updateProgress();
            this.updateNavigationButtons();
        }
    }

    updateProgress() {
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');
        const progressPercentage = document.getElementById('progressPercentage');
        
        if (this.quizStarted && !this.quizCompleted) {
            const progress = ((this.currentQuestionIndex + 1) / quizData.length) * 100;
            progressFill.style.width = `${progress}%`;
            progressText.textContent = `Question ${this.currentQuestionIndex + 1} of ${quizData.length}`;
            if (progressPercentage) {
                progressPercentage.textContent = `${Math.round(progress)}%`;
            }
        } else if (this.quizCompleted) {
            progressFill.style.width = '100%';
            progressText.textContent = 'Quiz Completed';
            if (progressPercentage) {
                progressPercentage.textContent = '100%';
            }
        } else {
            progressFill.style.width = '0%';
            progressText.textContent = 'Quiz Not Started';
            if (progressPercentage) {
                progressPercentage.textContent = '0%';
            }
        }
    }

    updateNavigationButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitBtn');
        
        prevBtn.disabled = this.currentQuestionIndex === 0;
        
        if (this.currentQuestionIndex === quizData.length - 1) {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'inline-block';
        } else {
            nextBtn.style.display = 'inline-block';
            submitBtn.style.display = 'none';
        }
    }

    showSubmitButton() {
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitBtn');
        
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
    }

    submitQuiz() {
        this.quizCompleted = true;
        this.calculateResults();
        this.showResults();
    }

    calculateResults() {
        let correct = 0;
        let incorrect = 0;
        let unanswered = 0;
        
        quizData.forEach(question => {
            const userAnswer = this.userAnswers[question.id];
            
            if (!userAnswer || userAnswer.length === 0) {
                unanswered++;
            } else {
                // Sort arrays for comparison
                const userSorted = [...userAnswer].sort();
                const correctSorted = [...question.correctAnswer].sort();
                
                if (this.arraysEqual(userSorted, correctSorted)) {
                    correct++;
                } else {
                    incorrect++;
                }
            }
        });
        
        this.results = {
            correct,
            incorrect,
            unanswered,
            total: quizData.length,
            percentage: Math.round((correct / quizData.length) * 100)
        };
    }

    arraysEqual(a, b) {
        return a.length === b.length && a.every((val, index) => val === b[index]);
    }

    showResults() {
        this.stopTimer();
        
        document.getElementById('welcomeScreen').style.display = 'none';
        document.getElementById('quizScreen').style.display = 'none';
        document.getElementById('resultsScreen').style.display = 'block';
        document.getElementById('reviewScreen').style.display = 'none';
        
        // Calculate time taken
        const totalTime = this.endTime - this.startTime;
        const minutes = Math.floor(totalTime / 60000);
        const seconds = Math.floor((totalTime % 60000) / 1000);
        const timeString = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        // Update results display
        document.getElementById('scorePercentage').textContent = `${this.results.percentage}%`;
        document.getElementById('correctCount').textContent = this.results.correct;
        document.getElementById('incorrectCount').textContent = this.results.incorrect;
        document.getElementById('unansweredCount').textContent = this.results.unanswered;
        
        // Update performance summary
        const answeredCount = document.getElementById('answeredCount');
        const timeTaken = document.getElementById('timeTaken');
        const avgTime = document.getElementById('avgTime');
        
        if (answeredCount) {
            answeredCount.textContent = `${this.results.correct + this.results.incorrect} of ${this.results.total}`;
        }
        if (timeTaken) {
            timeTaken.textContent = timeString;
        }
        if (avgTime) {
            const avgSeconds = Math.floor(totalTime / 1000 / this.results.total);
            const avgMins = Math.floor(avgSeconds / 60);
            const avgSecs = avgSeconds % 60;
            avgTime.textContent = `${avgMins}:${avgSecs.toString().padStart(2, '0')}`;
        }
        
        // Update results message based on performance
        const resultsMessage = document.getElementById('resultsMessage');
        if (resultsMessage) {
            let message = '';
            if (this.results.percentage >= 90) {
                message = 'Excellent work! You\'re well prepared for the ServiceNow CSA certification!';
            } else if (this.results.percentage >= 80) {
                message = 'Great job! You have a solid understanding of ServiceNow fundamentals.';
            } else if (this.results.percentage >= 70) {
                message = 'Good progress! Review the incorrect answers to strengthen your knowledge.';
            } else if (this.results.percentage >= 60) {
                message = 'You\'re on the right track. More practice will help improve your score.';
            } else {
                message = 'Keep studying! Review the fundamentals and try the quiz again.';
            }
            resultsMessage.textContent = message;
        }
        
        this.updateProgress();
    }

    reviewAnswers() {
        document.getElementById('welcomeScreen').style.display = 'none';
        document.getElementById('quizScreen').style.display = 'none';
        document.getElementById('resultsScreen').style.display = 'none';
        document.getElementById('reviewScreen').style.display = 'block';
        
        this.generateReview();
    }

    generateReview() {
        const reviewContainer = document.getElementById('reviewContainer');
        reviewContainer.innerHTML = '';
        
        quizData.forEach((question, index) => {
            const userAnswer = this.userAnswers[question.id] || [];
            const isCorrect = this.arraysEqual([...userAnswer].sort(), [...question.correctAnswer].sort());
            
            const reviewQuestion = document.createElement('div');
            reviewQuestion.className = 'review-question';
            
            let optionsHtml = '';
            question.options.forEach(option => {
                const isUserAnswer = userAnswer.includes(option.letter);
                const isCorrectAnswer = question.correctAnswer.includes(option.letter);
                
                let optionClass = 'review-option';
                if (isUserAnswer && isCorrectAnswer) {
                    optionClass += ' user-answer correct-answer';
                } else if (isUserAnswer && !isCorrectAnswer) {
                    optionClass += ' user-answer wrong-answer';
                } else if (!isUserAnswer && isCorrectAnswer) {
                    optionClass += ' correct-answer';
                }
                
                optionsHtml += `
                    <div class="${optionClass}">
                        <strong>${option.letter}.</strong> ${option.text}
                        ${isUserAnswer ? ' (Your answer)' : ''}
                        ${isCorrectAnswer ? ' ✓' : ''}
                    </div>
                `;
            });
            
            reviewQuestion.innerHTML = `
                <h3>
                    <span class="question-number">Question ${index + 1}</span>
                    ${isCorrect ? '✅' : userAnswer.length === 0 ? '⚪' : '❌'}
                </h3>
                <p>${question.text}</p>
                <div class="review-options">${optionsHtml}</div>
                ${userAnswer.length === 0 ? '<p><em>No answer provided</em></p>' : ''}
            `;
            
            reviewContainer.appendChild(reviewQuestion);
        });
    }

    backToResults() {
        document.getElementById('reviewScreen').style.display = 'none';
        document.getElementById('resultsScreen').style.display = 'block';
    }

    restartQuiz() {
        this.currentQuestionIndex = 0;
        this.userAnswers = {};
        this.quizStarted = false;
        this.quizCompleted = false;
        this.results = null;
        
        this.showWelcomeScreen();
        this.updateProgress();
    }
}

// Global quiz instance
let quiz;

// Global functions for HTML onclick handlers
function startQuiz() {
    quiz.startQuiz();
}

function nextQuestion() {
    quiz.nextQuestion();
}

function previousQuestion() {
    quiz.previousQuestion();
}

function submitQuiz() {
    quiz.submitQuiz();
}

function reviewAnswers() {
    quiz.reviewAnswers();
}

function backToResults() {
    quiz.backToResults();
}

function restartQuiz() {
    quiz.restartQuiz();
}

function markForReview() {
    quiz.markForReview();
}

function showQuestionOverview() {
    quiz.showQuestionOverview();
}

function closeQuestionOverview() {
    quiz.closeQuestionOverview();
}

function exportResults() {
    quiz.exportResults();
}

function filterReview(filter) {
    quiz.filterReview(filter);
}

function showHelp() {
    alert('ServiceNow CSA Quiz Help:\n\n• Navigate between questions using Previous/Next buttons\n• Mark questions for review using the bookmark button\n• Use the Overview button to see all questions at a glance\n• Some questions may have multiple correct answers\n• Your progress is automatically saved');
}

function showAbout() {
    alert('ServiceNow CSA Certification Quiz\n\nA comprehensive practice quiz with 448 questions covering all aspects of the ServiceNow platform for CSA certification preparation.\n\nTopics covered:\n• Platform Fundamentals\n• ITSM Applications\n• Security & Access Control\n• Workflows & Business Rules\n• Data Management\n• Reporting & Analytics\n• And much more!');
}

// Initialize the quiz when the page loads
document.addEventListener('DOMContentLoaded', function() {
    quiz = new QuizApp();
});
