// ==========================
// SIGNUP
// ==========================

function signup() {

  const name =
    document.getElementById(
      "signupName"
    ).value;

  const email =
    document.getElementById(
      "signupEmail"
    ).value;

  const password =
    document.getElementById(
      "signupPassword"
    ).value;

  // VALIDATION

  if (
    name === "" ||
    email === "" ||
    password === ""
  ) {

    alert("Please fill all fields");

    return;

  }

  // USER OBJECT

  const user = {

    name,
    email,
    password

  };

  // SAVE USER

  localStorage.setItem(
    "portfolioUser",
    JSON.stringify(user)
  );

  // LOGIN SESSION

  localStorage.setItem(
    "isLoggedIn",
    "true"
  );

  alert("Signup Successful 🔥");

  // REDIRECT

  window.location.href =
    "dashboard.html";

}

// ==========================
// LOGIN
// ==========================

function login() {

  const email =
    document.getElementById(
      "loginEmail"
    ).value;

  const password =
    document.getElementById(
      "loginPassword"
    ).value;

  // GET USER

  const savedUser =
    JSON.parse(
      localStorage.getItem(
        "portfolioUser"
      )
    );

  // CHECK USER

  if (
    savedUser &&
    email === savedUser.email &&
    password === savedUser.password
  ) {

    // LOGIN SESSION

    localStorage.setItem(
      "isLoggedIn",
      "true"
    );

    alert("Login Successful 😎");

    // REDIRECT

    window.location.href =
      "dashboard.html";

  }

  else {

    alert(
      "Invalid Email or Password"
    );

  }

}

// ==========================
// CHECK LOGIN
// ==========================

function checkLogin() {

  const isLoggedIn =
    localStorage.getItem(
      "isLoggedIn"
    );

  if (isLoggedIn !== "true") {

    window.location.href =
      "login.html";

  }

}

// ==========================
// LOGOUT
// ==========================

function logout() {

  localStorage.removeItem(
    "isLoggedIn"
  );

  alert("Logged Out");

  window.location.href =
    "login.html";

}