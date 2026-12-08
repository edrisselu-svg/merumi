
document.addEventListener("DOMContentLoaded", () => {

  // WELCOME: 20 CHANGES INTO 21

  const age = document.getElementById("age");
  const ageText = document.getElementById("ageText");

  function playAge() {
    if (!age || !ageText) return;

    age.classList.remove("go");
    ageText.textContent = "Something beautiful is beginning...";

    setTimeout(() => {
      age.classList.add("go");
      ageText.textContent = "Hello twenty-one! The best chapter begins ♡";
    }, 2200);
  }

  playAge();

  if (age) {
    age.addEventListener("click", playAge);
  }


  // FLOATING DECORATIONS

  const decorations = document.getElementById("decorations");
  const symbols = ["✦", "✧", "♡", "✺", "✿", "❀"];

  if (decorations) {
    for (let i = 0; i < 24; i++) {
      const symbol = document.createElement("span");

      symbol.className = "decoration";
      symbol.textContent = symbols[
        Math.floor(Math.random() * symbols.length)
      ];

      symbol.style.left = Math.random() * 100 + "%";
      symbol.style.top = Math.random() * 100 + "%";
      symbol.style.animationDelay = Math.random() * 7 + "s";
      symbol.style.animationDuration = (6 + Math.random() * 6) + "s";
      symbol.style.fontSize = (12 + Math.random() * 15) + "px";

      decorations.appendChild(symbol);
    }
  }


  // PHOTO LIGHTBOX

  const galleryImages = document.querySelectorAll(".frame img");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const closeLightbox = document.getElementById("closeLightbox");

  galleryImages.forEach((img) => {
    img.addEventListener("click", () => {
      if (!lightbox || !lightboxImage) return;

      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt;
      lightbox.classList.add("active");
    });
  });

  function hideLightbox() {
    if (lightbox) lightbox.classList.remove("active");
  }

  if (closeLightbox) {
    closeLightbox.addEventListener("click", hideLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        hideLightbox();
      }
    });
  }


  // ENVELOPE AND LETTER

  const envelope = document.getElementById("envelope");
  const letterOverlay = document.getElementById("letterOverlay");
  const closeLetter = document.getElementById("closeLetter");
  const touchText = document.getElementById("touchText");

  if (envelope) {
    envelope.addEventListener("click", () => {
      if (envelope.classList.contains("open")) return;

      envelope.classList.add("open");

      if (touchText) {
        touchText.textContent = "A little letter, just for you ♡";
      }

      setTimeout(() => {
        if (letterOverlay) {
          letterOverlay.classList.add("active");
        }
      }, 900);
    });
  }

  function hideLetter() {
    if (!letterOverlay || !envelope) return;

    letterOverlay.classList.remove("active");

    setTimeout(() => {
      envelope.classList.remove("open");

      if (touchText) {
        touchText.textContent = "Touch the envelope to open your letter";
      }
    }, 400);
  }

  if (closeLetter) {
    closeLetter.addEventListener("click", hideLetter);
  }

  if (letterOverlay) {
    letterOverlay.addEventListener("click", (event) => {
      if (event.target === letterOverlay) {
        hideLetter();
      }
    });
  }


  // BIRTHDAY WISH BUTTON

  const wishBtn = document.getElementById("wishBtn");
  const wishText = document.getElementById("wishText");

  if (wishBtn) {
    wishBtn.addEventListener("click", () => {
      if (wishText) {
        wishText.textContent = "May all your wishes come true! ♡";
      }

      wishBtn.textContent = "Wish sent! ✨";
      wishBtn.disabled = true;

      setTimeout(() => {
        wishBtn.textContent = "Make another wish";
        wishBtn.disabled = false;
      }, 2500);
    });
  }


  // OUR CHILDHOOD MEMORIES QUIZ 💗

  const questions = [
    {
      question: "What did we love playing when we were younger?",
      answers: [
        "Playing with a ball or mobile games",
        "Watching cartoons",
        "Playing hide and seek",
        "Reading storybooks"
      ],
      correct: 0,
      correctMessage: "Yesss! You remember our childhood! 🥹♡",
      wrongMessage: "Really? How could you forget our little games? 😂💕"
    },

    {
      question: "Who was usually the reason we fought?",
      answers: [
        "Obviously you! 😂",
        "Obviously me!",
        "Both of us",
        "Nobody, we were angels!"
      ],
      correct: 0,
      correctMessage: "Hahaha! You know the truth! Don't blame me! 😂♡",
      wrongMessage: "Don't try to escape the truth! You know it was you! 😂"
    },

    {
      question: "What did we enjoy doing when we wanted some time alone?",
      answers: [
        "Going outside",
        "Watching movies",
        "Sitting away from everyone",
        "Playing with other friends"
      ],
      correct: 2,
      correctMessage: "Awww! Those quiet little moments! You remember! ♡",
      wrongMessage: "How could you forget our peaceful little moments? 🥹"
    },

    {
      question: "Who was the angrier one between us?",
      answers: [
        "Me, obviously!",
        "You, obviously! 😂",
        "Both equally",
        "Neither of us"
      ],
      correct: 1,
      correctMessage: "HAHAHA! Obviously YOU! No explanation needed! 😂💕",
      wrongMessage: "Don't pretend you weren't the angry one! 😂"
    },

    {
      question: "What is the unforgettable lie from our language presentation class?",
      answers: [
        "We forgot our assignment",
        "I was sick so I wouldn't have to attend class",
        "We had another class",
        "We didn't know about the presentation"
      ],
      correct: 1,
      correctMessage: "OMG! You remember our legendary excuse! 😂😭♡",
      wrongMessage: "Girl, that was an unforgettable memory! How did you forget? 😂"
    }
  ];

  let currentQuestion = 0;
  let score = 0;
  let answered = false;

  const questionNumber = document.getElementById("questionNumber");
  const quizScore = document.getElementById("quizScore");
  const questionText = document.getElementById("questionText");
  const answerButtons = document.getElementById("answerButtons");
  const quizFeedback = document.getElementById("quizFeedback");
  const nextQuestion = document.getElementById("nextQuestion");
  const quizProgress = document.getElementById("quizProgress");
  const quizResult = document.getElementById("quizResult");
  const finalScore = document.getElementById("finalScore");
  const restartQuiz = document.getElementById("restartQuiz");

  function showQuestion() {
    answered = false;

    const question = questions[currentQuestion];

    questionNumber.textContent =
      `Question ${currentQuestion + 1} of ${questions.length}`;

    quizScore.textContent = `Score: ${score}`;

    questionText.textContent = question.question;

    answerButtons.innerHTML = "";
    quizFeedback.textContent = "";
    nextQuestion.hidden = true;
    quizResult.hidden = true;

    quizProgress.style.width =
      ((currentQuestion + 1) / questions.length * 100) + "%";

    question.answers.forEach((answer, index) => {
      const button = document.createElement("button");

      button.textContent = answer;

      button.addEventListener("click", () => {
        chooseAnswer(index, button);
      });

      answerButtons.appendChild(button);
    });
  }

  function chooseAnswer(index, selectedButton) {
    if (answered) return;

    answered = true;

    const question = questions[currentQuestion];
    const buttons = answerButtons.querySelectorAll("button");

    buttons.forEach((button) => {
      button.disabled = true;
    });

    if (index === question.correct) {
      score++;

      selectedButton.classList.add("correct");

      quizFeedback.textContent = question.correctMessage;

    } else {
      selectedButton.classList.add("wrong");

      buttons[question.correct].classList.add("correct");

      quizFeedback.textContent = question.wrongMessage;
    }

    quizScore.textContent = `Score: ${score}`;

    nextQuestion.hidden = false;

    if (currentQuestion === questions.length - 1) {
      nextQuestion.textContent = "See my result ♡";
    } else {
      nextQuestion.textContent = "Next memory ♡";
    }
  }

  if (nextQuestion) {
    nextQuestion.addEventListener("click", () => {
      if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
      } else {
        showResult();
      }
    });
  }

  function showResult() {
    questionNumber.textContent = "Our memories forever! ♡";

    questionText.textContent =
      "You made it through our childhood memory challenge!";

    answerButtons.innerHTML = "";
    quizFeedback.textContent = "";
    nextQuestion.hidden = true;
    quizResult.hidden = false;

    quizProgress.style.width = "100%";

    finalScore.textContent =
      `You remembered ${score} out of ${questions.length} memories!`;

    if (score === questions.length) {
      finalScore.textContent +=
        " Perfect! You remember every little thing about us! 🥹💕";

    } else if (score >= 3) {
      finalScore.textContent +=
        " Not bad! Our memories will always stay special! ♡";

    } else {
      finalScore.textContent +=
        " Hahaha! Looks like you need a childhood memory revision! 😂💕";
    }
  }

  function restartGame() {
    currentQuestion = 0;
    score = 0;
    showQuestion();
  }

  if (restartQuiz) {
    restartQuiz.addEventListener("click", restartGame);
  }

  showQuestion();


  // MUSIC BUTTON

  const audio = document.getElementById("audio");
  const musicButton = document.getElementById("music");

  if (musicButton && audio) {
    musicButton.addEventListener("click", async () => {
      if (audio.paused) {
        try {
          await audio.play();
          musicButton.textContent = "♫";
          musicButton.setAttribute("aria-label", "Pause music");
        } catch (error) {
          musicButton.textContent = "×";
          musicButton.setAttribute("aria-label", "Music unavailable");
        }
      } else {
        audio.pause();
        musicButton.textContent = "♫";
        musicButton.setAttribute("aria-label", "Play music");
      }
    });
  }


  // BACK TO TOP BUTTON

  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    if (!backToTop) return;

    if (window.scrollY > 400) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }


  // CLOSE POPUPS WITH ESCAPE

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (lightbox && lightbox.classList.contains("active")) {
        hideLightbox();
      }

      if (letterOverlay && letterOverlay.classList.contains("active")) {
        hideLetter();
      }
    }
  });

});
