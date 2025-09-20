// Profile completion functionality
document.addEventListener('DOMContentLoaded', function() {
  console.log('Profile page loaded');
  
  // Require authentication
  if (!requireAuth()) {
    console.log('Authentication failed - redirecting');
    return;
  }
  
  console.log('Authentication passed');

  const profileForm = document.getElementById('profileForm');
  const ageInput = document.getElementById('age');
  const fromLocationInput = document.getElementById('fromLocation');
  const toLocationInput = document.getElementById('toLocation');
  const profileBtn = document.getElementById('profileBtn');
  const logoutBtn = document.getElementById('logoutBtn');
  const welcomeMessage = document.getElementById('welcomeMessage');

  // Display welcome message
  const user = getUser();
  console.log('Current user:', user);
  
  if (user && user.name) {
    welcomeMessage.textContent = `Welcome, ${user.name}! 👋`;
  } else {
    console.log('No user data found - this might be the issue');
  }

  // Check if profile is already completed - but verify with server first
  if (user && user.digitalIdCreated) {
    console.log('LocalStorage shows profile completed, but let me verify with server first...');
    // Don't auto-redirect, let user try again in case localStorage is stale
  }
  
  console.log('Setting up form event listener');
  
  // Verify current user status with server (but don't auto-redirect)
  setTimeout(async () => {
    try {
      console.log('Verifying user status with server...');
      const response = await getUserProfile();
      if (response.success) {
        const serverUser = response.user;
        console.log('Server says user data:', serverUser);
        setUser(serverUser); // Update localStorage with fresh data
        
        // Just update the welcome message, don't auto-redirect
        if (serverUser.name) {
          welcomeMessage.textContent = `Welcome back, ${serverUser.name}! 👋`;
        }
        
        // Only show a message if profile is complete, but let user stay
        if (serverUser.digitalIdCreated && serverUser.age && serverUser.fromLocation && serverUser.toLocation) {
          console.log('Profile appears to be complete, but letting user stay on page');
          showMessage('statusMessage', 'Your profile seems complete! You can update it or go to home.', 'info');
          
          // Add a button to go to home instead of auto-redirecting
          const goHomeBtn = document.createElement('button');
          goHomeBtn.textContent = 'View My Digital ID';
          goHomeBtn.className = 'mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700';
          goHomeBtn.onclick = () => window.location.href = '/home';
          document.getElementById('statusMessage').appendChild(goHomeBtn);
        } else {
          console.log('Profile is incomplete - user can fill the form');
        }
      }
    } catch (error) {
      console.error('Error verifying user status:', error);
    }
  }, 500);

  profileForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const age = parseInt(ageInput.value);
    const fromLocation = fromLocationInput.value.trim();
    const toLocation = toLocationInput.value.trim();

    // Basic validation
    if (!age || !fromLocation || !toLocation) {
      showMessage('statusMessage', 'Please fill in all fields', 'error');
      return;
    }

    if (age < 1 || age > 120) {
      showMessage('statusMessage', 'Please enter a valid age between 1 and 120', 'error');
      return;
    }

    if (fromLocation.length < 2 || toLocation.length < 2) {
      showMessage('statusMessage', 'Location names must be at least 2 characters long', 'error');
      return;
    }

    try {
      setLoading('profileBtn', true);
      hideMessage('statusMessage');

      console.log('Sending profile update:', { age, fromLocation, toLocation });
      const response = await updateProfile(age, fromLocation, toLocation);
      console.log('Profile update response:', response);
      
      if (response.success) {
        // Update user data in localStorage
        setUser(response.user);
        console.log('Updated user in localStorage:', response.user);
        
        showMessage('statusMessage', 'Profile completed successfully! Creating your Digital ID...', 'success');
        
        // Redirect to home page with shorter delay
        setTimeout(() => {
          console.log('Redirecting to home page');
          window.location.href = '/home';
        }, 1500); // Reduced from 3000 to 1500ms
      }
    } catch (error) {
      console.error('Profile update error:', error);
      showMessage('statusMessage', error.message, 'error');
    } finally {
      profileBtn.disabled = false;
      profileBtn.innerHTML = 'Create My Digital ID';
    }
  });

  // Logout functionality
  logoutBtn.addEventListener('click', function() {
    if (confirm('Are you sure you want to logout?')) {
      logout();
    }
  });

  // Add enter key support
  [ageInput, fromLocationInput, toLocationInput].forEach(input => {
    input.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        profileForm.dispatchEvent(new Event('submit'));
      }
    });
  });
});