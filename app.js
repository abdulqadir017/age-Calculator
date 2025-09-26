
    function calculateBirthYear() {
      const age = document.getElementById("ageInput").value;
      const currentYear = new Date().getFullYear();

      if (age === "" || age <= 0) {
        document.getElementById("result").textContent = "pleace enter your right age";
        return;
      }

      const birthYear = currentYear - age;

      document.getElementById("result").textContent = 
       `${birthYear}`;
    
    }
