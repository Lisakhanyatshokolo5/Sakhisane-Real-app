import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Button, Card, Toggle } from '../components';

export function Settings({ role }: { role: 'entrepreneur' | 'sponsor' }) {
  const { user, entrepreneur, updateEntrepreneur, updatePrivacy, logout } = useApp();
  const [tab, setTab] = useState('account');
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [saved, setSaved] = useState(false);

  const saveAccount = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    { key: 'account', label: 'Account' },
    { key: 'profile', label: 'Profile' },
    { key: 'privacy', label: 'Privacy' },
    { key: 'notifications', label: 'Notifications' },
    { key: 'security', label: 'Security' },
    { key: 'logout', label: 'Logout' },
  ];

  const base = role === 'entrepreneur' ? '/entrepreneur' : '/sponsor';

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>Settings ⚙️</h1>
          <div className="subtitle">Manage your account, privacy and preferences</div>
        </div>
      </div>

      <div className="flex gap-1 mb-3" style={{ flexWrap: 'wrap' }}>
        {tabs.map(t => (
          <button
            key={t.key}
            className={`btn btn-sm ${tab === t.key ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-2">
        <Card>
          {tab === 'account' && (
            <div>
              <div className="card-title mb-3">Account Details</div>
              <div className="field">
                <label>Name</label>
                <input className="input" value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div className="field">
                <label>Email</label>
                <input className="input" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <Button variant="primary" onClick={saveAccount}>Save Changes</Button>
              {saved && <div className="badge badge-green mt-2">✓ Saved successfully</div>}
            </div>
          )}

          {tab === 'profile' && (
            <div>
              <div className="card-title mb-2">Profile Settings</div>
              <div className="field">
                <label>Show age in profile</label>
                <Toggle checked={true} onChange={() => {}} label="" />
              </div>
              <div className="field">
                <label>Show location in profile</label>
                <Toggle checked={true} onChange={() => {}} label="" />
              </div>
            </div>
          )}

          {tab === 'privacy' && (
            <div>
              <div className="card-title mb-1">Privacy Settings</div>
              <div className="small muted mb-2">Control what sponsors can see on your profile.</div>
              <Toggle
                checked={entrepreneur.privacy.showBusinessDescription}
                onChange={v => updatePrivacy({ ...entrepreneur.privacy, showBusinessDescription: v })}
                label="Show business description"
              />
              <Toggle
                checked={entrepreneur.privacy.showFundingRequirements}
                onChange={v => updatePrivacy({ ...entrepreneur.privacy, showFundingRequirements: v })}
                label="Show funding requirements"
              />
              <Toggle
                checked={entrepreneur.privacy.showEquipmentRequirements}
                onChange={v => updatePrivacy({ ...entrepreneur.privacy, showEquipmentRequirements: v })}
                label="Show equipment requirements"
              />
              <Toggle
                checked={entrepreneur.privacy.showMentorshipRequirements}
                onChange={v => updatePrivacy({ ...entrepreneur.privacy, showMentorshipRequirements: v })}
                label="Show mentorship requirements"
              />
              <Toggle
                checked={entrepreneur.privacy.shareDetailedBusinessPlan}
                onChange={v => updatePrivacy({ ...entrepreneur.privacy, shareDetailedBusinessPlan: v })}
                label="Share detailed business plan"
              />
            </div>
          )}

          {tab === 'notifications' && (
            <div>
              <div className="card-title mb-2">Notification Preferences</div>
              <Toggle checked={true} onChange={() => {}} label="Connection requests" />
              <Toggle checked={true} onChange={() => {}} label="New messages" />
              <Toggle checked={true} onChange={() => {}} label="New matches" />
              <Toggle checked={true} onChange={() => {}} label="Learning reminders" />
            </div>
          )}

          {tab === 'security' && (
            <div>
              <div className="card-title mb-2">Security</div>
              <div className="field">
                <label>Password</label>
                <input className="input" type="password" value="••••••••" onChange={() => {}} />
              </div>
              <Button variant="primary" onClick={saveAccount}>Update Password</Button>
            </div>
          )}

          {tab === 'logout' && (
            <div>
              <div className="card-title mb-2">Log out</div>
              <p className="small muted mb-3">Log out of Sakhisane and return to the home page.</p>
              <Link to="/" className="btn btn-danger" onClick={logout}>Log Out →</Link>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}