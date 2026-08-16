import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button, Card, Badge } from '../../components';
import { entrepreneurs, loadRegisteredEntrepreneurs, sponsor } from '../../data/users';

export function SponsorConnections() {
  const { connections } = useApp();
  const navigate = useNavigate();

  const pending = connections.filter(c => c.sponsorId === sponsor.id && c.status === 'pending');
  const active = connections.filter(c => c.sponsorId === sponsor.id && c.status === 'accepted');

  const allEnts = [...entrepreneurs, ...loadRegisteredEntrepreneurs()];
  const getEnt = (id: string) => allEnts.find(e => e.id === id);

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>Connections 🤝</h1>
          <div className="subtitle">Manage your entrepreneur connections</div>
        </div>
      </div>

      <div className="mb-3">
        <h3 className="bold mb-2" style={{ fontSize: 18 }}>Pending Requests</h3>
        {pending.length === 0 ? (
          <Card><div className="small muted">No pending connection requests.</div></Card>
        ) : (
          <Card>
            {pending.map(conn => {
              const ent = getEnt(conn.entrepreneurId);
              if (!ent) return null;
              return (
                <div key={conn.id} className="list-item">
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: ent.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800 }}>{ent.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div className="bold small">{ent.name} — {ent.businessName}</div>
                    <div className="small muted">Waiting for acceptance</div>
                  </div>
                  <Badge color="amber">⏳ Pending</Badge>
                </div>
              );
            })}
          </Card>
        )}
      </div>

      <div>
        <h3 className="bold mb-2" style={{ fontSize: 18 }}>Active Connections</h3>
        {active.length === 0 ? (
          <Card>
            <div className="text-center">
              <div className="emoji-lg mb-2">🤝</div>
              <div className="bold">No active connections yet</div>
              <div className="small muted">Discover entrepreneurs and send connection requests.</div>
              <Button to="/sponsor/discover" variant="primary" size="sm" className="mt-2">Discover</Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-2">
            {active.map(conn => {
              const ent = getEnt(conn.entrepreneurId);
              if (!ent) return null;
              return (
                <Card key={conn.id} hover>
                  <div className="flex items-center gap-3">
                    <div style={{ width: 48, height: 48, borderRadius: '50%', background: ent.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800 }}>{ent.avatar}</div>
                    <div style={{ flex: 1 }}>
                      <div className="bold small">{ent.name} — {ent.businessName}</div>
                      <div className="small muted">Connected</div>
                    </div>
                    <Badge color="green">✓ Active</Badge>
                  </div>
                  <div className="flex gap-1 mt-2">
                    <Button to="/sponsor/messages" variant="primary" size="sm">💬 Chat</Button>
                    <Button variant="secondary" size="sm" onClick={() => navigate(`/sponsor/entrepreneur/${ent.id}`)}>View Profile</Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}