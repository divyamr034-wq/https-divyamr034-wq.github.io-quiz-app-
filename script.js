const levelButtons = {
  easy: document.getElementById('level1Btn'),
  medium: document.getElementById('level2Btn'),
  difficult: document.getElementById('level3Btn')
};

const quizContainer = document.getElementById('quizContainer');
const quizTitle = document.getElementById('quizTitle');
const questionContainer = document.getElementById('questionContainer');
const nextBtn = document.getElementById('nextBtn');
const backBtn = document.getElementById('backBtn');
const scoreDisplay = document.getElementById('scoreDisplay');
const timerEl = document.getElementById("timer");
const levelsDiv = document.querySelector('.levels');

const quizData = {
  easy: [
    { question: "5. What is the full form of URL?", 
      options: ["a)Uniform Resource Locator", "b)Universal Resource Link", "c)User Reference Link", "d)Unified Routing Line"], 
      correct: "Uniform Resource Locator"},

    { question: "2. What is the full form of RAM?",
       options: ["a) Read Access Memory", "b) Random Access Memory", "c) Random Application Memory", "d) Real Access Memory"],
       correct: "b) Random Access Memory" },
     
    { question: "4.Which part of the computer is responsible for executing instructions ?", 
      options: ["a) Motherboard","b) Hard Drive","c) Central Processing Unit (CPU)","d) RAM"],
      correct: "c) Central Processing Unit (CPU)" },

    { question: "5.Which of the following is an example of system software?", 
      options: ["a) Microsoft Word","b) Adobe Photoshop","c) An operating system","d) Google Chrome"], 
      correct: "c) An operating system"},

    { question: "6.The binary system is based on how many digits?", 
      options: ["a) Two (0 and 1)","b) Three (0, 1, and 2)","c) Four","d) Eight"], 
      correct: "Two (0 and 1)" },

    { question: "7. Which of the following is NOT a programming language?", 
      options: ["a) Python","b) Java","c) HTML","d) Microsoft Excel"], 
      correct: "d) Microsoft Excel" },

    { question: "8. Which of the following is the fastest type of memory?", 
      options: ["a) Hard Disk Drive","b) RAM","c) Cache Memory","d) Solid State Drive "], 
      correct: "c) Cache Memory" },

    { question: "9.Who is considered the father of the computer?",
      options: ["a) Alan Turing","b) Bill Gates","c) Charles Babbage","d) Steve Jobs"], 
      correct: "c) Charles Babbage" },

    { question: "10.Which of the following is a volatile memory?",
      options: ["a) ROM","b) RAM","c) Hard Drive","d) SSD"],
      correct: "b) RAM" },

    { question: "11.Which of these is an example of system software?",
      options: ["a) Microsoft Word","b) Adobe Photoshop","c) Windows","d) Google Chrome"], 
      correct: "c) Windows" },

    { question: "12.What is the process of finding and fixing errors in a program called?", 
      options: ["a) Compiling","b) Running","c) Debugging","d) Editing"],
      correct: "c) Debugging" },

    { question: "13.Which of the following is NOT a browser?",
      options: ["a) Chrome","b) Firefox","c) Bing","d) Safar"],
      correct: "c) Bing" },

    { question: "14.What is the default file extension for a Word 2003 document??", 
      options: ["a) .docx","b) .pdf","c) .txt","d) .doc"], 
      correct: "d) .doc" },

    { question: "15.Which device is used to connect multiple computers in a network?", 
      options: ["a) Monitor","b) Keyboard","c) Router","d) Speaker"], 
      correct: "c) Router" },

    

  ],

  medium: [
    { question: "1.Which of the following device use positional notation to represent a decimal number?",
      options: ["a) Pascaline", "b) Abacus", "c) Computer", "d) Calculator"],
      correct: "b) Abacus" },


    { question: "2.Which of the following service allows a user to log in to another computer somewhere on the Internet? ", 
      options: ["a) e-mail", "b) UseNet", "c) Telnet", "d) FTP"],
      correct: "c) Telnet" },

    { question: "3.Which of the following is not a type of computer on the basis of operation? ",
      options: ["a) Digital", "b) Analog", "c) Hybrid", "d) Remote"],
      correct: "d) Remote" },

      { question: "4.Which of the following computers are lower than mainframe computers in terms of speed and storage capacity? ",
      options: ["a) Mainframes", "b) Hybrid", "c) Mini", "d) Super"],
      correct: "c) Mini" },

      { question: "5.ARPANET stands for? ",
      options: ["a) Advanced Research Project Agency Network", "b) Advanced Research Programmed Auto Network", "c) Advanced Research Project Automatic Network", "d) Advanced Research Project Authorized Network"],
      correct: "a) Advanced Research Project Agency Network" },


      { question: "6. In this technique, there is no direct contact between users and their programs during execution. ",
      options: ["a) Time Sharing", "b) Batch Processing", "c) System Processing", "d) Message Passing"],
      correct: "b) Batch Processing" },

      { question: "7.Files in which users store information? ",
      options: ["a) Info files", "b) Ordinary files", "c) Special files", "d) Complex files"],
      correct: "b) Ordinary files" },

      { question: "8. A collection of related data. ",
      options: ["a) Information", "b) Valuable information", "c) Database", "d) Metadata"],
      correct: "c) Database" },

      { question: "9.DBMS manages the interaction between __________ and database. ",
      options: ["a) Users", "b) Clients", "c) End Users", "d) Stake Holders"],
      correct: "c) End Users" },

      { question: "10.A characteristic of an entity. ",
      options: ["a) Relation", "b) Attribute", "c) Parameter", "d) Constraint"],
      correct: "b) Attribute" },

       { question: "11. Database is generally __________ ",
      options: ["a) System-centered", "b) User-centered", "c) Company-centered", "d) Data-centered"],
      correct: "b) User-centered" },

       { question: "12. IMS stands for? ",
      options: ["a) Information Mastering System", "b) Instruction Management System", "c) Instruction Manipulating System", "d) Information Management System"],
      correct: "d) Information Management System" },

       { question: "13.Which of the following is not a cloud stakeholder? ",
      options: ["a) Cloud providers", "b) Clients", "c) End users", "d) Cloud users"],
      correct: "b) Clients" },

       { question: "14.Which of the following is not a type of cloud? ",
      options: ["a) Private", "b) Public", "c) Protected", "d) Hybrid"],
      correct: "c) Protected" },

       { question: "15.Saas stands for? ",
      options: ["a) Software as a service", "b) System Software and services", "c) Software as a system", "d) System as a service"],
      correct: "a) Software as a service" },

          
  ],
    difficult: [
    { question: "1.WTLS stands for? ", 
      options: ["a) Wireless Transport Security Layer", "b) Wireless Transfer System Layer", "c) Wireless Transfer Security Layer", "d) Wireless Transport System Layer"],
      correct: "a) Wireless Transport Security Layer" },

    { question: "2. A program that copies itself. ",
      options: ["a) Worm", "b) Virus", "c) Trojan", "d) Bomb"], 
      correct: "a) Worm" },

    { question: "3.A malicious code hidden inside a seemingly harmless piece of code. ",
      options: ["a) Worm", "b) Bomb", "c) Trojan Horse", "d) Virus"], 
      correct: "c) Trojan Horse" },

    { question: "4. Which normalization form removes transitive dependency?",
      options: ["a)3NF", "b)1NF", "c)2NF", "d)BCNF"],
      correct: "3NF" },
        
    { question: "5. Which protocol ensures reliable data transfer?",
      options: ["a)TCP", "b)UDP", "c)IP", "d)SMTP"],
      correct: "TCP" },
      
    { question: "6. Which algorithm is used for shortest path (weighted)?",
      options: ["a)Dijkstra", "b)Prim", "c)Kruskal", "d)DFS"],
      correct: "Dijkstra" },

    { question: "7. Which memory is fastest?",
      options: ["a)Registers", "b)Cache", "c)RAM", "d)ROM"],
      correct: "Registers" },

    { question: "8. Deadlock can be avoided using?",
      options: ["a)Banker's Algorithm", "b)Round Robin", "c)Paging", "d)Segmentation"], 
      correct: "Banker's Algorithm" },

    { question: "9. Which searching algorithm uses divide and conquer?",
      options: ["a)Binary Search", "b)Linear Search", "c)DFS", "d)BFS"],
      correct: "Binary Search" },

    { question: "10. Which type of machine learning uses labeled data?",
      options: ["a)Supervised Learning", "b)Unsupervised Learning", "c)Reinforcement Learning", "d)Deep Search"],
      correct: "Supervised Learning"},

    { question: "11. Which language runs in the browser?", 
      options: ["a)JavaScript", "b)C", "c)Java", "d)Assembly"],
      correct: "JavaScript" },

    { question: "12. What is used to detect errors in networking?", 
      options: ["a)Checksum", "b)Protocol", "c)Firewall", "d)Router"], 
      correct: "Checksum" },

    { question: "13. Which layer of OSI is responsible for routing?",
      options: ["a)Network Layer", "b)Transport Layer", "c)Data Link Layer", "d)Session Layer"], 
      correct: "Network Layer" },

    { question: "8. Which is a NoSQL database?", 
      options: ["a)MongoDB", "b)MySQL", "c)Oracle", "d)SQL Server"], 
      correct: "MongoDB" },

    { question: "6. Which unit stores data permanently?", 
      options: ["a)Hard Disk", "b)RAM", "c)Cache", "d)Registers"], 
      correct: "Hard Disk" },
    ]    
};

