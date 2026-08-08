import axios from 'axios'

// Rick and Morty API — free, public, no API key required.
// Docs: https://rickandmortyapi.com/documentation
export const api = axios.create({
  baseURL: 'https://rickandmortyapi.com/api',
  timeout: 10000,
})

// Centralized error normalization so every hook throws a friendly message.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 404) {
      return Promise.reject(new Error('No records match that scan.'))
    }
    if (error.code === 'ECONNABORTED') {
      return Promise.reject(new Error('The multiverse is not responding. Try again.'))
    }
    return Promise.reject(new Error('Signal lost while reaching the archive.'))
  }
)
