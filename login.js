// Login functionality
document.addEventListener('DOMContentLoaded', function() {
  const loginForm = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const loginBtn = document.getElementById('loginBtn');

  // Check if user is already logged in
  if (isAuthenticated()) {
    window.location.href = '/home';
    return;
  }

  loginForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Basic validation
    if (!email || !password) {
      showMessage('statusMessage', 'Please fill in all fields', 'error');
      return;
    }

    try {
      setLoading('loginBtn', true);
      hideMessage('statusMessage');

      const response = await login(email, password);
      
      if (response.success) {
        // Store token and user data
        setToken(response.token);
        setUser(response.user);
        
        showMessage('statusMessage', 'Login successful! Redirecting...', 'success');
        
        // Redirect based on profile completion
        setTimeout(() => {
          if (response.user.digitalIdCreated) {
            window.location.href = '/home';
          } else {
            window.location.href = '/profile';
          }
        }, 1500);
      }
    } catch (error) {
      showMessage('statusMessage', error.message, 'error');
    } finally {
      loginBtn.disabled = false;
      loginBtn.textContent = 'Login';
    }
  });

  // Add enter key support
  [emailInput, passwordInput].forEach(input => {
    input.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        loginForm.dispatchEvent(new Event('submit'));
      }
    });
  });
});