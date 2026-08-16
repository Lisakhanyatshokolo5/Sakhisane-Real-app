import React from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Avatar } from '../components';

// ---- Brand ----
export function Brand() {
  return (
    <Link to="/" className="brand">
      <img src="/logo.png" alt="Sakhisane logo" className="brand-logo-img" />
      <span>
        SAKHISANE
        <div className="brand-sub">From Idea → Readiness → Opportunity</div>
      </span>
    </Link>
  );
}

// ---- Public Layout ----
export function PublicLayout() {
  return (
    <div>
      <nav className="public-nav">
        <Brand />
        <div className="public-nav-links">
          <Link to="/about">About</Link>
          <Link to="/how-it-works">How It Works</Link>
          <Link to="/for-entrepreneurs">For Entrepreneurs</Link>
          <Link to="/for-sponsors">For Sponsors</Link>
        </div>
        <div className="public-nav-actions">
          <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
          <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
        </div>
      </nav>
      <Outlet />
    </div>
  );
}

// ---- Entrepreneur Layout ----
export function EntrepreneurLayout() {
  const { entrepreneur, getUnreadNotifications, getUnreadMessages, getPendingConnections } = useApp();
  const unreadNotifs = getUnreadNotifications();
  const unreadMsgs = getUnreadMessages();
  const pendingConns = getPendingConnections().length;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Brand />
        <div className="nav-section">
          <div className="nav-label">Main</div>
          <NavLink to="/entrepreneur/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>🏠 Dashboard</NavLink>
          <NavLink to="/entrepreneur/learning" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>📚 Learning</NavLink>
          <NavLink to="/entrepreneur/business" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>📝 Business Builder</NavLink>
          <NavLink to="/entrepreneur/ai-coach" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>🤖 AI Coach</NavLink>
        </div>
        <div className="nav-section">
          <div className="nav-label">Connect</div>
          <NavLink to="/entrepreneur/matches" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>🎯 Matches</NavLink>
          <NavLink to="/entrepreneur/connections" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            🤝 Connections {pendingConns > 0 && <span className="nav-badge">{pendingConns}</span>}
          </NavLink>
          <NavLink to="/entrepreneur/messages" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            💬 Messages {unreadMsgs > 0 && <span className="nav-badge">{unreadMsgs}</span>}
          </NavLink>
          <NavLink to="/entrepreneur/notifications" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            🔔 Notifications {unreadNotifs > 0 && <span className="nav-badge">{unreadNotifs}</span>}
          </NavLink>
        </div>
        <div className="nav-section" style={{ marginTop: 'auto' }}>
          <div className="nav-label">Account</div>
          <NavLink to="/entrepreneur/profile" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>👤 Profile</NavLink>
          <NavLink to="/entrepreneur/settings" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>⚙️ Settings</NavLink>
          <Link to="/" className="nav-link">🚪 Logout</Link>
        </div>
      </aside>
      <main className="main-area">
        <div className="topbar">
          <div className="flex items-center gap-2">
            <Avatar initials={entrepreneur.avatar} gradient={entrepreneur.gradient} size={42} />
            <div>
              <div style={{ fontWeight: 'bold' }}>{entrepreneur.name}</div>
              <div className="small muted">{entrepreneur.businessName}</div>
            </div>
          </div>
          <div className="topbar-actions">
            <Link to="/entrepreneur/notifications" className="icon-btn">{unreadNotifs > 0 && <span className="dot" />}🔔</Link>
            <Link to="/entrepreneur/messages" className="icon-btn">{unreadMsgs > 0 && <span className="dot" />}💬</Link>
            <Link to="/" className="btn btn-secondary btn-sm">Logout</Link>
          </div>
        </div>
        <Outlet />
      </main>
      <nav className="bottom-nav">
        <NavLink to="/entrepreneur/dashboard" className={({ isActive }) => isActive ? 'active' : ''}><span className="bn-icon">🏠</span>Home</NavLink>
        <NavLink to="/entrepreneur/learning" className={({ isActive }) => isActive ? 'active' : ''}><span className="bn-icon">📚</span>Learn</NavLink>
        <NavLink to="/entrepreneur/ai-coach" className={({ isActive }) => isActive ? 'active' : ''}><span className="bn-icon">🤖</span>Coach</NavLink>
        <NavLink to="/entrepreneur/messages" className={({ isActive }) => isActive ? 'active' : ''}><span className="bn-icon">💬{unreadMsgs > 0 && <span className="bn-dot" />}</span>Msg</NavLink>
        <NavLink to="/entrepreneur/profile" className={({ isActive }) => isActive ? 'active' : ''}><span className="bn-icon">👤</span>Profile</NavLink>
      </nav>
    </div>
  );
}