let currentLevel = "";
let currentQuestionIndex = 0;


 let currentQuestion =0;
    let score =0;
    let timeLeft =30;
    let timer;
    let answerSelected = false;



// Show quiz for selected level
function startQuiz(level) {
  currentLevel = level;
  currentQuestionIndex = 0;
  score = 0;
  scoreDisplay.textContent = `Score: ${score}`;
  
  levelsDiv.style.display = "none";
  quizContainer.classList.remove("hidden");
  quizTitle.textContent = `${level.charAt(0).toUpperCase() + level.slice(1)} Level`;
  
  showQuestion();
}

// Display one question at a time
function showQuestion() {
  nextBtn.classList.add("hidden");
  const questionData = quizData[currentLevel][currentQuestionIndex];
  questionContainer.innerHTML = `<h3>${questionData.question}</h3>`;
  
  questionData.options.forEach(option => {
    const btn = document.createElement('div');
    btn.textContent = option;
    btn.classList.add('option');
    btn.addEventListener('click', () => selectAnswer(btn, questionData.correct));
    questionContainer.appendChild(btn);
  });
}



// Handle answer click
function selectAnswer(selectedBtn, correctAnswer) {
  const allOptions = document.querySelectorAll('.option');
  allOptions.forEach(opt => {
    opt.classList.add(opt.textContent === correctAnswer ? 'correct' : 'wrong');
    opt.style.pointerEvents = 'none';
  });

  if (selectedBtn.textContent === correctAnswer) {
    score++;
    scoreDisplay.textContent = `Score: ${score}`;
  }

  nextBtn.classList.remove("hidden");
}

