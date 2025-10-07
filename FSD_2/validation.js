function validateForm() {
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const errorMessages = [];

    // Helper function to check for empty or spaces only
    function isEmptyOrSpaces(str) {
        return str === null || str.match(/^ *$/) !== null;
    }

    // 1. Fields should not be empty (spaces count as empty)
    if (isEmptyOrSpaces(username)) {
        errorMessages.push("Username cannot be empty or spaces only.");
    }
    if (isEmptyOrSpaces(email)) {
        errorMessages.push("Email cannot be empty or spaces only.");
    }
    if (isEmptyOrSpaces(phone)) {
        errorMessages.push("Phone number cannot be empty or spaces only.");
    }
    if (isEmptyOrSpaces(password)) {
        errorMessages.push("Password cannot be empty or spaces only.");
    }
    if (isEmptyOrSpaces(confirmPassword)) {
        errorMessages.push("Confirm Password cannot be empty or spaces only.");
    }

    // If any empty errors found, show and return
    if (errorMessages.length > 0) {
        showErrors(errorMessages);
        return false;
    }

    // 2. Phone number validation: only digits and 10 digits exactly
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
        errorMessages.push("Phone number must be exactly 10 digits and numeric only.");
    }

    // 3. Password validations:
    // - length >=7
    // - at least one capital letter
    // - at least one digit
    // - at least one special char from (&,$,#,@)
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[&$#@]).{7,}$/;
    if (!passwordRegex.test(password)) {
        errorMessages.push("Password must be at least 7 characters long and contain at least one capital letter, one digit, and one special character (&,$,#,@).");
    }

    // 4. Password and Confirm Password must match
    if (password !== confirmPassword) {
        errorMessages.push("Password and Confirm Password do not match.");
    }

    // 5. Email validation with regex based on:
    // - letters before @ (at least one)
    // - exactly three letters between @ and .
    // - 2 or 3 letters after .
    // Pattern explained:
    // ^[a-zA-Z]+    --> one or more letters before @
    // @
    // [a-zA-Z]{3}   --> exactly three letters after @ before .
    // \.
    // [a-zA-Z]{2,3}$  --> 2 or 3 letters after .
    const emailRegex = /^[a-zA-Z]+@[a-zA-Z]{3}\.[a-zA-Z]{2,3}$/;
    if (!emailRegex.test(email)) {
        errorMessages.push("Email must be valid: letters before @, exactly 3 letters between @ and '.', and 2 or 3 letters after '.'.");
    }

    if (errorMessages.length > 0) {
        showErrors(errorMessages);
        return false;
    }

    alert("Registration Successful!");
    return true;
}

function showErrors(errors) {
    const errorDiv = document.getElementById('errorMessages');
    errorDiv.innerHTML = errors.join('<br>');
}
