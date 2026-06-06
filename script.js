// This function shows the required welcome alert when the signup page loads.
function showWelcomeMessage() {
  alert("Welcome to the Voltdrive Corporation Ltd.- Newsletter Signup");
}

// This function checks that both name fields are filled in before submission.
function validateSignupForm() {
  var firstNameInput = document.getElementById("firstName");
  var lastNameInput = document.getElementById("lastName");
  var firstName = firstNameInput.value.trim();
  var lastName = lastNameInput.value.trim();

  if (firstName === "") {
    alert("Please enter your First Name before submitting the form.");
    firstNameInput.focus();
    return false;
  }

  if (lastName === "") {
    alert("Please enter your Last Name before submitting the form.");
    lastNameInput.focus();
    return false;
  }

  alert("Thank you for signing up to the Voltdrive newsletter.");
  return true;
}