answerSelected = false;
      nextBtn.disabled = false;
      starttimer();


// Move to next question or end quiz
nextBtn.addEventListener('click', () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < quizData[currentLevel].length) {
    showQuestion();
  } else {
    questionContainer.innerHTML = `<h3>🎉 Quiz Completed!</h3><p>Your Final Score: ${score}/${quizData[currentLevel].length}</p>`;
    nextBtn.classList.add("hidden");
  }
});

 function starttimer() {
             
            clearInterval(timer);
            timeLeft = 30;
            timerEl.textContent = `Time left: ${timeLeft}s`;
            timer = setInterval(() => {
               timeLeft--;
               timerEl.textContent = `Time left: ${timeLeft}s`;
               if (timeLeft <= 0) {
                  clearInterval(timer);
                  if (!answerSelected) {
                     loadNextQuestion();
                  }
               }
            }, 1000)
          }


// Back to levels
backBtn.addEventListener('click', () => {
  quizContainer.classList.add('hidden');
  levelsDiv.style.display = "block";
});


// Event listeners for levels
levelButtons.easy.addEventListener('click', () => startQuiz('easy'));
levelButtons.medium.addEventListener('click', () => startQuiz('medium'));
levelButtons.difficult.addEventListener('click', () => startQuiz('difficult'));


