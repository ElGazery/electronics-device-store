import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

const NavigationDebug = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1)
    } else {
      navigate('/')
    }
  }

  // Only show in development
  if (import.meta.env.PROD) {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 bg-black bg-opacity-75 text-white p-2 rounded text-xs z-50">
      <div className="flex items-center space-x-2 mb-1">
        <button 
          onClick={handleBack}
          className="flex items-center space-x-1 hover:text-blue-300"
        >
          <ArrowLeft className="w-3 h-3" />
          <span>Back</span>
        </button>
      </div>
      <div>Path: {location.pathname}</div>
      <div>Search: {location.search}</div>
    </div>
  )
}

export default NavigationDebug