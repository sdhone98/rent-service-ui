import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { RouterProvider } from 'react-router-dom'
import { store } from './app/store'
import { router } from './routes'
import '@fontsource-variable/montserrat'
import '@fontsource-variable/fira-code'
import './index.css'
import { Toaster } from './components/ui/sonner'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
      <Toaster richColors closeButton position="top-right" />
    </Provider>
  </StrictMode>,
)