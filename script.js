function registerUser() {
  //Cancel everything
  function cancelCheck(value) {
    if (value === null) {
      alert("Registration canceled");
      return true;
    }
    return;
  }

  //Full name
  let fullName = prompt("Enter your full name(first and last name)");
  if (cancelCheck(fullName)) return;

  while (fullName.trim().split(" ").length < 2) {
    fullName = prompt("Invalid name. Enter your first and last name");
    if (cancelCheck(fullName)) return;
  }

  //Email
  let email = prompt("Enter your email address");
  if (cancelCheck(email)) return;

  while (!email.includes("@") || !email.includes(".")) {
    email = prompt("Enter a valid email");
    if (cancelCheck(email)) return;
  }

  //Password
  const passwordpattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;

  let password = prompt(
    "Enter your password (At least 8 characters, with one uppercase letter, one number, and one special character.)"
  );
  if (cancelCheck(password)) return;

  while (!passwordpattern.test(password)) {
    password = prompt("Invalid password.\nTry again");
    if (cancelCheck(password)) return;
  }

  //Confirm password
  let confirmPassword = prompt("Confirm your password");
  if (cancelCheck(confirmPassword)) return;

  while (confirmPassword !== password) {
    confirmPassword = prompt("password not match");
    if (cancelCheck(confirmPassword)) return;
  }

  //Age
  let age = prompt("Enter you age");
  if (cancelCheck(age)) return;

  while (isNaN(age) || age < 18) {
    age = prompt("Invalid age. You must be 18 or above");
    if (cancelCheck(age)) return;
  }

  alert("Registration Successful");
}

registerUser();
