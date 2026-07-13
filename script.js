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
// 4. Build Simulation Engine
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

const buildPhases = [
    {
        name: 'clean',
        cardId: 'card-clean',
        indicator: 'Clean Completed',
        duration: 1800,
        logs: [
            "[INFO] --- maven-clean-plugin:3.2.0:clean (default-clean) @ maven-sim-app ---",
            "[INFO] Deleting C:\\Users\\sujit\\MAVEN\\target",
            "[INFO] Cleaned target directory successfully."
        ]
    },
    {
        name: 'validate',
        cardId: 'card-validate',
        indicator: 'Validate Completed',
        duration: 1200,
        logs: [
            "[INFO] --- maven-enforcer-plugin:3.0.0:enforce (enforce-maven) @ maven-sim-app ---",
            "[INFO] Validating JDK version and Maven installation...",
            "[INFO] JDK Version: 17.0.8, Maven Version: 3.9.5 - OK"
        ]
    },
    {
        name: 'compile',
        cardId: 'card-compile',
        indicator: 'Compile Completed',
        duration: 2200,
        logs: [
            "[INFO] --- maven-resources-plugin:3.3.1:resources (default-resources) @ maven-sim-app ---",
            "[INFO] Copying 2 resources to target\\classes",
            "[INFO] --- maven-compiler-plugin:3.11.0:compile (default-compile) @ maven-sim-app ---",
            "[INFO] Changes detected - recompiling the module!",
            "[INFO] Compiling 8 source files to C:\\Users\\sujit\\MAVEN\\target\\classes"
        ]
    },
    {
        name: 'test',
        cardId: 'card-test',
        indicator: 'Test Passed',
        duration: 2500,
        logs: [
            "[INFO] --- maven-resources-plugin:3.3.1:testResources (default-testResources) @ maven-sim-app ---",
            "[INFO] Copying 1 resource to target\\test-classes",
            "[INFO] --- maven-surefire-plugin:3.1.2:test (default-test) @ maven-sim-app ---",
            "[INFO] Running com.example.AppTest",
            "Tests run: 5, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.125 s -- in com.example.AppTest",
            "[INFO] All unit tests completed successfully."
        ]
    },
    {
        name: 'package',
        cardId: 'card-package',
        indicator: 'Package Created',
        duration: 2000,
        logs: [
            "[INFO] --- maven-jar-plugin:3.3.0:jar (default-jar) @ maven-sim-app ---",
            "[INFO] Building jar: C:\\Users\\sujit\\MAVEN\\target\\maven-sim-app-1.0.0.jar",
            "[INFO] Archive created successfully with 15 classes."
        ]
    },
    {
        name: 'verify',
        cardId: 'card-verify',
        indicator: 'Verify Completed',
        duration: 1500,
        logs: [
            "[INFO] --- maven-failsafe-plugin:3.1.2:integration-test (default) @ maven-sim-app ---",
            "[INFO] Running Integration Tests...",
            "IT Tests run: 2, Failures: 0, Errors: 0, Skipped: 0",
            "[INFO] Packaged artifact verification completed."
        ]
    },
    {
        name: 'install',
        cardId: 'card-install',
        indicator: 'Installed Successfully',
        duration: 1500,
        logs: [
            "[INFO] --- maven-install-plugin:3.1.1:install (default-install) @ maven-sim-app ---",
            "[INFO] Installing C:\\Users\\sujit\\MAVEN\\target\\maven-sim-app-1.0.0.jar to C:\\Users\\sujit\\.m2\\repository\\com\\example\\maven-sim-app\\1.0.0\\maven-sim-app-1.0.0.jar",
            "[INFO] Installing C:\\Users\\sujit\\MAVEN\\pom.xml to C:\\Users\\sujit\\.m2\\repository\\com\\example\\maven-sim-app\\1.0.0\\maven-sim-app-1.0.0.pom"
        ]
    },
    {
        name: 'deploy',
        cardId: 'card-deploy',
        indicator: 'Deployment Successful',
        duration: 2000,
        logs: [
            "[INFO] --- maven-deploy-plugin:3.1.1:deploy (default-deploy) @ maven-sim-app ---",
            "Uploading to remote-repo: https://nexus.example.com/repository/maven-releases/com/example/maven-sim-app/1.0.0/maven-sim-app-1.0.0.jar",
            "Uploaded to remote-repo: https://nexus.example.com/repository/maven-releases/com/example/maven-sim-app/1.0.0/maven-sim-app-1.0.0.jar (45 KB at 120 KB/sec)",
            "Uploading to remote-repo: https://nexus.example.com/repository/maven-releases/com/example/maven-sim-app/1.0.0/maven-sim-app-1.0.0.pom",
            "Uploaded to remote-repo: https://nexus.example.com/repository/maven-releases/com/example/maven-sim-app/1.0.0/maven-sim-app-1.0.0.pom (3 KB at 12 KB/sec)"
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
    printToTerminal("[INFO] ------------------------------------------------------------------------", "system-msg");
    printToTerminal("[INFO] Building maven-sim-app 1.0.0", "system-msg");
    printToTerminal("[INFO]   from pom.xml", "system-msg");
    printToTerminal("[INFO] ------------------------------------------------------------------------", "system-msg");
    
    let currentProgress = 0;
    const progressStep = 100 / buildPhases.length;

    for (let i = 0; i < buildPhases.length; i++) {
        const phase = buildPhases[i];
        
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
// 5. Interactive Quiz Logic
// ==========================================================================
const quizForm = document.getElementById('quizForm');
const quizResult = document.getElementById('quizResult');
const scoreValue = document.getElementById('scoreValue');
const scoreMessage = document.getElementById('scoreMessage');
const scoreSubMessage = document.getElementById('scoreSubMessage');
const btnSubmitQuiz = document.getElementById('btnSubmitQuiz');
const btnResetQuiz = document.getElementById('btnResetQuiz');

const quizAnswers = {
    q1: 'c', // pom.xml
    q2: 'b', // compile
    q3: 'c', // .m2 directory
    q4: 'b', // runs all phases up to install and copies jar
    q5: 'd'  // target
};

quizForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let score = 0;
    const formData = new FormData(quizForm);
    
    // Grade the quiz
    for (const [key, value] of Object.entries(quizAnswers)) {
        const userAnswer = formData.get(key);
        const options = document.getElementsByName(key);
        
        options.forEach(option => {
            const card = option.closest('.option-card');
            // Disable all options during review
            option.disabled = true;
            
            if (option.value === value) {
                // Correct answer highlighted
                card.classList.add('correct-answer');
            } else if (option.checked && option.value !== value) {
                // User checked incorrect answer highlighted
                card.classList.add('incorrect-answer');
            }
        });
        
        if (userAnswer === value) {
            score++;
        }
    }
    
    // Display results
    scoreValue.textContent = score;
    
    if (score === 5) {
        scoreMessage.textContent = "Perfect Score! 🌟";
        scoreSubMessage.textContent = "You are a Maven Master! You understand the directory structures and build cycles perfectly.";
    } else if (score >= 3) {
        scoreMessage.textContent = "Good Job! 👍";
        scoreSubMessage.textContent = "You have a solid understanding of Maven. Review the incorrect answers to master it.";
    } else {
        scoreMessage.textContent = "Keep Learning! 📚";
        scoreSubMessage.textContent = "Review the 'About Maven' and 'Build Lifecycle' sections, then try again.";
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
