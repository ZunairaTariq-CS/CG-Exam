function togglePassword() {
  const pass = document.getElementById('password');
  pass.type = pass.type === 'password' ? 'text' : 'password';
}

function togglePassword() {
  const pass = document.getElementById('password');
  pass.type = pass.type === 'password' ? 'text' : 'password';
}

function validateForm() {
  const name = document.getElementById('fullname').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const gender = document.querySelector('input[name="gender"]:checked');
  const dob = document.getElementById('dob').value;
  const course = document.getElementById('course').value;
  const feedback = document.getElementById('feedback');

  // Reset feedback
  feedback.innerHTML = '';
  feedback.className = 'feedback';

  // Validation checks
  if (!name || !email || !password || !gender || !dob || !course) {
    feedback.innerHTML = '⚠ Please fill all fields.';
    feedback.classList.add('error');
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    feedback.innerHTML = '❌ Invalid email address.';
    feedback.classList.add('error');
    return;
  }

  // ✅ Success feedback
  feedback.innerHTML = '✅ Registration Successful!';
  feedback.classList.add('success');

  // ✅ Show popup message
  alert(`🎉 Registration Successful!\n\nWelcome, ${name}!\nYou have registered for the course: ${course}`);

  // Reset form
  document.getElementById('registrationForm').reset();
}

