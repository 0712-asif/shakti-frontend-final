import axios from 'axios';

const API = axios.create({
  // Make sure this is your live Railway URL
  baseURL: 'https://courteous-growth-production.up.railway.app'
});

// This part automatically adds the login token to every request
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;