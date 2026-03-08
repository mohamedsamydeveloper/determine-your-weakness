// أضف هذه الأسئلة داخل مصفوفة quizData في ملف script.js
const quizData = [
    // --- Heart of Algebra & Functions ---
    { question: "If 3x + 7 = 19, what is the value of x?", options: ["4", "6", "12", "8"], correct: 0, topic: "linear" },
    { question: "What is the slope of the line given by 2y - 4x = 10?", options: ["-2", "2", "4", "5"], correct: 1, topic: "linear" },
    { question: "If f(x) = x² - 5x + 6, what is f(4)?", options: ["2", "4", "6", "10"], correct: 1, topic: "functions" },
    { question: "Solve the inequality: 2x - 5 > 9.", options: ["x > 2", "x > 7", "x < 7", "x > 14"], correct: 1, topic: "inequalities" },
    { question: "What is the value of |3 - 7|?", options: ["-4", "4", "10", "21"], correct: 1, topic: "absolute value" },
    { question: "A line passes through (0,3) and (2,7). What is its equation?", options: ["y = 2x + 3", "y = 3x + 2", "y = 2x - 3", "y = 4x + 3"], correct: 0, topic: "linear" },
    { question: "If g(x) = 2x + 1, find g(g(2)).", options: ["5", "10", "11", "13"], correct: 2, topic: "functions" },
    { question: "Which value of x satisfies |x - 2| = 5?", options: ["3", "-3", "7", "Both -3 and 7"], correct: 3, topic: "absolute value" },
    { question: "Solve for x: 4(x - 1) <= 12.", options: ["x <= 3", "x <= 4", "x >= 4", "x <= 2"], correct: 1, topic: "inequalities" },
    { question: "What is the y-intercept of f(x) = 3x² - 5x + 7?", options: ["3", "-5", "7", "0"], correct: 2, topic: "functions" },

    // --- Percent & Data ---
    { question: "What is 15% of 200?", options: ["20", "30", "40", "15"], correct: 1, topic: "percent" },
    { question: "If a shirt's price increased from $40 to $50, what is the percentage increase?", options: ["10%", "20%", "25%", "30%"], correct: 2, topic: "percent" },
    { question: "Find the mean of the numbers: 10, 20, 30, 40, 50.", options: ["25", "30", "35", "40"], correct: 1, topic: "mean" },
    { question: "A number is decreased by 20% to get 80. What was the original number?", options: ["100", "90", "120", "160"], correct: 0, topic: "percent" },
    { question: "The mean of 4 numbers is 10. If three numbers are 8, 12, and 10, what is the fourth number?", options: ["8", "10", "12", "14"], correct: 1, topic: "mean" },

    // --- Quadratics & Complex Numbers ---
    { question: "What are the roots of x² - 5x + 6 = 0?", options: ["2 and 3", "-2 and -3", "1 and 6", "0 and 5"], correct: 0, topic: "quadratic" },
    { question: "Simplify (3 + 2i) + (5 - 4i).", options: ["8 + 6i", "8 - 2i", "15 - 8i", "2 - 2i"], correct: 1, topic: "complex numbers" },
    { question: "What is the value of i²?", options: ["1", "-1", "√-1", "0"], correct: 1, topic: "complex numbers" },
    { question: "What is the vertex of y = (x - 2)² + 3?", options: ["(-2, 3)", "(2, 3)", "(2, -3)", "(0, 3)"], correct: 1, topic: "quadratic" },
    { question: "Find the discriminant of x² + 4x + 4 = 0.", options: ["16", "8", "0", "-16"], correct: 2, topic: "quadratic" },
    { question: "Simplify (2 + i)(2 - i).", options: ["3", "4", "5", "4 - i"], correct: 2, topic: "complex numbers" },

    // --- Geometry: Angles, Triangles, Circles ---
    { question: "If two angles are supplementary and one is 70°, what is the other?", options: ["20°", "70°", "110°", "180°"], correct: 2, topic: "angles" },
    { question: "In a right triangle, if the legs are 3 and 4, what is the hypotenuse?", options: ["5", "6", "7", "25"], correct: 0, topic: "triangles" },
    { question: "What is the sum of interior angles of a triangle?", options: ["90°", "180°", "270°", "360°"], correct: 1, topic: "angles" },
    { question: "A circle has a radius of 5. What is its area?", options: ["5π", "10π", "25π", "50π"], correct: 2, topic: "circles" },
    { question: "If sin(x) = 3/5 in a right triangle, what is cos(x)?", options: ["3/4", "4/5", "1/2", "4/3"], correct: 1, topic: "trigonometry" },
    { question: "What is the circumference of a circle with diameter 10?", options: ["5π", "10π", "20π", "100π"], correct: 1, topic: "circles" },
    { question: "In an isosceles triangle, if the vertex angle is 40°, what is each base angle?", options: ["40°", "70°", "80°", "140°"], correct: 1, topic: "triangles" },
    { question: "If tan(θ) = 1, what is θ in degrees?", options: ["30°", "45°", "60°", "90°"], correct: 1, topic: "trigonometry" },
    { question: "Two lines intersect. If one angle is 50°, its vertically opposite angle is?", options: ["40°", "50°", "130°", "180°"], correct: 1, topic: "angles" },

    // --- Volume & Surface Area ---
    { question: "What is the volume of a cube with side length 3?", options: ["9", "18", "27", "81"], correct: 2, topic: "volume and surface area" },
    { question: "Find the volume of a cylinder with radius 2 and height 5.", options: ["10π", "20π", "40π", "25π"], correct: 1, topic: "volume and surface area" },
    { question: "What is the surface area of a cube with side 2?", options: ["8", "16", "24", "48"], correct: 2, topic: "volume and surface area" },
    { question: "Volume of a rectangular prism with sides 2, 3, and 4 is?", options: ["9", "12", "24", "48"], correct: 2, topic: "volume and surface area" },

    // --- More Advanced/Mixed ---
    { question: "If 2^(x+1) = 8, what is x?", options: ["1", "2", "3", "4"], correct: 1, topic: "functions" },
    { question: "Solve for x: x/3 + 2 = 5.", options: ["1", "3", "6", "9"], correct: 3, topic: "linear" },
    { question: "What is the length of an arc with central angle 90° in a circle of radius 4?", options: ["π", "2π", "4π", "8π"], correct: 1, topic: "circles" },
    { question: "If cos(A) = sin(B), then A + B must be?", options: ["45°", "90°", "180°", "0°"], correct: 1, topic: "trigonometry" },
    { question: "The area of a triangle with base 6 and height 8 is?", options: ["14", "24", "48", "12"], correct: 1, topic: "triangles" },
    { question: "In the circle (x-1)² + (y+2)² = 9, what is the center?", options: ["(1, -2)", "(-1, 2)", "(1, 2)", "(-1, -2)"], correct: 0, topic: "circles" },
    { question: "If 5x - 2 < 13, then x < ?", options: ["2", "3", "4", "5"], correct: 1, topic: "inequalities" },
    { question: "Mean of x, x+2, x+4 is?", options: ["x", "x+1", "x+2", "3x+6"], correct: 2, topic: "mean" },
    { question: "If f(x) = 2x, find x if f(x) = 10.", options: ["2", "5", "10", "20"], correct: 1, topic: "functions" },
    { question: "What is 10% of 10% of 100?", options: ["10", "1", "0.1", "0.01"], correct: 1, topic: "percent" }
];

