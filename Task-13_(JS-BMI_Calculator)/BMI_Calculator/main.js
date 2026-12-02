
// Store original HTML content
let originalHeading = document.getElementById("heading").innerHTML;
let originalBMI = document.getElementById("bmi").innerHTML;
let originalCategory = document.getElementById("category").innerHTML;

// Calculate BMI
const calculateBMI = () => {

    // Get weight and height values
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;


    if (weight>0 && height>0) {

        // Convert height from cm to meters
        height = height / 100;

        // Calculate BMI
        let bmi = weight / (height * height);

        // Display BMI
        document.getElementById("bmi").innerHTML = bmi.toFixed(2);

        // Check BMI category
        if (bmi < 18.5) {
            document.getElementById("category").innerHTML = "Underweight";
            document.getElementById("category").style.color = "orange";
        }

        else if (bmi < 25) {
            document.getElementById("category").innerHTML = "Normal weight";
            document.getElementById("category").style.color = "green";
        }

        else if (bmi < 30) {
            document.getElementById("category").innerHTML = "Overweight";
            document.getElementById("category").style.color = "orange";
        }

        else {
            document.getElementById("category").innerHTML = "Obese";
            document.getElementById("category").style.color = "red";
        }

        document.getElementById("heading").innerHTML = "Your BMI";

    }

}


// Clear all values
const clearDisplay = () => {

    document.getElementById("weight").value = "";
    document.getElementById("height").value = "";

    document.getElementById("heading").innerHTML = originalHeading;
    document.getElementById("bmi").innerHTML = originalBMI;
    document.getElementById("category").innerHTML = originalCategory;

}
