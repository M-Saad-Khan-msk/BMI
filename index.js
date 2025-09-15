
    document.getElementById("calcBtn").addEventListener("click", () => {
      let height = document.getElementById("height").value;
      let weight = document.getElementById("weight").value;
      let result = document.getElementById("bmiResult");

      if (height > 0 && weight > 0) {
        let bmi = (weight / ((height/100) * (height/100))).toFixed(2);
        result.textContent = bmi;
      } else {
        result.textContent = "Error";
      }
    });
  
