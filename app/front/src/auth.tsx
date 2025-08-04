import { getToken } from './store/token';
import { Navigate } from 'react-router-dom'

export const AuthRoute = ({ children }) => {
  const isToken = getToken()

  if (isToken) {
    return <>{children}</>
  } else {
    return <Navigate to="/login" replace />
  }
}

