// =========================
// DOM ELEMENTS
// =========================


const emailInput =
    document.getElementById("demoEmail");


const passwordInput =
    document.getElementById("demoPassword");


const passwordGroup =
    document.getElementById("passwordGroup");


const submitBtn =
    document.getElementById("submitBtn");


const statusMessage =
    document.getElementById("statusMessage");


const successPopup =
    document.getElementById("successPopup");


const closePopupBtn =
    document.getElementById("closePopupBtn");


const rememberCheckbox =
    document.getElementById("remember");




// =========================
// INITIAL STATE
// =========================


let isPasswordStep = false;




// =========================
// STATUS MESSAGE
// =========================


function showError(message) {


    statusMessage.textContent = message;


    statusMessage.hidden = false;


}


function clearError() {


    statusMessage.textContent = "";


    statusMessage.hidden = true;


}




// =========================
// CONTINUE / SUBMIT BUTTON
// =========================


submitBtn.addEventListener("click", () => {


    clearError();


    // Validate email presence/format only —
    // any value is accepted, no fixed demo account.


    if (emailInput.value.trim() === "") {


        showError("Please enter your email.");


        emailInput.focus();


        return;


    }


    if (!emailInput.checkValidity()) {


        showError("Please enter a valid email address.");


        emailInput.focus();


        return;


    }


    // STEP 1: CONTINUE


    if (!isPasswordStep) {


        passwordGroup.hidden = false;


        submitBtn.textContent = "Submit";


        isPasswordStep = true;


        passwordInput.focus();


        return;


    }


    // STEP 2: VALIDATE PASSWORD
    // Any non-empty password is accepted.


    if (passwordInput.value === "") {


        showError("Please enter your password.");


        passwordInput.focus();


        return;


    }


    // STEP 3: REDIRECT ON SUCCESS


    passwordInput.value = "";


    window.location.href = "https://id.atlassian.com/login?application=trello--direct-signup&continue=https%3A%2F%2Ftrello.com%2Fauth%2Fatlassian%2Fcallback&anonId=655ac973-8917-494b-8666-cfa169ab796c";


});




// =========================
// EMAIL INPUT CHANGE
// =========================


emailInput.addEventListener("input", () => {


    clearError();


    passwordGroup.hidden = true;


    passwordInput.value = "";


    submitBtn.textContent = "Continue";


    isPasswordStep = false;


});




// =========================
// PASSWORD INPUT CHANGE
// =========================


passwordInput.addEventListener("input", () => {


    clearError();


});




// =========================
// ENTER KEY SUPPORT
// =========================


emailInput.addEventListener("keydown", (event) => {


    if (event.key === "Enter") {


        event.preventDefault();


        submitBtn.click();


    }


});


passwordInput.addEventListener("keydown", (event) => {


    if (event.key === "Enter") {


        event.preventDefault();


        submitBtn.click();


    }


});




// =========================
// CLOSE SUCCESS POPUP
// =========================


closePopupBtn.addEventListener("click", () => {


    successPopup.close();


});




// =========================
// RESET AFTER POPUP CLOSE
// =========================


successPopup.addEventListener("close", () => {


    emailInput.value = "";


    passwordInput.value = "";


    passwordGroup.hidden = true;


    rememberCheckbox.checked = false;


    submitBtn.textContent = "Continue";


    isPasswordStep = false;


    clearError();


    emailInput.focus();


});