function calculateMacros() {
    // 1. Get User Inputs
    const gender = document.getElementById('gender').value;
    const age = parseFloat(document.getElementById('age').value);
    const weightKg = parseFloat(document.getElementById('weight').value);
    const heightCm = parseFloat(document.getElementById('height').value);
    const activity = parseFloat(document.getElementById('activity').value);
    const fatPercentInput = parseFloat(document.getElementById('fatPercent').value) / 100;

    // Validation: Ensure no fields are empty
    if (!age || !weightKg || !heightCm) {
        alert("Please fill in all fields correctly.");
        return;
    }

    // 2. Calculate TDEE (Mifflin-St Jeor Equation)
    // Male: (10 × weight) + (6.25 × height) - (5 × age) + 5
    // Female: (10 × weight) + (6.25 × height) - (5 × age) - 161
    let bmr;
    if (gender === 'male') {
        bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age) + 5;
    } else {
        bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age) - 161;
    }

    const tdee = bmr * activity;

    // Define Scenario Calories
    const calories = {
        maintenance: tdee,
        cutting: tdee - 500,
        bulking: tdee + 200
    };

    // 3. Conversions & Constants
    const weightLbs = weightKg * 2.20462;
    
    // Protein Calculation (Fixed for all scenarios based on body weight)
    // Formula: Weight in lbs * 0.8
    const proteinGrams = weightLbs * 0.8;
    const proteinCalories = proteinGrams * 4;

    // --- NEW: BMI Calculation ---
    const heightMeters = heightCm / 100;
    const bmi = weightKg / (heightMeters * heightMeters);
    const bmiRounded = bmi.toFixed(1);

    // Determine Category and Color Class
    let bmiCategory = '';
    let bmiClass = '';

    if (bmi < 18.5) {
        bmiCategory = 'Underweight';
        bmiClass = 'bmi-under';
    } else if (bmi >= 18.5 && bmi < 24.9) {
        bmiCategory = 'Normal Weight';
        bmiClass = 'bmi-normal';
    } else if (bmi >= 25 && bmi < 29.9) {
        bmiCategory = 'Overweight';
        bmiClass = 'bmi-over';
    } else {
        bmiCategory = 'Obese';
        bmiClass = 'bmi-obese';
    }

    // 4. Calculate Table Data
    // We updated this function to accept a 'rowClass' for the color
    function getMacroRow(goal, totalCals, rowClass) {
        // Fats Calculation: 20% of Total Cals
        const fatCalories = totalCals * fatPercentInput;
        const fatGrams = fatCalories / 9;

        // Carbs Calculation: Remainder
        // Total - (Protein Cals + Fat Cals)
        const remainingCals = totalCals - (proteinCalories + fatCalories);
        const carbGrams = remainingCals / 4;

        return `
            <tr class="${rowClass}">
                <td>${goal}</td>
                <td>${Math.round(totalCals)}</td>
                <td>${Math.round(proteinGrams)}</td>
                <td>${Math.round(fatGrams)}</td>
                <td>${Math.round(carbGrams)}</td>
            </tr>
        `;
    }

    // 5. Render Results
    const tableBody = document.getElementById('results-table-body');
    
    // We now pass the specific class names (row-maintenance, row-cutting, row-bulking)
    tableBody.innerHTML = 
        getMacroRow('Maintenance', calories.maintenance, 'row-maintenance') +
        getMacroRow('Cutting (-500)', calories.cutting, 'row-cutting') +
        getMacroRow('Bulking (+200)', calories.bulking, 'row-bulking');

// Update the Stats Container
    document.getElementById('weight-display').innerText = `${weightKg} kg / ${Math.round(weightLbs)} lbs`;
    document.getElementById('bmi-display').innerText = bmiRounded;
    // Update the Stats Container
    document.getElementById('weight-display').innerText = `${weightKg} kg / ${Math.round(weightLbs)} lbs`;
    document.getElementById('bmi-display').innerText = bmiRounded;
    
    // Get the element
    const bmiTextElement = document.getElementById('bmi-category');
    
    // Set the text
    bmiTextElement.innerText = bmiCategory;
    
    // Remove old colors (in case they re-calculate) and add the new one
    bmiTextElement.className = 'stat-value ' + bmiClass;

    // (Keep the rest of your code the same: results-table-body, revealing the area, etc.)

    // Reveal the results section
    document.getElementById('results-area').classList.remove('hidden');
}

function downloadResults() {
    // UPDATED: We now target only the specific printable wrapper
    const element = document.getElementById("printable-area"); 

    html2canvas(element, {
        backgroundColor: "#ffffff", // Ensures the background is white
        scale: 2 // OPTIONAL: This makes the image higher quality (sharper text)
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = 'My-PCF-Results.png';
        link.href = canvas.toDataURL("image/png");
        link.click();
    });
}

function resetCalculator() {
    // 1. Reset Input Fields
    document.getElementById('age').value = '';
    document.getElementById('weight').value = '';
    document.getElementById('height').value = '';
    
    // 2. Reset Dropdowns to Default
    document.getElementById('gender').value = 'male';
    document.getElementById('activity').value = '1.2';
    document.getElementById('fatPercent').value = '20';

    // 3. Hide the Results Area
    document.getElementById('results-area').classList.add('hidden');
}