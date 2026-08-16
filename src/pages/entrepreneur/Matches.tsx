import { useApp } from '../../context/AppContext';
import { Button, Card, Badge, SupportNeeds } from '../../components';
import { matchingService } from '../../services';

export function EntrepreneurMatches() {
  const { entrepreneur, sponsorProfile, requestConnection, connections, getMatchScore } = useApp();
  const { score, reasons } = matchingService.calculate(entrepreneur, sponsorProfile);
  const existingConnection = connections.find(c => c.entrepreneurId === entrepreneur.id && c.sponsorId === sponsorProfile.id);
  const alreadyRequested = existingConnection?.status === 'pending';
  const connected = existingConnection?.status === 'accepted';

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>Your Sponsor Matches 🎯</h1>
          <div className="subtitle">AI-matched sponsors ready to support entrepreneurs like you</div>
        </div>
      </div>

      <Card hover className="mb-3">
        <div className="flex items-center gap-3" style={{ flexWrap: 'wrap' }}>
          <div
            style={{
              width: 64, height: 64, borderRadius: 18,
              background: sponsorProfile.gradient,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontWeight: 800, fontSize: 20,
            }}
          >
            {sponsorProfile.avatar}
          </div>
          <div style={{ flex: 1, minWidth: 220 }}>
            <div className="bold" style={{ fontSize: 18 }}>{sponsorProfile.name}</div>
            <div className="small muted">{sponsorProfile.organisationType} • {sponsorProfile.location}</div>
            <div className="small muted mt-1">📍 {sponsorProfile.focus}</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div className="bold" style={{ fontSize: 40, color: score >= 90 ? 'var(--green)' : 'var(--primary-dark)' }}>{score}%</div>
            <div className="small muted">Match</div>
          </div>
        </div>

        <div className="divider" />
        <div className="bold small mb-2">Why we match you:</div>
        <div className="flex gap-1" style={{ flexWrap: 'wrap' }}>
          {reasons.map((r, i) => (
            <span key={i} className="badge badge-green">✓ {r}</span>
          ))}
        </div>

        <div className="flex gap-2 mt-3" style={{ flexWrap: 'wrap' }}>
          <div>
            <div className="small bold mb-1">Offers:</div>
            <SupportNeeds needs={sponsorProfile.supportOffered} />
          </div>
        </div>

        <div className="flex gap-1 mt-3">
          {connected ? (
            <Button to="/entrepreneur/messages" variant="success" size="sm">💬 Message Sponsor</Button>
          ) : alreadyRequested ? (
            <Badge color="amber">Connection Request Sent — Waiting</Badge>
          ) : (
            <Button to="/entrepreneur/connections" variant="secondary" size="sm">View Connections</Button>
          )}
          {(existingConnection?.status === 'pending') && <Button to="/entrepreneur/connections" variant="secondary" size="sm">View Request</Button>}
        </div>
      </Card>
    </div>
  );
}