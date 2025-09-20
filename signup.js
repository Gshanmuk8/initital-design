// Signup functionality
document.addEventListener('DOMContentLoaded', function() {
  const signupForm = document.getElementById('signupForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const signupBtn = document.getElementById('signupBtn');

  // Check if user is already logged in
  if (isAuthenticated()) {
    window.location.href = '/home';
    return;
  }

  signupForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Basic validation
    if (!name || !email || !password) {
      showMessage('statusMessage', 'Please fill in all fields', 'error');
      return;
    }

    if (name.length < 2) {
      showMessage('statusMessage', 'Name must be at least 2 characters long', 'error');
      return;
    }

    if (password.length < 6) {
      showMessage('statusMessage', 'Password must be at least 6 characters long', 'error');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showMessage('statusMessage', 'Please enter a valid email address', 'error');
      return;
    }

    try {
      setLoading('signupBtn', true);
      hideMessage('statusMessage');

      const response = await signup(name, email, password);
      
      if (response.success) {
        // Store token and user data
        setToken(response.token);
        setUser(response.user);
        
        showMessage('statusMessage', 'Account created successfully! Welcome email sent. Redirecting...', 'success');
        
        // Redirect to profile completion
        setTimeout(() => {
          window.location.href = '/profile';
        }, 2000);
      }
    } catch (error) {
      showMessage('statusMessage', error.message, 'error');
    } finally {
      signupBtn.disabled = false;
      signupBtn.textContent = 'Create Account';
    }
  });

  // Add enter key support
  [nameInput, emailInput, passwordInput].forEach(input => {
    input.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        signupForm.dispatchEvent(new Event('submit'));
      }
    });
  });
});