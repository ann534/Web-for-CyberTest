import './Loading.css'

function Loading({ 
  size = 'medium', 
  text = 'Loading...', 
  fullScreen = false,
  overlay = false 
}) {
  const sizeClasses = {
    small: 'loading-small',
    medium: 'loading-medium', 
    large: 'loading-large'
  }

  const containerClass = `loading-container ${fullScreen ? 'loading-fullscreen' : ''} ${overlay ? 'loading-overlay' : ''}`

  return (
    <div className={containerClass}>
      <div className={`loading-spinner ${sizeClasses[size]}`}>
        <div className="spinner"></div>
        <div className="loading-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
      {text && <p className="loading-text">{text}</p>}
    </div>
  )
}

export default Loading