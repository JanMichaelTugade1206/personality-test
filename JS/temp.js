document.addEventListener("DOMContentLoaded", function() {
    const fileInput = document.getElementById("file-input");
    const startButton = document.getElementById("startButton");
    const yesButton = document.getElementById("yesBtn");
    const noButton = document.getElementById("noBtn");
    const questionID = document.getElementById("questionId");
    const questionText = document.getElementById("questionText");
    const imageElement = document.getElementById("questionImage");
    const progressBar = document.getElementById("progress-bar");
    
    let xmlDoc; // XML document
    let questionIndex = 0;
    let introvertPoints = 0;
    let extrovertPoints = 0;
    let result;
    let currentDate = getCurrentDate();
    document.getElementById("dateInput").value = currentDate;
    
    function getCurrentDate() {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const day = String(now.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    }
    
    function updateProgressBar() {
      const totalQuestions = xmlDoc.getElementsByTagName("question").length;
      progressBar.value = questionIndex + 1;
      progressBar.max = totalQuestions;
    }
    
    function displayQuestion() {
      const questions = xmlDoc.getElementsByTagName("question");
      const question = questions[questionIndex];
      const qstnId = question.getAttribute("id");
      const qstnTxt = question.getElementsByTagName("q")[0].textContent;
      const imageSrc = question.getElementsByTagName("image")[0].textContent;
      const answerOption1 = question.getElementsByTagName("ans1")[0];
      const answerOption2 = question.getElementsByTagName("ans2")[0];
      const image = new Image();
      image.src = imageSrc;
      
      questionID.textContent = qstnId;
      questionText.textContent = qstnTxt;
      imageElement.src = imageSrc;
      yesButton.textContent = answerOption1.textContent;
      noButton.textContent = answerOption2.textContent;
      
      // Preload image for caching
      image.addEventListener("load", function() {
        URL.revokeObjectURL(image.src);
      });
      
      updateProgressBar();
    }
    
    function handleAnswer(answer) {
      const questions = xmlDoc.getElementsByTagName("q");

      if (questionIndex >= 0 && questionIndex < 7) {
        if (answer == true) {
          introvertPoints++;
        } else {
          extrovertPoints++;
        }
      } else if (questionIndex >= 7 && questionIndex < 15) {
        if (answer == true) {
          extrovertPoints++;
        } else {
          introvertPoints++;
        }
      }

      console.log(introvertPoints);
      console.log(extrovertPoints);

      
      questionIndex++;
      
      if (questionIndex < questions.length) {
        displayQuestion();
      } else {
        processResults();
      }
    }
    
    function processResults() {
      // Hide certain elements
      yesButton.style.display = "none";
      noButton.style.display = "none";
      
      // Determine result based on points
      result = calculateResult(introvertPoints, extrovertPoints);
      
      // Display result message and buttons
      if (result == "introvert") {
        imageElement.src = "Resources/introvert.gif"
      } else {
        imageElement.src = "Resources/extrovert.gif"
      }
      questionText.textContent = `You are an ${result}!`

      showButtons();
      
      // Save result image in local storage
    }
    
    function calculateResult(introvertPoints, extrovertPoints) {
      if (introvertPoints > extrovertPoints) {
        return "introvert";
      } else if (extrovertPoints > introvertPoints) {
        return "extrovert";
      } else {
        return "ambivert";
      }
    }

    function showButtons() {
      var btnContainer = document.getElementById("btnContainer");
      var saveBtn = document.createElement("button");
      var tryAgainBtn = document.createElement("button");
      var homeBtn = document.createElement("button");
      saveBtn.id = "resultBtn";
      tryAgainBtn.id = "tryAgnBtn";
      homeBtn.id = "homeBtn";
      saveBtn.textContent = "Save Results";
      tryAgainBtn.textContent = "Try Again";
      homeBtn.textContent = "Home";
      btnContainer.appendChild(saveBtn);
      btnContainer.appendChild(tryAgainBtn);
      btnContainer.appendChild(homeBtn);

      saveBtn.addEventListener("click", function () {
        var age = document.getElementById("ageInput").value;
        var name = document.getElementById("nameInput").value;
        var gender = document.getElementById("genderInput").value;

        // Check if data already exists in local storage
        var storedEntries =
          JSON.parse(localStorage.getItem("saved results")) || [];

        // Checks data if it exists already
        var dataExists = storedEntries.some(function (entry) {
          return (
            entry.name === name &&
            entry.age === age &&
            entry.gender === gender
          );
        });

        if (!dataExists) {
          var newEntry = {
            name: name,
            age: age,
            gender: gender,
            result: result,
            date: currentDate,
          };

          // Add the new entry to the array
          storedEntries.push(newEntry);

          // Save the updated array back to local storage
          localStorage.setItem(
            "saved results",
            JSON.stringify(storedEntries)
          );

          alert("Results have been saved successfully!");
        } else {
          alert("Sorry! You can only save once.");
        }
      });

      tryAgainBtn.addEventListener("click", function () {
        // Show the personal info container and hide the questions container
        document.getElementById("personalInfoContainer").style.display =
          "block";
        document.getElementById("questionsContainer").style.display =
          "none";
        questionID.style.display = "block";
        // Reset the currentQuestionIndex and introvertPts/extrovertPts variables to their initial values
        questionIndex = 0;
        introvertPoints = 0;
        extrovertPoints = 0;
        // Show the "Yes" and "No" buttons
        saveBtn.remove();
        tryAgainBtn.remove();
        homeBtn.remove();

        document.getElementById("ageInput").value = "";
        document.getElementById("nameInput").value = "";
        document.getElementById("genderInput").value = "";

        document.getElementById("yesBtn").style.display = "block";
        document.getElementById("noBtn").style.display = "block";

        progressBar.style.width = "0%";

        currentQuestionIndex = 0;
        introvertPts = 0;
        extrovertPts = 0;

        displayQuestion();
      });

      homeBtn.addEventListener("click", function () {
        console.log('tangina mo')
        location.href = 'index.html';
      });
    }
    
    fileInput.addEventListener("change", function(event) {
      const selectedFile = event.target.files[0];
      const reader = new FileReader();
      
      reader.addEventListener("load", function(loadEvent) {
        const xmlData = loadEvent.target.result;
        const parser = new DOMParser();
        try {
          xmlDoc = parser.parseFromString(xmlData, "text/xml");
          console.log(xmlDoc);
        } catch(err) {
          console.error("Error parsing XML", err);
        }
        
        startButton.disabled = false;
      });
      
      reader.readAsText(selectedFile);
    });
    
    startButton.addEventListener("click", function(){
      var age = document.getElementById("ageInput").value;
      var name = document.getElementById("nameInput").value;
      var gender = document.getElementById("genderInput").value;

      if (!age || !name || !gender) {
        alert("Please fill out all the fields!");
      } else {
        var storedEntries =
          JSON.parse(localStorage.getItem("userEntries")) || [];

        // Create a new entry object
        var newEntry = {
          name: name,
          age: age,
          gender: gender,
          date: currentDate,
        };

        // Add the new entry to the array
        storedEntries.push(newEntry);

        // Save the updated array back to local storage
        localStorage.setItem("userEntries", JSON.stringify(storedEntries));

        // Hide the personal info container and display the questions container
        document.getElementById("personalInfoContainer").style.display =
          "none";
        document.getElementById("questionsContainer").style.display =
          "block";

          displayQuestion();
      }
    });
    
    yesButton.addEventListener("click", function() {
      handleAnswer(true);
    });
    
    noButton.addEventListener("click", function() {
      handleAnswer(false);
    });
  });