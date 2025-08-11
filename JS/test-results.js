// Test Results
let filters = {
  introvert: false,
  extrovert: false,
  male: false,
  female: false,
  teen: false,
  senior: false,
  adult: false,
};

// Load data from local storage
const data = JSON.parse(localStorage.getItem("saved results"));
if (data !== null) {
  displayResults(data);
}

function displayResults(results) {
  const resultsTable = document.getElementById("resultsTable");
  const resultsBody = document.getElementById("resultsBody");
  resultsBody.innerHTML = "";

  for (let i = 0; i < results.length; i++) {
    const result = results[i];
    const name = result.name;
    const gender = result.gender;
    const age = result.age;
    const date = result.date;
    const introvertExtrovert = result.result;

    const row = document.createElement("tr");
    row.innerHTML = `
          <td>${name}</td>
          <td>${gender}</td>
          <td>${age}</td>
          <td>${date}</td>
          <td>${introvertExtrovert}</td>
      `;
    resultsBody.appendChild(row);
  }

  const totalResults = document.getElementById("totalResults");
  totalResults.textContent = `Total Results: ${results.length}`;
}

function filterBy(filter) {
  const button = event.target;
  const isActive = button.classList.contains("active");
  button.classList.toggle("active");

  filters[filter] = !isActive;

  const results = document
    .getElementById("resultsTable")
    .getElementsByTagName("tr");
  for (let i = 1; i < results.length; i++) {
    const result = results[i];
    const gender = result.getElementsByTagName("td")[1].textContent;
    const age = result.getElementsByTagName("td")[2].textContent;
    const introvertExtrovert = result.getElementsByTagName("td")[4].textContent;

    const showResult =
      (!filters.introvert || introvertExtrovert === "Introvert") &&
      (!filters.extrovert || introvertExtrovert === "Extrovert") &&
      (!filters.male || gender === "male") &&
      (!filters.female || gender === "female") &&
      (!filters.teen || (Number(age) >= 0 && Number(age) <= 19)) &&
      (!filters.senior || Number(age) >= 60) &&
      (!filters.adult || (Number(age) >= 20 && Number(age) <= 59));

    result.style.display = showResult ? "table-row" : "none";
  }

  const filteredResults = Array.from(results)
    .slice(1)
    .filter((result) => result.style.display !== "none");
  const totalResults = document.getElementById("totalResults");
  totalResults.textContent = `TotalResults: ${filteredResults.length}`;
}

function resetFilters() {
  const buttons = document.getElementsByTagName("button");
  for (let i = 0; i < buttons.length; i++) {
    const button = buttons[i];
    button.classList.remove("active");
  }

  filters = {
    introvert: false,
    extrovert: false,
    male: false,
    female: false,
    teen: false,
    senior: false,
    adult: false,
  };

  const results = document
    .getElementById("resultsTable")
    .getElementsByTagName("tr");
  for (let i = 1; i < results.length; i++) {
    const result = results[i];
    result.style.display = "table-row";
  }

  const totalResults = document.getElementById("totalResults");
  totalResults.textContent = `Total Results: ${results.length - 1}`;
}

function updateTestCounter() {
  const data = JSON.parse(localStorage.getItem("saved results")) || [];

  const counterElement = document.getElementById("counter");
  counterElement.textContent = data.length;

  const dateElement = document.getElementById("datetoday");
  const now = new Date();
  dateElement.textContent = now.toLocaleDateString();
}
updateTestCounter();

function updateRatio() {
  const data = JSON.parse(localStorage.getItem("saved results")) || [];
  let introverts = 0;
  let extroverts = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i].result === "Introvert") {
      introverts++;
    } else if (data[i].result === "Extrovert") {
      extroverts++;
    }
  }

  const ratioElement = document.getElementById("ratio");
  ratioElement.textContent = `${introverts} : ${extroverts}`;
}
updateRatio();
