// ==========================================================================
// 1. Navigation & Mobile Menu
// ==========================================================================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    navToggle.classList.toggle('active');
});

// Close mobile menu on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.classList.remove('active');
    });
});

// Update active link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        // Adjust offset for sticky header
        if (scrollPosition >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==========================================================================
// 2. About Tabs
// ==========================================================================
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');

        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanes.forEach(pane => pane.classList.remove('active'));

        button.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
    });
});

// ==========================================================================
// 3. Command Copy Functionality
// ==========================================================================
const copyButtons = document.querySelectorAll('.btn-copy');

copyButtons.forEach(button => {
    button.addEventListener('click', () => {
        const commandText = button.previousElementSibling.textContent;
        
        navigator.clipboard.writeText(commandText).then(() => {
            const originalHTML = button.innerHTML;
            button.classList.add('copied');
            button.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span>Copied!</span>
            `;

            setTimeout(() => {
                button.classList.remove('copied');
                button.innerHTML = originalHTML;
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy text: ', err);
        });
    });
});

// ==========================================================================
// 4. Build Simulation Engine (API Driven)
// ==========================================================================
const btnRunBuild = document.getElementById('btnRunBuild');
const btnRestartBuild = document.getElementById('btnRestartBuild');
const progressBar = document.getElementById('progressBar');
const progressPercent = document.getElementById('progress-percent');
const terminalOutput = document.getElementById('terminalOutput');
const terminalBadge = document.getElementById('terminal-badge');
const treeTargetNode = document.getElementById('tree-target-node');

// Flow map steps & Phase cards references
const flowSteps = document.querySelectorAll('.flow-step');
const phaseCards = document.querySelectorAll('.phase-card');

// Fallback build phases data (if backend API is unreachable)
const fallbackPhases = [
    {
        name: 'clean',
        cardId: 'card-clean',
        indicator: 'Clean Completed',
        duration: 1800,
        logs: [
            "[INFO] --- maven-clean-plugin:3.2.0:clean (default-clean) @ maven-sim-app ---",
            "[INFO] Deleting target directory (Fallback Mode)",
            "[INFO] Cleaned target directory successfully."
        ]
    },
    {
        name: 'validate',
        cardId: 'card-validate',
        indicator: 'Validate Completed',
        duration: 1200,
        logs: [
            "[INFO] Validating JDK and configurations (Fallback Mode)...",
            "[INFO] JDK Version: 17.0.8, Maven Version: 3.9.5 - OK"
        ]
    },
    {
        name: 'compile',
        cardId: 'card-compile',
        indicator: 'Compile Completed',
        duration: 2200,
        logs: [
            "[INFO] --- maven-compiler-plugin:3.11.0:compile (default-compile) @ maven-sim-app ---",
            "[INFO] Compiling source files (Fallback Mode)"
        ]
    },
    {
        name: 'test',
        cardId: 'card-test',
        indicator: 'Test Passed',
        duration: 2500,
        logs: [
            "[INFO] --- maven-surefire-plugin:3.1.2:test (default-test) @ maven-sim-app ---",
            "Tests run: 5, Failures: 0, Errors: 0, Skipped: 0"
        ]
    },
    {
        name: 'package',
        cardId: 'card-package',
        indicator: 'Package Created',
        duration: 2000,
        logs: [
            "[INFO] Building jar: target/maven-sim-app-1.0.0.jar (Fallback Mode)"
        ]
    },
    {
        name: 'verify',
        cardId: 'card-verify',
        indicator: 'Verify Completed',
        duration: 1500,
        logs: [
            "[INFO] Packaged artifact verification completed."
        ]
    },
    {
        name: 'install',
        cardId: 'card-install',
        indicator: 'Installed Successfully',
        duration: 1500,
        logs: [
            "[INFO] Installing jar to local repository (Fallback Mode)..."
        ]
    },
    {
        name: 'deploy',
        cardId: 'card-deploy',
        indicator: 'Deployment Successful',
        duration: 2000,
        logs: [
            "[INFO] Uploaded to remote-repo (Fallback Mode)..."
        ]
    }
];

let buildIsRunning = false;

function printToTerminal(text, type = 'info-log') {
    const line = document.createElement('div');
    line.className = `terminal-line ${type}`;
    line.innerHTML = text;
    // Insert before cursor line
    const cursorLine = terminalOutput.querySelector('.cursor-line');
    terminalOutput.insertBefore(line, cursorLine);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

function clearTerminal() {
    const lines = terminalOutput.querySelectorAll('.terminal-line:not(.cursor-line)');
    lines.forEach(l => l.remove());
}

async function runMavenSimulation() {
    if (buildIsRunning) return;
    
    buildIsRunning = true;
    btnRunBuild.disabled = true;
    btnRestartBuild.disabled = true;
    terminalBadge.textContent = 'Running';
    terminalBadge.className = 'terminal-status running';
    
    clearTerminal();
    printToTerminal("[INFO] Scanning for projects...", "system-msg");
    await sleep(400);

    let phases = fallbackPhases;
    try {
        printToTerminal("[INFO] Requesting build configurations from backend API...", "system-msg");
        const response = await fetch('/api/simulate');
        if (response.ok) {
            const data = await response.json();
            if (data.success && data.phases) {
                phases = data.phases;
                printToTerminal("[INFO] Connected to backend simulation API.", "success-log");
            }
        }
    } catch (e) {
        printToTerminal("[WARNING] Backend simulation service offline. Running local fallback...", "error-log");
    }

    await sleep(600);
    printToTerminal("[INFO] ------------------------------------------------------------------------", "system-msg");
    printToTerminal("[INFO] Building maven-sim-app 1.0.0", "system-msg");
    printToTerminal("[INFO]   from pom.xml", "system-msg");
    printToTerminal("[INFO] ------------------------------------------------------------------------", "system-msg");
    
    let currentProgress = 0;
    const progressStep = 100 / phases.length;

    for (let i = 0; i < phases.length; i++) {
        const phase = phases[i];
        
        // Highlight active card & flow step
        const activeCard = document.getElementById(phase.cardId);
        const activeFlow = document.querySelector(`.flow-step[data-phase="${phase.name}"]`);
        
        if (activeCard) activeCard.classList.add('active-phase');
        if (activeFlow) activeFlow.classList.add('active');
        
        // Print phase start logs
        for (const log of phase.logs) {
            printToTerminal(log, 'info-log');
            await sleep(phase.duration / phase.logs.length);
        }
        
        // Special logic for tree viewer interaction: compilation triggers target folder creation
        if (phase.name === 'compile') {
            treeTargetNode.classList.add('generated');
        }

        // Print completion
        printToTerminal(`✔ ${phase.indicator}`, 'success-log');
        
        // Mark card & flow step completed
        if (activeCard) {
            activeCard.classList.remove('active-phase');
            activeCard.classList.add('completed-phase');
        }
        if (activeFlow) {
            activeFlow.classList.add('completed');
        }
        
        // Update progress bar
        currentProgress += progressStep;
        const displayProgress = Math.min(Math.round(currentProgress), 100);
        progressBar.style.width = `${displayProgress}%`;
        progressPercent.textContent = `${displayProgress}%`;
    }

    // Finished
    printToTerminal("[INFO] ------------------------------------------------------------------------", "system-msg");
    printToTerminal("[INFO] BUILD SUCCESS", "success-log");
    printToTerminal("[INFO] ------------------------------------------------------------------------", "system-msg");
    printToTerminal(`[INFO] Total time:  ${(Math.random() * 2 + 12).toFixed(3)} s`, "system-msg");
    printToTerminal(`[INFO] Finished at: ${new Date().toISOString()}`, "system-msg");
    printToTerminal("[INFO] ------------------------------------------------------------------------", "system-msg");
    
    progressBar.classList.add('success-state');
    terminalBadge.textContent = 'Success';
    terminalBadge.className = 'terminal-status success';
    
    buildIsRunning = false;
    btnRestartBuild.disabled = false;
}

function resetSimulation() {
    progressBar.style.width = '0%';
    progressPercent.textContent = '0%';
    progressBar.classList.remove('success-state');
    terminalBadge.textContent = 'Idle';
    terminalBadge.className = 'terminal-status idle';
    
    clearTerminal();
    printToTerminal("# Click \"Run Maven Build\" above to start the simulation.", "system-msg");
    
    // Reset cards and flow steps
    phaseCards.forEach(card => {
        card.classList.remove('active-phase', 'completed-phase');
    });
    
    flowSteps.forEach(step => {
        step.classList.remove('active', 'completed');
    });
    
    // Reset folder tree target folder styling
    treeTargetNode.classList.remove('generated');
    
    btnRunBuild.disabled = false;
    btnRestartBuild.disabled = true;
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

btnRunBuild.addEventListener('click', runMavenSimulation);
btnRestartBuild.addEventListener('click', resetSimulation);

// Add scroll to simulation if hero simulation button is clicked
document.querySelector('.hero-actions .btn-primary').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('simulation').scrollIntoView({ behavior: 'smooth' });
});

// ==========================================================================
// 5. Fullstack Quiz Logic (API Driven)
// ==========================================================================
const quizForm = document.getElementById('quizForm');
const quizResult = document.getElementById('quizResult');
const scoreValue = document.getElementById('scoreValue');
const scoreMessage = document.getElementById('scoreMessage');
const scoreSubMessage = document.getElementById('scoreSubMessage');
const btnSubmitQuiz = document.getElementById('btnSubmitQuiz');
const btnResetQuiz = document.getElementById('btnResetQuiz');

quizForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(quizForm);
    const answers = {
        q1: formData.get('q1'),
        q2: formData.get('q2'),
        q3: formData.get('q3'),
        q4: formData.get('q4'),
        q5: formData.get('q5')
    };
    
    try {
        // Send answers to backend API
        const response = await fetch('/api/quiz', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(answers)
        });

        if (response.ok) {
            const data = await response.json();
            if (data.success) {
                // Highlight options based on server verification
                for (const [key, value] of Object.entries(data.results)) {
                    const options = document.getElementsByName(key);
                    options.forEach(option => {
                        const card = option.closest('.option-card');
                        option.disabled = true;
                        
                        if (option.value === value.correctAnswer) {
                            card.classList.add('correct-answer');
                        } else if (option.checked && !value.isCorrect) {
                            card.classList.add('incorrect-answer');
                        }
                    });
                }
                
                // Show result box
                scoreValue.textContent = data.score;
                scoreMessage.textContent = data.message;
                scoreSubMessage.textContent = data.subMessage;
            }
        } else {
            throw new Error("Server error while grading quiz");
        }
    } catch (err) {
        console.warn("Quiz server offline. Running local client-side evaluation fallback...", err);
        // Local evaluation fallback
        const localAnswers = { q1: 'c', q2: 'b', q3: 'c', q4: 'b', q5: 'd' };
        let localScore = 0;
        
        for (const [key, value] of Object.entries(localAnswers)) {
            const userAnswer = answers[key];
            const options = document.getElementsByName(key);
            options.forEach(option => {
                const card = option.closest('.option-card');
                option.disabled = true;
                if (option.value === value) {
                    card.classList.add('correct-answer');
                } else if (option.checked && option.value !== value) {
                    card.classList.add('incorrect-answer');
                }
            });
            if (userAnswer === value) localScore++;
        }
        
        scoreValue.textContent = localScore;
        scoreMessage.textContent = localScore >= 4 ? "Excellent Job!" : "Completed!";
        scoreSubMessage.textContent = "Evaluation handled locally via frontend fallback.";
    }

    quizResult.style.display = 'block';
    quizResult.scrollIntoView({ behavior: 'smooth' });
    
    btnSubmitQuiz.style.display = 'none';
    btnResetQuiz.style.display = 'inline-block';
});

btnResetQuiz.addEventListener('click', () => {
    quizForm.reset();
    
    // Reset option card classes and enable options
    const optionCards = document.querySelectorAll('.option-card');
    optionCards.forEach(card => {
        card.className = 'option-card';
        const input = card.querySelector('input');
        if (input) input.disabled = false;
    });
    
    quizResult.style.display = 'none';
    btnSubmitQuiz.style.display = 'inline-block';
    btnResetQuiz.style.display = 'none';
    
    document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
});
