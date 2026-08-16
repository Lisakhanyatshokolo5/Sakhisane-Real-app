import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button, Card, Badge, SupportNeeds } from '../../components';
import { entrepreneurs, loadRegisteredEntrepreneurs, sponsor } from '../../data/users';
import { matchingService } from '../../services';

export function SponsorDashboard() {
  const { getPendingConnections, getActiveConnections, connections } = useApp();
  const navigate = useNavigate();
  const pending = getPendingConnections();
  const active = getActiveConnections();

  // Recommended entrepreneurs = Sponsor Ready ones with best match
  const recommended = [...entrepreneurs, ...loadRegisteredEntrepreneurs()]
    .filter(e => e.sponsorReady)
    .map(e => ({ e, match: matchingService.calculate(e, sponsor) }))
    .sort((a, b) => b.match.score - a.match.score);

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>Women in Business Accelerator 🏢</h1>
          <div className="subtitle">Sponsor Dashboard — Discover, Match, Support</div>
        </div>
      </div>

      <div className="grid grid-4 mb-3">
        <Card hover><div className="bold" style={{ fontSize: 30, color: 'var(--primary-dark)' }}>{recommended.length}</div><div className="small muted">Potential Matches</div></Card>
        <Card hover><div className="bold" style={{ fontSize: 30, color: 'var(--amber)' }}>{pending.length}</div><div className="small muted">Connection Requests</div></Card>
        <Card hover><div className="bold" style={{ fontSize: 30, color: 'var(--green)' }}>{active.length}</div><div className="small muted">Active Connections</div></Card>
        <Card hover><div className="bold" style={{ fontSize: 30, color: 'var(--teal)' }}>35</div><div className="small muted">Entrepreneurs Supported</div></Card>
      </div>

      <Card className="mb-3">
        <div className="card-title mb-2">Recommended Entrepreneurs</div>
        <div className="small muted mb-3">AI-matched 🎓 Sponsor Ready entrepreneurs for your programme.</div>
        <div className="grid grid-2">
          {recommended.map(({ e, match }) => {
            const existingConn = connections.find(c => c.entrepreneurId === e.id && c.sponsorId === sponsor.id);
            return (
              <div key={e.id} className="card" style={{ borderRadius: 14, border: '1px solid var(--border)', padding: 18, cursor: 'pointer' }} onClick={() => navigate(`/sponsor/entrepreneur/${e.id}`)}>
                <div className="flex items-center gap-3 mb-2">
                  <div style={{ width: 52, height: 52, borderRadius: '50%', background: e.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800 }}>{e.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div className="bold">{e.name}, {e.age}</div>
                    <div className="small muted">📍 {e.location.split(',')[0]}</div>
                  </div>
                  <Badge color="green">{match.score}% Match</Badge>
                </div>
                <div className="bold" style={{ fontSize: 16 }}>{e.businessName}</div>
                <div className="small muted">{e.industry} • {e.stage}</div>
                <div className="mt-2"><Badge color="teal">🎓 Sponsor Ready</Badge></div>
                <div className="small bold mt-2">Needs:</div>
                <div className="mt-1"><SupportNeeds needs={e.supportNeeded} /></div>
                <div className="flex gap-1 mt-3">
                  <Button variant="outline" size="sm" onClick={() => navigate(`/sponsor/entrepreneur/${e.id}`)}>View Profile</Button>
                  <Button variant="primary" size="sm" disabled={!!existingConn} onClick={() => navigate(`/sponsor/entrepreneur/${e.id}`)}>{existingConn ? 'Requested ✓' : 'Connect'}</Button>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
