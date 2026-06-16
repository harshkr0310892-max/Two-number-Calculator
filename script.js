/**
 * Main calculation function triggered by UI button clicks.
 * Handles form validation, data type conversion, operation routing, and safety checks.
 * 
 * The mathematical operator character ('+', '-', '*', or '/') passed from the clicked button.
 */
function calc(ops) {
    // 1. DOM Data Extraction: Retrieve raw string values from the respective input fields
    const firstint = document.getElementById("first").value;
    const secondint = document.getElementById("second").value;
    const result = document.getElementById("results");

    // 2. Input Validation Guard: Verify that neither field has been submitted blank
    if (firstint === "" || secondint === "") {
        alert("Please enter a valid number and do not leave the fields blank.");
    } else {
        // 3. Type Casting: Convert text-based string values into base-10 numerical integers
        const first = parseInt(firstint);
        const second = parseInt(secondint);
        const message = "Here is the result:--";
        
        // 4. UI Styling Modification: Dynamically update CSS color property for successful feedback
        result.style.color = "green";

        // 5. Conditional Switch Evaluation: Match and execute code based on the selected operator symbol
        switch (true) {
            case ops === '+':
                // Perform addition and update the UI container text
                result.innerText = `${message}${first + second}`;
                break;
            case ops === '-':
                // Perform subtraction and update the UI container text
                result.innerText = `${message}${first - second}`;
                break;
            case ops === '*':
                // Perform multiplication and update the UI container text
                result.innerText = `${message}${first * second}`;
                break;
            case ops === '/':
                // 6. Zero-Division Safety Guard: Prevent mathematical infinity errors or invalid operations
                if (second === 0 || first === 0) {
                    alert("Sorry, but you cannot enter zero(0) for division.");
                } else {
                    // Perform division and update the UI container text
                    result.innerText = `${message}${first / second}`;
                }
                break;
            // 7. Error Handling Fallback: Executes if an unrecognized or malicious operator value bypasses the UI
            default:
                result.innerText = `Something went wrong`;
                break;
        }
    }
}