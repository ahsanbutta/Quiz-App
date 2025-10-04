const questions = [
    {
        question: "Which is larger animal in the world?",
        answers: [
            { text: "Shark", correct: false },
            { text: "Blue whale", correct: true },
            { text: "Elephant", correct: false },
            { text: "Giraffan", correct: false },
        ]
    },
    {
        question: "Which is larger desert in the world?",
        answers: [
            { text: "kalahari", correct: false },
            { text: "Gobi", correct: true },
            { text: "sahara", correct: false },
            { text: "Antractica", correct: false },
        ]
    },
    {
        question: "Which is larger animal in the world?",
        answers: [
            { text: "Shark", correct: false },
            { text: "Blue whale", correct: true },
            { text: "Elephant", correct: false },
            { text: "Giraffan", correct: false },
        ]
    }
];
const questionelement = document.getElementById("question");
const answerbutton = document.getElementById("anwer-button");
const nextbutto = document.getElementById("next-btn");

let currentquestionindex = 0;
let score = 0;
function startquiz() {
    currentquestionindex = 0;
    score = 0;
    nextbutto.innerHTML = "Next"
  
}
function showquestion() {
    resetstate();
    let curentquestion = questions[currentquestionindex];
    let questionno = currentquestionindex + 1;
    questionelement.innerHTML = questionno + ". " + curentquestion.question;
    curentquestion.answers.forEach(answers => {
        const button = document.createElement("button");
        button.innerHTML = answers.text;
        button.classList.add("btn");
        answerbutton.appendChild(button);
        if(answers.correct){
            button.dataset.correct = answers.correct;
        }
        button.addEventListener("click",selectanswer)
 } );
}
function resetstate(){
    nextbutto.style.display = "none";
    while(answerbutton.firstChild){
        answerbutton.removeChild(answerbutton.firstChild);
    }
}
function selectanswer(e){
    const selectbtn = e.target;
    const iscorrect = selectbtn.dataset.correct === "true";
    if(iscorrect){
        selectbtn.classList.add("correct");
        score++;
    }else{
        selectbtn.classList.add("incorrect");
    }
    Array.from(answerbutton.children).forEach(button => {
    if(button.dataset.correct === "true"){
        button.classList.add("correct");
    }
    button.disabled = true;
    
});
nextbutto.style.display = "block";
}
function showscore(){
    resetstate();
    questionelement.innerHTML = `Your score ${score} out of ${questions.length}!`;
    nextbutto.innerHTML = "Play Again";
    nextbutto.style.display =  "block "
}
function handalenextbutton(){
    currentquestionindex++;
    if(currentquestionindex <questions.length){
        showquestion()
    }else{
        showscore();
    }
}
nextbutto.addEventListener("click",()=> {
    if(currentquestionindex <questions.length){
        handalenextbutton();
    }else{
        startquiz();
    }
}
)

startquiz();
showquestion();
