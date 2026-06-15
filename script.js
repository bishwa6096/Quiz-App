const questions = [

  {
    question:"What does HTML stand for?",
    options:[
      "Hyper Text Markup Language",
      "High Transfer Machine Language",
      "Hyper Tool Multi Language",
      "Home Text Mark Language"
    ],
    answer:"Hyper Text Markup Language"
  },

  {
    question:"Which language is used for styling web pages?",
    options:[
      "Python",
      "CSS",
      "C++",
      "Java"
    ],
    answer:"CSS"
  },

  {
    question:"Which language is used for website interactivity?",
    options:[
      "JavaScript",
      "PHP",
      "C Language",
      "SQL"
    ],
    answer:"JavaScript"
  },

  {
    question:"Which tag is used for inserting image in HTML?",
    options:[
      "<img>",
      "<image>",
      "<pic>",
      "<src>"
    ],
    answer:"<img>"
  }

];

let currentQuestion = 0;
let score = 0;

const question =
document.getElementById("question");

const options =
document.getElementById("options");

const nextBtn =
document.getElementById("nextBtn");

function loadQuestion(){

  resetOptions();

  // Question Number Added
  question.innerText =
  "Q" + (currentQuestion + 1) + ". " +
  questions[currentQuestion].question;

  questions[currentQuestion].options.forEach(option => {

    const label =
    document.createElement("label");

    // Stylish Option Box
    label.classList.add("option-label");

    // Radio Button Added
    label.innerHTML = `
      <input type="radio"
      name="quiz"
      value="${option}">
    `;
    label.appendChild(
        document.createTextNode(" " + option)
    );
    const radio =
    label .querySelector("input");


    radio.addEventListener("change", () =>
    checkAnswer(label, option));

    options.appendChild(label);

  });

}

function resetOptions(){

  nextBtn.style.display = "none";

  options.innerHTML = "";

}

function checkAnswer(label, selectedOption){

  const correctAnswer =
  questions[currentQuestion].answer;

  const allLabels =
  document.querySelectorAll(".option-label");

  // Prevent Multiple Clicks
  allLabels.forEach(lbl => {
    lbl.style.pointerEvents = "none";
  });

  // Score Increase Only Once
  if(selectedOption === correctAnswer){
    score++;
  }

  allLabels.forEach(lbl => {

    if(lbl.innerText.trim() === correctAnswer){
      lbl.classList.add("correct");
    }

  });

  if(selectedOption !== correctAnswer){
    label.classList.add("wrong");
  }

  nextBtn.style.display = "inline-block";

}



nextBtn.addEventListener("click", () => {

  currentQuestion++;

  if(currentQuestion < questions.length){
    loadQuestion();
  }
  else{
    showResult();
  }

});

function showResult(){

  document.getElementById("quizBox").style.display = "none";

  document.getElementById("resultBox").style.display = "block";

  // Thank You Greeting Added
  document.getElementById("scoreText").innerHTML =
  "🎉 Thank You For Playing Quiz! <br><br>" +
  "Your Score : " + score + " / " + questions.length;

}

function restartQuiz(){

  currentQuestion = 0;

  score = 0;

  document.getElementById("quizBox").style.display = "block";

  document.getElementById("resultBox").style.display = "none";

  loadQuestion();

}

loadQuestion();