// ---- Sponsor Layout ----
export function SponsorLayout() {
  const { sponsorProfile, getUnreadNotifications, getUnreadMessages, getPendingConnections } = useApp();
  const unreadNotifs = getUnreadNotifications();
  const unreadMsgs = getUnreadMessages();
  const pendingConns = getPendingConnections().length;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Brand />
        <div className="nav-section">
          <div className="nav-label">Main</div>
          <NavLink to="/sponsor/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>🏠 Dashboard</NavLink>
          <NavLink to="/sponsor/discover" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>🔍 Discover</NavLink>
          <NavLink to="/sponsor/matches" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>🎯 Matches</NavLink>
          <NavLink to="/sponsor/impact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>📈 Impact</NavLink>
        </div>
        <div className="nav-section">
          <div className="nav-label">Connect</div>
          <NavLink to="/sponsor/connections" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            🤝 Connections {pendingConns > 0 && <span className="nav-badge">{pendingConns}</span>}
          </NavLink>
          <NavLink to="/sponsor/messages" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            💬 Messages {unreadMsgs > 0 && <span className="nav-badge">{unreadMsgs}</span>}
          </NavLink>
          <NavLink to="/sponsor/notifications" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            🔔 Notifications {unreadNotifs > 0 && <span className="nav-badge">{unreadNotifs}</span>}
          </NavLink>
        </div>
        <div className="nav-section" style={{ marginTop: 'auto' }}>
          <div className="nav-label">Account</div>
          <NavLink to="/sponsor/profile" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>🏢 Profile</NavLink>
          <NavLink to="/sponsor/settings" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>⚙️ Settings</NavLink>
          <Link to="/" className="nav-link">🚪 Logout</Link>
        </div>
      </aside>
      <main className="main-area">
        <div className="topbar">
          <div className="flex items-center gap-2">
            <Avatar initials={sponsorProfile.avatar} gradient={sponsorProfile.gradient} size={42} />
            <div>
              <div style={{ fontWeight: 'bold' }}>{sponsorProfile.name}</div>
              <div className="small muted">{sponsorProfile.organisationType}</div>
            </div>
          </div>
          <div className="topbar-actions">
            <Link to="/sponsor/notifications" className="icon-btn">{unreadNotifs > 0 && <span className="dot" />}🔔</Link>
            <Link to="/sponsor/messages" className="icon-btn">{unreadMsgs > 0 && <span className="dot" />}💬</Link>
            <Link to="/" className="btn btn-secondary btn-sm">Logout</Link>
          </div>
        </div>
        <Outlet />
      </main>
      <nav className="bottom-nav">
        <NavLink to="/sponsor/dashboard" className={({ isActive }) => isActive ? 'active' : ''}><span className="bn-icon">🏠</span>Home</NavLink>
        <NavLink to="/sponsor/discover" className={({ isActive }) => isActive ? 'active' : ''}><span className="bn-icon">🔍</span>Discover</NavLink>
        <NavLink to="/sponsor/matches" className={({ isActive }) => isActive ? 'active' : ''}><span className="bn-icon">🎯</span>Matches</NavLink>
        <NavLink to="/sponsor/messages" className={({ isActive }) => isActive ? 'active' : ''}><span className="bn-icon">💬{unreadMsgs > 0 && <span className="bn-dot" />}</span>Msg</NavLink>
        <NavLink to="/sponsor/impact" className={({ isActive }) => isActive ? 'active' : ''}><span className="bn-icon">📈</span>Impact</NavLink>
      </nav>
    </div>
  );
}
