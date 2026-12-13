import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Provider } from 'react-redux'
import { store } from './app/store.ts'
import { RouterProvider } from 'react-router-dom'
import { router } from './routes/index.tsx'
import { tokenStorage } from './lib/tokenStorage.ts'
import { loadUser } from './features/auth/authSlice.ts'
import "@fontsource-variable/montserrat"
import "@fontsource-variable/fira-code"

if (tokenStorage.getAccess()) store.dispatch(loadUser())
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)


