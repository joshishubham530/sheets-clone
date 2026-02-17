import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.tsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { GlobalStyles } from '@/styles/GlobalStyles'
import { BrowserRouter } from 'react-router-dom'
import '@/index.css'

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <GlobalStyles />
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>,
)
