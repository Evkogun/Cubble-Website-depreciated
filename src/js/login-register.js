// ===========================
// Supabase Initialization
// ===========================
const supabaseUrl = "https://nwnszbtxvpbxkspcooyi.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im53bnN6YnR4dnBieGtzcGNvb3lpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMzODQwNDMsImV4cCI6MjA2ODk2MDA0M30.RykiTWCvNpDUe_EiPbo3_lduV5gXxO2e5b6tTPDClIE";
const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

// ===========================
// Select Elements
// ===========================
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const showRegisterLink = document.getElementById('showRegister');
const showLoginLink = document.getElementById('showLogin');

const showPasswordCheckbox = document.getElementById('showPassword');
const loginPassword = document.getElementById('loginPassword');
const registerPassword = document.getElementById('registerPassword');
const registerConfirmPassword = document.getElementById('registerConfirmPassword');

// ===========================
// Form Switching
// ===========================
showRegisterLink.addEventListener('click', (e) => {
  e.preventDefault();
  loginForm.classList.remove('active');
  registerForm.classList.add('active');
});
showLoginLink.addEventListener('click', (e) => {
  e.preventDefault();
  registerForm.classList.remove('active');
  loginForm.classList.add('active');
});

// ===========================
// Show / Hide Password
// ===========================
showPasswordCheckbox.addEventListener('change', () => {
  const type = showPasswordCheckbox.checked ? 'text' : 'password';
  if (loginPassword) loginPassword.type = type;
  if (registerPassword) registerPassword.type = type;
  if (registerConfirmPassword) registerConfirmPassword.type = type;
});

// ===========================
// Register
// ===========================
registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('registerEmail').value.trim();
  const password = registerPassword.value.trim();
  const confirmPassword = registerConfirmPassword.value.trim();

  if (!email || !password || !confirmPassword) {
    alert('Please fill in all fields.');
    return;
  }
  if (password !== confirmPassword) {
    alert('Passwords do not match.');
    return;
  }

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: "http://127.0.0.1:5500/src/HTML/confirm.html"
      }
    });

    if (error) throw error;

    alert('Sign-up successful! Check your email to confirm your account.');
    console.log('New user (auth):', data);

    registerForm.reset();
    registerForm.classList.remove('active');
    loginForm.classList.add('active');

  } catch (err) {
    console.error('Signup error:', err);
    alert('Signup failed: ' + err.message);
  }
});

// ===========================
// Login
// ===========================
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = loginPassword.value.trim();

  if (!email || !password) {
    alert('Please enter both email and password.');
    return;
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    if (error) throw error;

    alert('Login successful!');
    console.log('User session:', data.session);

  } catch (err) {
    console.error('Login error:', err);
    alert('Login failed: ' + err.message);
  }
});
