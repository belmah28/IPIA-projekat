
function checkAnswers() {

    let score = 0;
    const total = 5;

    // Tačni odgovori
    const answers = {
        q1: ["a"],
        q2: ["a", "b", "c"],
        q3: ["b"],
        q4: ["a", "b", "c"],
        q5: ["b"]
    };

    for (let i = 1; i <= total; i++) {

        const inputs = document.querySelectorAll(
            `input[name="q${i}"]`
        );

        const selected = Array.from(inputs)
            .filter(input => input.checked)
            .map(input => input.value);

        if (
            selected.length === answers[`q${i}`].length &&
            selected.every(value =>
                answers[`q${i}`].includes(value)
            )
        ) {
            score++;
        }
    }

    const result = document.getElementById("result");

    result.textContent =
        `Osvojili ste ${score} od ${total} poena!`;

    if (score === total) {
        result.style.background = "#d4edda";
        result.style.color = "#155724";
    } else {
        result.style.background = "#fff3cd";
        result.style.color = "#856404";
    }
}


function restartQuiz() {
    document.getElementById("quizForm").reset();
    document.getElementById("result").textContent = "";
}
