// ========================================
// QUIZ QUESTIONS AND ANSWERS
// ========================================

const questions = [
    {
        question: "Which component is responsible for rendering video game graphics?",
        options: ["CPU", "RAM", "GPU", "PSU"],
        answer: "GPU",
        explanation: "The GPU processes and renders graphics, textures and visual effects in video games."
    },

    {
        question: "Which component supplies power to the computer?",
        options: ["Motherboard", "PSU", "SSD", "CPU"],
        answer: "PSU",
        explanation: "The Power Supply Unit converts electricity into usable power for computer components."
    },

    {
        question: "Which component temporarily stores data used by running applications?",
        options: ["RAM", "SSD", "GPU", "CPU Cooler"],
        answer: "RAM",
        explanation: "RAM provides temporary storage for information that applications are actively using."
    },

    {
        question: "Which component connects the computer's major hardware components?",
        options: ["GPU", "Power Supply", "CPU", "Motherboard"],
        answer: "Motherboard",
        explanation: "The motherboard connects the CPU, RAM, GPU and other components so they can communicate."
    },

    {
        question: "Where should you connect your monitor when using a dedicated graphics card?",
        options: [
            "Motherboard",
            "Graphics Card",
            "Power Supply",
            "CPU Cooler"
        ],
        answer: "Graphics Card",
        explanation: "Connecting your monitor directly to the dedicated graphics card allows it to provide the display output."
    }
];


// ========================================
// SELECT HTML ELEMENTS
// ========================================

const quizContainer = document.getElementById("quiz-questions");

const quizForm = document.getElementById("quiz-form");

const quizResult = document.getElementById("quiz-result");

const resetButton = document.getElementById("reset-quiz");


// ========================================
// DISPLAY QUIZ QUESTIONS
// ========================================

function displayQuiz() {

    quizContainer.innerHTML = "";

    questions.forEach((item, index) => {

        const questionDiv = document.createElement("div");

        questionDiv.classList.add("question");

        questionDiv.innerHTML = `
            <h3>${index + 1}. ${item.question}</h3>

            ${item.options.map(option => `
                <label>
                    <input
                        type="radio"
                        name="question${index}"
                        value="${option}"
                        required
                    >
                    ${option}
                </label>
            `).join("")}

            <div
                class="feedback"
                id="feedback${index}">
            </div>
        `;

        quizContainer.appendChild(questionDiv);

    });

}


// ========================================
// GRADE THE QUIZ
// ========================================

quizForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let score = 0;

    questions.forEach((item, index) => {

        const selectedAnswer = document.querySelector(
            `input[name="question${index}"]:checked`
        );

        const feedback = document.getElementById(
            `feedback${index}`
        );

        if (selectedAnswer &&
            selectedAnswer.value === item.answer) {

            score++;

            feedback.className = "feedback correct";

            feedback.innerHTML = `
                <strong>✓ Correct!</strong>
                <br>
                ${item.explanation}
            `;

        } else {

            feedback.className = "feedback incorrect";

            feedback.innerHTML = `
                <strong>✗ Incorrect.</strong>
                <br>
                Correct answer: ${item.answer}
                <br>
                ${item.explanation}
            `;

        }

    });

    // Calculate percentage

    const percentage = Math.round(
        (score / questions.length) * 100
    );

    let message = "";

    if (percentage === 100) {

        message = "Perfect score! You know your PC components.";

    } else if (percentage >= 80) {

        message = "Great job! You're almost there.";

    } else if (percentage >= 60) {

        message = "Good effort! Review the questions you missed.";

    } else {

        message = "Review the tutorial and give it another try.";

    }

    // Display final results

    quizResult.innerHTML = `
        <div class="result-box">

            <h3>Quiz Results</h3>

            <h2>${score}/${questions.length} (${percentage}%)</h2>

            <p>${message}</p>

            <p>Scroll up to review your answers.</p>

        </div>
    `;

    quizResult.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// ========================================
// RESET QUIZ
// ========================================

resetButton.addEventListener("click", function() {

    quizForm.reset();

    quizResult.innerHTML = "";

    displayQuiz();

    document.getElementById("practice").scrollIntoView({
        behavior: "smooth"
    });

});


