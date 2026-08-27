const form = document.querySelector("form");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  // console.log(event)
  const height = parseInt(document.getElementById("height").value);
  const weight = parseInt(document.getElementById("weight").value);
  const results = document.getElementById("result");
  const summary = document.getElementById("summary");

  if (height === "" || height <= 0 || isNaN(height)) {
    results.innerHTML = `Pls Enter a valid height ${height}`;
  } else if (weight === "" || weight <= 0 || isNaN(weight)) {
    results.innerHTML = `Pls Enter a valid weight ${weight}`;
  } else {
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);
    results.innerHTML = `<span>${bmi}</span>`;
    if (bmi < 18.6) {
      summary.innerHTML = "You are UnderWeight";
    } else if (bmi >= 18.6 && bmi <= 24.9) {
      summary.innerHTML = "Normal Range";
    } else {
      summary.innerHTML = "You are overweight";
    }
  }
});
