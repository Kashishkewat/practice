const questions=[
    {
        question:"Which animal is known as the ship of desert?",
        answers:[
            {text:"Goat",correct:"false"},
            {text:"Elephant",correct:"false"},
            {text:"Camal",correct:"true"},
            {text:"Loin",correct:"false"},
        ]
    },
    { 
        question:"How many days are there in one week?",
        answers:[
            {text:"5 days",correct:"false"},
            {text:"6 days",correct:"false"},
            {text:"9 days",correct:"false"},
            {text:"7 days",correct:"true"},
        ]
    },
    {
        question:"How many days are there in a year?",
        answers:[
            {text:"365 days",correct:"true"},
            {text:"578 days",correct:"false"},
            {text:"288 days",correct:"false"},
            {text:"100 days",correct:"false"},
            

        ]
    },
    {
        question:"Name the national tree of india?",
        answers:[
            {text:"Ashok tree",correct:"false"},
            {text:"Neem tree",correct:"false"},
            {text:"Banyan tree",correct:"true"},
            {text:"Pipal tree",correct:"false"},

        ]

    },{
        question:"Name the biggest continent in the world?",
        answers:[
            {text:"Asia",correct:"true"},
            {text:"Africa",correct:"false"},
            {text:"North America",correct:"false"},
            {text:"South America",correct:"false"},

        ]

    },
    {
        question:"which is the short month in the year?",
        answers:[
            {text:"June",correct:"false"},
            {text:"December",correct:"false"},
            {text:"February",correct:"true"},
            {text:"April",correct:"false"},
        ]
    },
    {
        question:"which planet in the solar system known as 'The Red Planet'?",
        answers:[
            {text:"Earth",correct:"false"},
            {text:"mars",correct:"true"},
            {text:"mercury",correct:"false"},
            {text:"jupiter",correct:"false"},

        ]

    }
];
const questionelement =document.getElementById("question");
const answerbuttons =document.querySelector(".buttons");
const nextbutton =document.getElementById("nextbtn");
let currentQuestionIndex=0;
let score=0;

function startquiz()
{
    currentQuestionIndex=0;
    score=0;
    nextbutton.innerHTML="Next";
    showquestion();
}
function showquestion()
{
    resetstate();   
    let currentQuestion=questions[currentQuestionIndex];
    let questionNo=currentQuestionIndex + 1;
    questionelement.innerHTML= questionNo + "."+ currentQuestion.question;

   currentQuestion.answers.forEach(answer => {
    const button =document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    button.dataset.correct=answer.correct;
    button.addEventListener("click",selectAnswer);
    answerbuttons.appendChild(button);
   });

}
function resetstate()
{
    nextbutton.style.display ="none";
    while(answerbuttons.firstChild)
    {
        answerbuttons.removeChild(answerbuttons.firstChild);
    }
}
function selectAnswer(e){

const selectedbtn=e.target;
const isCorrect=selectedbtn.dataset.correct ==="true";
if(isCorrect){
    selectedbtn.classList.add("correct");
    score++;
}
else
{
    selectedbtn.classList.add("incorrect");
}
Array.from(answerbuttons.children).forEach(button => {
    if(button.dataset.correct === "true")
    {
        button.classList.add("correct");
    }
    button.disabled =true;
});

nextbutton.style.display="block";

}
function showscore(){
resetstate();
questionelement.innerHTML=`You scored ${score} out of ${questions.length}!`
nextbutton.innerHTML='Play Again';
nextbutton.style.display="block";

}
function handlenextbutton()
{

currentQuestionIndex++;
if(currentQuestionIndex < questions.length){
    showquestion();
}
else{
    showscore();
}



}

nextbutton.addEventListener("click",()=>{
if(currentQuestionIndex < questions.length){
    handlenextbutton();
}
else{
    startquiz();
}

});

startquiz();
