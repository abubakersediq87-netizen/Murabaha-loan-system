import { useState } from 'react'

interface LoginProps {
  onLogin: (username: string, password: string) => Promise<boolean>;
}

const Login = ({ onLogin }: LoginProps) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    
    try {
      const success = await onLogin(username, password)
      if (!success) {
        setError('ناسم کارن نوم یا پاسورډ')
      }
    } catch  {
      setError('د ننوتلو په وخت کې تېروتنه رامنځته شوه')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-header">
        <div className="login-logo">
          <i className="fas fa-hand-holding-usd"></i>
        </div>
        <h1>د بدري مرابحه قرضه سیستم</h1>
        <p>د امنیت لپاره ننوځئ</p>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">کارن نوم</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="خپل کارن نوم ولیکئ"
            disabled={isLoading}
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password">پاسورډ</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="خپل پاسورډ ولیکئ"
            disabled={isLoading}
          />
        </div>
        
        <button type="submit" disabled={isLoading}>
          {isLoading ? <div className="loader"></div> : <i className="fas fa-sign-in-alt"></i>}
          {isLoading ? 'ننوتل...' : 'ننوتل'}
        </button>
      </form>
      
      {error && (
        <div className="alert-card danger">
          <i className="fas fa-exclamation-triangle"></i>
          <div>
            <div className="notification-title">ناسم کارن نوم یا پاسورډ</div>
            <div className="notification-desc">{error}</div>
          </div>
        </div>
      )}
      
      <div className="login-info">
        <p>د ننوتلو لپاره لارښوونې:</p>
        <p>کارن نوم: <strong>admin</strong> | پاسورډ: <strong>1234</strong></p>
      </div>
    </div>
  )
}

export default Login