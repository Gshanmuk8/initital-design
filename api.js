// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// Utility Functions
const showMessage = (elementId, message, type = 'info') => {
  const element = document.getElementById(elementId);
  element.className = `mt-4 p-3 rounded-xl text-center text-sm ${
    type === 'error' ? 'bg-red-500/20 text-red-100 border border-red-400/30' :
    type === 'success' ? 'bg-green-500/20 text-green-100 border border-green-400/30' :
    'bg-blue-500/20 text-blue-100 border border-blue-400/30'
  }`;
  element.textContent = message;
  element.classList.remove('hidden');
};

const hideMessage = (elementId) => {
  document.getElementById(elementId).classList.add('hidden');
};

const setLoading = (buttonId, isLoading) => {
  const button = document.getElementById(buttonId);
  button.disabled = isLoading;
  if (isLoading) {
    button.innerHTML = '<div class="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>Loading...';
  }
};

const getToken = () => localStorage.getItem('token');
const setToken = (token) => localStorage.setItem('token', token);
const removeToken = () => localStorage.removeItem('token');
const getUser = () => JSON.parse(localStorage.getItem('user') || '{}');
const setUser = (user) => localStorage.setItem('user', JSON.stringify(user));
const removeUser = () => localStorage.removeItem('user');

// API Functions
const apiCall = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getToken();
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    },
    ...options
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }
    
    return data;
  } catch (error) {
    throw error;
  }
};

// Authentication Functions
const signup = async (name, email, password) => {
  return await apiCall('/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ name, email, password })
  });
};

const login = async (email, password) => {
  return await apiCall('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
};

const updateProfile = async (age, fromLocation, toLocation) => {
  return await apiCall('/profile/update', {
    method: 'POST',
    body: JSON.stringify({ age, fromLocation, toLocation })
  });
};

const getUserProfile = async () => {
  try {
    console.log('Getting user profile with token:', getToken() ? 'Token exists' : 'No token');
    const response = await apiCall('/profile/me', {
      method: 'GET'
    });
    console.log('getUserProfile response:', response);
    return response;
  } catch (error) {
    console.error('getUserProfile error:', error);
    throw error;
  }
};

const logout = () => {
  removeToken();
  removeUser();
  window.location.href = '/login.html';
};

// Check if user is authenticated
const isAuthenticated = () => {
  return getToken() !== null;
};

// Redirect if not authenticated
const requireAuth = () => {
  const token = getToken();
  console.log('requireAuth check - token exists:', !!token);
  
  if (!token) {
    console.log('No token found - redirecting to login');
    window.location.href = '/login.html';
    return false;
  }
  
  // Additional check - make sure token is not just an empty string
  if (token.length < 10) {
    console.log('Invalid token - redirecting to login');
    removeToken();
    removeUser();
    window.location.href = '/login.html';
    return false;
  }
  
  console.log('Authentication check passed');
  return true;
};