const quizContainer = document.getElementById('quiz-container');

// وظيفة لعرض الأسئلة
function loadQuiz() {
    quizData.forEach((data, index) => {
        const qDiv = document.createElement('div');
        qDiv.className = 'question';
        qDiv.innerHTML = `
            <p><strong>Q${index + 1}: ${data.question}</strong> <span class="topic-tag">(${data.topic})</span></p>
            ${data.options.map((opt, i) => `
                <label>
                    <input type="radio" name="q${index}" value="${i}"> ${opt}
                </label><br>
            `).join('')}
        `;
        quizContainer.appendChild(qDiv);
    });
}

let shareCounter = 3; // عدد المشاركات المطلوبة

function calculateResult() {
    // إخفاء الأسئلة وإظهار قسم المشاركة
    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('submit-btn').style.display = 'none';
    document.getElementById('share-lock-container').style.display = 'block';
    window.scrollTo(0, 0); // العودة لأعلى الصفحة
}

function handleShare(platform) {
    const siteUrl = window.location.href;
    const shareText = "أنا لسه مخلص إختبار تحديد مستوى الـ SAT Math، جرب مستواك أنت كمان هنا:";
    let fullUrl = "";

    if (platform === 'whatsapp') {
        fullUrl = `https://wa.me/?text=${encodeURIComponent(shareText + " " + siteUrl)}`;
    } else if (platform === 'facebook') {
        fullUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(siteUrl)}`;
    }

    // فتح نافذة المشاركة في تبويب جديد
    window.open(fullUrl, '_blank');

    // تقليل العداد وتحديث الشاشة
    shareCounter--;
    
    if (shareCounter > 0) {
        document.getElementById('remaining-shares').innerText = shareCounter;
    } else {
        // إذا تمت المشاركة 3 مرات، أظهر النتيجة
        document.getElementById('share-lock-container').style.display = 'none';
        showTheRealResult();
    }
}

function showTheRealResult() {
    let score = 0;
    let weakness = {};

    quizData.forEach((data, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected && parseInt(selected.value) === data.correct) {
            score++;
        } else {
            weakness[data.topic] = (weakness[data.topic] || 0) + 1;
        }
    });

    const resultDiv = document.getElementById('final-result-display');
    resultDiv.style.display = 'block';
    
    let content = `<h2>درجتك النهائية: ${score} من 44</h2><hr>`;
    
    if (Object.keys(weakness).length > 0) {
        content += "<h3>تحليل نقاط الضعف:</h3><ul>";
        for (let topic in weakness) {
            content += `<li><b>${topic}:</b> أخطأت في ${weakness[topic]} سؤال</li>`;
        }
        content += "</ul><p>ننصحك بمراجعة هذه الدروس لرفع سكورك.</p>";
    } else {
        content += "<h3>ممتاز! مستواك رائع في كل الدروس.</h3>";
    }

    resultDiv.innerHTML = content;
}

loadQuiz();