// Clear previous results when answers change

quizForm.addEventListener("change", function() {

    quizResult.innerHTML = "";

    document.querySelectorAll(".feedback").forEach(
        feedback => {
            feedback.textContent = "";
        }
    );

});


// Load quiz when the website opens

displayQuiz();


// ========================================
// INTERACTIVE PC BUILDING CHECKLIST
// ========================================

const checkboxes = document.querySelectorAll(".build-check");

const progressBar = document.getElementById("progress-bar");


// ========================================
// UPDATE PROGRESS BAR
// ========================================

function updateProgress() {

    const completed = document.querySelectorAll(
        ".build-check:checked"
    ).length;

    const total = checkboxes.length;

    const percentage = Math.round(
        (completed / total) * 100
    );

    progressBar.style.width = percentage + "%";

    progressBar.textContent = percentage + "%";

    progressBar.setAttribute("role", "progressbar");
    progressBar.setAttribute("aria-label", "PC building progress");
    progressBar.setAttribute("aria-valuemin", "0");
    progressBar.setAttribute("aria-valuemax", "100");
    progressBar.setAttribute("aria-valuenow", percentage);

    // Turn the progress bar green when completed

    if (percentage === 100) {

        progressBar.style.background = "#168451";

        progressBar.textContent = "100% - Build Complete!";

    } else {

        progressBar.style.background =
            "linear-gradient(90deg, #006dcc, #008cff)";

    }

}


// ========================================
// SAVE CHECKLIST PROGRESS
// ========================================

function saveProgress() {

    const progress = Array.from(checkboxes).map(
        checkbox => checkbox.checked
    );

    try {

        localStorage.setItem(
            "buildReadyProgress",
            JSON.stringify(progress)
        );

    } catch (error) {

        console.warn("Progress could not be saved.");

    }

}


// ========================================
// LOAD SAVED CHECKLIST PROGRESS
// ========================================

function loadProgress() {

    try {

        const savedProgress = JSON.parse(
            localStorage.getItem("buildReadyProgress")
        );

        if (Array.isArray(savedProgress)) {

            checkboxes.forEach((checkbox, index) => {

                checkbox.checked = savedProgress[index] === true;

            });

        }

    } catch (error) {

        console.warn("Saved progress could not be loaded.");

    }

    updateProgress();

}


// ========================================
// DETECT CHECKBOX CHANGES
// ========================================

checkboxes.forEach(checkbox => {

    checkbox.addEventListener("change", function() {

        updateProgress();

        saveProgress();

    });

});


// Restore progress when website opens

loadProgress();


// ========================================
// RESET CHECKLIST BUTTON
// ========================================

const resetChecklist = document.createElement("button");

resetChecklist.textContent = "Reset Checklist";

resetChecklist.className = "btn btn-outline-light mt-3";

resetChecklist.type = "button";

document.querySelector(".checklist-container")
    .appendChild(resetChecklist);

resetChecklist.addEventListener("click", function() {

    checkboxes.forEach(checkbox => {

        checkbox.checked = false;

    });

    saveProgress();

    updateProgress();

});


// ========================================
// AUTOMATICALLY CLOSE MOBILE NAVIGATION
// ========================================

const navLinks = document.querySelectorAll(".nav-link");

const navMenu = document.getElementById("navbarMenu");

navLinks.forEach(link => {

    link.addEventListener("click", function() {

        if (navMenu.classList.contains("show")) {

            const menu = bootstrap.Collapse.getOrCreateInstance(
                navMenu,
                { toggle: false }
            );

            menu.hide();

        }

    });

});
// ========================================
// REGISTER PROGRESSIVE WEB APP
// ========================================

if ("serviceWorker" in navigator) {

    window.addEventListener("load", function() {

        navigator.serviceWorker.register("./service-worker.js")

            .then(function(registration) {

                console.log(
                    "BuildReady service worker registered successfully."
                );

            })

            .catch(function(error) {

                console.error(
                    "Service worker registration failed:",
                    error
                );

            });

    });

}