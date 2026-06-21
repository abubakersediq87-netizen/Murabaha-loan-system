interface HeaderProps {
  onLogout: () => void;
}

const Header = ({ onLogout }: HeaderProps) => {
  return (
    <header className="app-header">
      <button
  className="theme-toggle"
  id="theme-toggle"
  aria-label="د رنګ حالت بدلول"
  title="د رنګ حالت بدلول"
>
  <i className="fas fa-moon"></i>
</button>
      <div className="admin-panel">
        <button onClick={onLogout} className="secondary">
          <i className="fas fa-sign-out-alt"></i> وتل
        </button>
        <button id="backup-btn" className="secondary">
          <i className="fas fa-download"></i> ډیټا صادرول
        </button>
        <button id="restore-btn" className="secondary">
          <i className="fas fa-upload"></i> ډیټا واردول
        </button>
      </div>
      <div className="header-content">
        <h1 className="app-header-title">
          <i className="fas fa-hand-holding-usd"></i> د بدري مرابحه قرضه سیستم
        </h1>
        <p className="app-header-subtitle">د اسلامي اصولو په اساس د مرابحه قرضو مدیریت سیستم</p>
      </div>
    </header>
  )
}

export default Header