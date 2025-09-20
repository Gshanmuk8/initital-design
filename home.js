// Home page functionality with Digital ID Card
document.addEventListener('DOMContentLoaded', function() {
  // Require authentication
  if (!requireAuth()) return;

  // API Configuration
  const API_BASE_URL = 'http://localhost:5000/api';

  const digitalIdCard = document.getElementById('digitalIdCard');
  const loadingState = document.getElementById('loadingState');
  const noProfileState = document.getElementById('noProfileState');
  const userWelcome = document.getElementById('userWelcome');
  const logoutBtn = document.getElementById('logoutBtn');
  const editProfileBtn = document.getElementById('editProfileBtn');

  // Initialize page with delay to ensure token is properly set
  setTimeout(() => {
    loadUserProfile();
  }, 100);

  async function loadUserProfile() {
    try {
      // Clear any cached data and force fresh fetch
      console.log('Loading fresh user profile...');
      
      // First check localStorage for basic info
      const cachedUser = getUser();
      console.log('Cached user from localStorage:', cachedUser);
      
      if (cachedUser && cachedUser.name) {
        userWelcome.textContent = `Welcome, ${cachedUser.name}`;
      }
      
      // Force fresh data from server with cache-busting
      const response = await fetch(`${API_BASE_URL}/profile/me?t=${Date.now()}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache',
          'Authorization': `Bearer ${getToken()}`
        }
      });
      
      const data = await response.json();
      console.log('Fresh profile response:', data);
      
      if (data.success) {
        const user = data.user;
        console.log('Fresh user data:', user);
        
        setUser(user); // Update local storage with fresh data
        
        // Update welcome message
        userWelcome.textContent = `Welcome, ${user.name}`;
        
        // Hide loading state
        loadingState.classList.add('hidden');
        
        // Force display of Digital ID if we have the required data
        // The server is sending correct data, so let's trust it
        console.log('Checking if profile is complete...');
        console.log('digitalIdCreated:', user.digitalIdCreated);
        console.log('age:', user.age);
        console.log('fromLocation:', user.fromLocation);
        console.log('toLocation:', user.toLocation);
        
        // Simple check - if digitalIdCreated is true, show the card
        if (user.digitalIdCreated === true) {
          console.log('digitalIdCreated is true - showing Digital ID card');
          displayDigitalIdCard(user);
        } else {
          console.log('digitalIdCreated is false - showing incomplete profile');
          noProfileState.classList.remove('hidden');
        }
      } else {
        throw new Error(data.message || 'Failed to load profile');
      }
    } catch (error) {
      console.error('Error loading profile:', error);
      
      // If it's an auth error, redirect to login
      if (error.message.includes('token') || error.message.includes('401') || error.message.includes('403')) {
        console.log('Authentication error - redirecting to login');
        logout();
        return;
      }
      
      loadingState.classList.add('hidden');
      noProfileState.classList.remove('hidden');
    }
  }

  function displayDigitalIdCard(user) {
    console.log('Displaying Digital ID card for:', user.name);
    
    // Make sure we have all the data, with fallbacks
    const name = user.name || 'User';
    const email = user.email || 'No email';
    const age = user.age || 'N/A';
    const fromLocation = user.fromLocation || 'Unknown';
    const toLocation = user.toLocation || 'Unknown';
    const userId = user.id || user._id || 'UNKNOWN';
    
    const cardHTML = `
      <div class="bg-gradient-to-br from-white/25 to-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 overflow-hidden">
        <!-- Card Header -->
        <div class="bg-gradient-to-r from-blue-600 to-blue-800 px-8 py-6 text-white">
          <div class="flex justify-between items-center">
            <div>
              <h3 class="text-2xl font-bold">Digital Tourist ID</h3>
              <p class="text-blue-100 text-sm">San#Loc Travel Platform</p>
            </div>
            <div class="text-right">
              <div class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl">
                🎫
              </div>
            </div>
          </div>
        </div>

        <!-- Card Body -->
        <div class="p-8">
          <div class="grid md:grid-cols-2 gap-8">
            <!-- Personal Information -->
            <div class="space-y-4">
              <div class="flex items-center space-x-4">
                <div class="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  ${name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h4 class="text-2xl font-bold text-white">${name}</h4>
                  <p class="text-blue-100">${email}</p>
                </div>
              </div>
              
              <div class="bg-white/10 rounded-xl p-4 border border-white/20">
                <div class="flex items-center space-x-3">
                  <span class="text-2xl">🎂</span>
                  <div>
                    <p class="text-white font-semibold">Age</p>
                    <p class="text-blue-100">${age} years old</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Trip Information -->
            <div class="space-y-4">
              <h5 class="text-xl font-bold text-white mb-4">🗺️ Trip Information</h5>
              
              <div class="bg-white/10 rounded-xl p-4 border border-white/20">
                <div class="flex items-center space-x-3">
                  <span class="text-2xl">📍</span>
                  <div>
                    <p class="text-white font-semibold">From</p>
                    <p class="text-blue-100">${fromLocation}</p>
                  </div>
                </div>
              </div>

              <div class="flex justify-center py-2">
                <div class="flex items-center space-x-2 text-white">
                  <div class="w-8 h-px bg-white/40"></div>
                  <span class="text-2xl">✈️</span>
                  <div class="w-8 h-px bg-white/40"></div>
                </div>
              </div>

              <div class="bg-white/10 rounded-xl p-4 border border-white/20">
                <div class="flex items-center space-x-3">
                  <span class="text-2xl">🎯</span>
                  <div>
                    <p class="text-white font-semibold">To</p>
                    <p class="text-blue-100">${toLocation}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Trip Summary -->
          <div class="mt-8 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-xl p-6 border border-white/20">
            <div class="text-center">
              <h5 class="text-xl font-bold text-white mb-2">🌟 Journey Summary</h5>
              <p class="text-lg text-blue-100">
                <span class="font-semibold">${fromLocation}</span>
                <span class="mx-3 text-white">→</span>
                <span class="font-semibold">${toLocation}</span>
              </p>
              <p class="text-sm text-blue-200 mt-2">Digital ID created on ${new Date().toLocaleDateString()}</p>
            </div>
          </div>

          <!-- QR Code Section (Placeholder) -->
          <div class="mt-6 text-center">
            <div class="inline-block bg-white p-4 rounded-xl shadow-lg">
              <div class="w-24 h-24 bg-gray-800 rounded-lg flex items-center justify-center text-white text-xs">
                QR CODE
              </div>
            </div>
            <p class="text-blue-100 text-sm mt-2">Scan for quick verification</p>
          </div>
        </div>

        <!-- Card Footer -->
        <div class="bg-white/10 px-8 py-4 border-t border-white/20">
          <div class="flex justify-between items-center text-sm">
            <p class="text-blue-100">ID: #SL${userId.toString().slice(-6).toUpperCase()}</p>
            <p class="text-blue-100">Valid for travel</p>
          </div>
        </div>
      </div>
    `;

    digitalIdCard.innerHTML = cardHTML;
  }

  // Event listeners
  logoutBtn.addEventListener('click', function() {
    if (confirm('Are you sure you want to logout?')) {
      logout();
    }
  });

  editProfileBtn.addEventListener('click', function() {
    window.location.href = '/profile';
  });
});