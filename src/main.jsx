import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import App from './App'
import './index.css'

// Setup Query Client
const queryClient = new QueryClient()

// Setup Redux Store (Minimal initial setup)
const store = configureStore({
  reducer: {
    // We will add reducers later
    theme: (state = { mode: 'light' }, action) => {
      if (action.type === 'TOGGLE_THEME') {
        return { mode: state.mode === 'light' ? 'dark' : 'light' } 
      }
      return state
    }
  },
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  </React.StrictMode>,
)
