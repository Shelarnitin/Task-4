// CLIENT-SIDE ROUTING
function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(page).classList.add('active');
}

// PASSWORD STRENGTH CHECK
function checkPasswordStrength() {
  const password = document.getElementById('password').value;
  const strengthFill = document.getElementById('strengthFill');
  let strength = 0;

  if (password.match(/[a-z]/)) strength++;
  if (password.match(/[A-Z]/)) strength++;
  if (password.match(/[0-9]/)) strength++;
  if (password.match(/[^a-zA-Z0-9]/)) strength++;
  if (password.length >= 8) strength++;

  let width = (strength / 5) * 100;
  strengthFill.style.width = width + '%';
  if (strength <= 2) strengthFill.style.background = 'red';
  else if (strength === 3) strengthFill.style.background = 'orange';
  else if (strength >= 4) strengthFill.style.background = 'green';
}

// COMPLEX FORM VALIDATION
function validateForm() {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const errorMsg = document.getElementById('errorMsg');
  errorMsg.textContent = '';

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    errorMsg.textContent = "Invalid email format.";
    return;
  }

  if (
    password.length < 8 ||
    !/[A-Z]/.test(password) ||
    !/[a-z]/.test(password) ||
    !/[0-9]/.test(password) ||
    !/[^A-Za-z0-9]/.test(password)
  ) {
    errorMsg.textContent = "Password too weak. Use upper, lower, number, and symbol.";
    return;
  }

  if (password !== confirmPassword) {
    errorMsg.textContent = "Passwords do not match.";
    return;
  }

  errorMsg.style.color = "green";
  errorMsg.textContent = "Registration successful!";
}

// LOGIN VALIDATION
function login() {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const error = document.getElementById('loginError');

  if (email === "" || password === "") {
    error.textContent = "Please fill in all fields.";
    return;
  }
  error.style.color = "green";
  error.textContent = "Login successful!";
}
