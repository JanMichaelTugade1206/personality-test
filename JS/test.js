document.addEventListener("DOMContentLoaded", function () {
  // Get the XML data
  var xmlhttp = new XMLHttpRequest();
  xmlhttp.onreadystatechange = function () {
    if (this.readyState == 4 && this.status == 200) {
      var xmlDoc = this.responseXML;
      var questions = xmlDoc.getElementsByTagName("question");
      images = xmlDoc.getElementsByTagName("image");

      var currentQuestionIndex = 0;
      var introvertPts = 0;
      var extrovertPts = 0;
      var result = "";
      var currentDate;
      var progressBar;

      function setCurrentDate() {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");
        currentDate = `${year}-${month}-${day}`;
      }

      // Call the function to set the current date
      setCurrentDate();

      // Set the current date to the dateInput element
      document.getElementById("dateInput").value = currentDate;

      function updateProgressBar() {
        var progressContainer = document.getElementById("progress-container");
        progressBar = document.getElementById("progress-bar");
        var percentComplete = (currentQuestionIndex / questions.length) * 110;
        progressBar.style.width = percentComplete + "%";
      }

      // Function to display the current question
      function displayQuestion() {
        var currentQuestion = questions[currentQuestionIndex];
        var questionId = currentQuestion.getAttribute("id");
        var questionText =
          currentQuestion.getElementsByTagName("q")[0].textContent;
        var imageSrc =
          currentQuestion.getElementsByTagName("image")[0].textContent;
        var ans1 = currentQuestion.getElementsByTagName("ans1");
        var ans2 = currentQuestion.getElementsByTagName("ans2");

        // Preload the image for caching
        var img = new Image();
        img.src = imageSrc;

        // Update question and answer elements in the HTML
        document.getElementById("questionId").textContent = questionId;
        document.getElementById("questionText").textContent = questionText;
        document.getElementById("questionImage").src = imageSrc;
        document.getElementById("yesBtn").textContent = ans1[0].textContent;
        document.getElementById("noBtn").textContent = ans2[0].textContent;
        updateProgressBar();
      }

      function handleAnswer(answer) {
        // Process the answer here (e.g., store the response, perform calculations, etc.)
        console.log("Answer:", answer);
        if (currentQuestionIndex >= 0 && currentQuestionIndex < 7) {
          if (answer == true) {
            introvertPts++;
          } else {
            extrovertPts++;
          }
        } else if (currentQuestionIndex >= 7 && currentQuestionIndex < 15) {
          if (answer == true) {
            extrovertPts++;
          } else {
            introvertPts++;
          }
        }

        // Move to the next question
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
          displayQuestion();
        } else {
          // If all questions are finished, process the results
          // Hide all the elements from the questionsContainer
          var questionText = document.getElementById("questionText");
          questionText.textContent = "You are an " + calculateResult();
          var questionId = document.getElementById("questionId");
          questionId.style.display = "none";
          var questionImage = document.getElementById("questionImage");
          questionImage.style.display = "";
          var yesBtn = document.getElementById("yesBtn");
          yesBtn.style.display = "none";
          var noBtn = document.getElementById("noBtn");
          noBtn.style.display = "none";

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

          var imgContainer = document.getElementById("questionImage");

var introvertImg = new Image();
introvertImg.src = "Resources/introvert.gif";

var extrovertImg = new Image();
extrovertImg.src = "Resources/extrovert.gif";

introvertImg.addEventListener('load', function() {
  var introvertCanvas = document.createElement('canvas');
  var introvertContext = introvertCanvas.getContext('2d');
  introvertContext.drawImage(introvertImg, 0, 0);
  var introvertDataURL = introvertCanvas.toDataURL();

  localStorage.setItem('introvertImage', introvertDataURL);

  var introvertStoredImage = localStorage.getItem('introvertImage');
  var introvertImgElement = document.createElement('img');
  introvertImgElement.src = introvertStoredImage;
  imgContainer.appendChild(introvertImgElement);
});

extrovertImg.addEventListener('load', function() {
  var extrovertCanvas = document.createElement('canvas');
  var extrovertContext = extrovertCanvas.getContext('2d');
  extrovertContext.drawImage(extrovertImg, 0, 0);
  var extrovertDataURL = extrovertCanvas.toDataURL();

  localStorage.setItem('extrovertImage', extrovertDataURL);

  var extrovertStoredImage = localStorage.getItem('extrovertImage');
  var extrovertImgElement = document.createElement('img');
  extrovertImgElement.src = extrovertStoredImage;
  imgContainer.appendChild(extrovertImgElement);
});

if (calculateResult() == "Introvert") {
  var introvertStoredImage = localStorage.getItem('introvertImage');
  imgContainer.src = introvertStoredImage;
} else {
  var extrovertStoredImage = localStorage.getItem('extrovertImage');
  imgContainer.src = extrovertStoredImage;
}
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
            questionId.style.display = "block";
            // Reset the currentQuestionIndex and introvertPts/extrovertPts variables to their initial values
            currentQuestionIndex = 0;
            introvertPts = 0;
            extrovertPts = 0;
            // Show the "Yes" and "No" buttons
            saveBtn.remove();
            tryAgainBtn.remove();
            homeBtn.remove();

            document.getElementById("ageInput").value = "";
            document.getElementById("nameInput").value = "";
            document.getElementById("genderInput").value = "";

            document.getElementById("yesBtn").style.display = "block";
            document.getElementById("noBtn").style.display = "block";

            imgContainer.src = "/Resources/question1.png";

            progressBar.style.width = "0%";

            currentQuestionIndex = 0;
            introvertPts = 0;
            extrovertPts = 0;

            displayQuestion();
          });
          homeBtn.addEventListener("click", function () {
            // Redirect to the "index.html" page
            window.location.pathname = "index.html";
          });

          console.log("End of questionnaire");
        }
      }

      displayQuestion();

      document
        .getElementById("startButton")
        .addEventListener("click", function () {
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
          }
        });

      // Add event listeners to buttons
      document.getElementById("yesBtn").addEventListener("click", function () {
        // Handle Yes button click
        handleAnswer(true);
      });
      document.getElementById("noBtn").addEventListener("click", function () {
        // Handle No button click
        handleAnswer(false);
      });

      function calculateResult() {
        if (introvertPts > extrovertPts) {
          result = "Introvert";
        } else {
          result = "Extrovert";
        }
        return result;
      }
    }
  };
  document.addEventListener("DOMContentLoaded", function () {
    // Function to get the current date in the format YYYY-MM-DD
    function getCurrentDate() {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const day = String(now.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    }

    // Update the content of the <p> element with the current date
    document.getElementById("datetoday").innerText = getCurrentDate();
  });

  xmlhttp.open("GET", "../Resources/data.xml", true);
  xmlhttp.send();
});
