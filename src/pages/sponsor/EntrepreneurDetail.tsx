import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button, Card, Badge, SupportNeeds } from '../../components';
import { entrepreneurs, loadRegisteredEntrepreneurs, sponsor } from '../../data/users';
import { businessPlan } from '../../data/businessPlan';
import { matchingService } from '../../services';

export function EntrepreneurDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { requestConnection, connections } = useApp();
  const allEnts = [...entrepreneurs, ...loadRegisteredEntrepreneurs()];
  const ent = allEnts.find(e => e.id === id);

  if (!ent) {
    return (
      <div>
        <div className="topbar"><h1>Entrepreneur not found</h1></div>
        <Button to="/sponsor/discover" variant="primary">Back to Discover</Button>
      </div>
    );
  }

  const { score, reasons } = matchingService.calculate(ent, sponsor);
  const existingConn = connections.find(c => c.entrepreneurId === ent.id && c.sponsorId === sponsor.id);
  const hasRequested = existingConn?.status === 'pending';
  const connected = existingConn?.status === 'accepted';

  const connect = () => {
    requestConnection(ent.id, sponsor.id);
    // Stay on the page so the button updates to "Request Sent"
  };

  // Privacy-aware fields
  const showDescription = ent.privacy.showBusinessDescription;
  const showFunding = ent.privacy.showFundingRequirements;
  const showEquipment = ent.privacy.showEquipmentRequirements;
  const showMentorship = ent.privacy.showMentorshipRequirements;

  const visibleSupport = ent.supportNeeded.filter(s =>
    (s === 'Funding' && showFunding) || (s === 'Equipment' && showEquipment) || (s === 'Mentorship' && showMentorship)
  );

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>{ent.name}</h1>
          <div className="subtitle">📌 {ent.location} • {ent.industry}</div>
        </div>
        <div className="flex gap-1">
          <Button variant="secondary" size="sm" onClick={() => navigate('/sponsor/discover')}>← Back</Button>
          {connected ? (
            <Button to="/sponsor/messages" variant="success" size="sm">💬 Message {ent.name.split(' ')[0]}</Button>
          ) : hasRequested ? (
            <Button variant="secondary" size="sm" disabled>⏳ Connection Pending</Button>
          ) : (
            <Button variant="primary" size="sm" onClick={connect}>🤝 Connect with {ent.name.split(' ')[0]}</Button>
          )}
        </div>
      </div>

      <div className="grid grid-2">
        <Card>
          <div className="flex items-center gap-3 mb-3">
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: ent.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 24 }}>{ent.avatar}</div>
            <div>
              <div className="bold" style={{ fontSize: 18 }}>{ent.name}, {ent.age}</div>
              <div className="small muted">📍 {ent.location}</div>
            </div>
          </div>

          <div className="card-title">{ent.businessName}</div>
          <div className="small muted">{ent.businessIdea}</div>

          <div className="flex gap-1 mt-2" style={{ flexWrap: 'wrap' }}>
            <Badge color="purple">{ent.industry}</Badge>
            <Badge color="amber">{ent.stage}</Badge>
            <Badge color="teal">🎓 Sponsor Ready</Badge>
          </div>

          <div className="divider" />
          <div className="small"><b>Funding needed:</b> {showFunding ? ent.fundingNeeded : '🔒 Private'}</div>

          {visibleSupport.length > 0 && (
            <>
              <div className="divider" />
              <div className="small bold mb-1">Support needed:</div>
              <SupportNeeds needs={visibleSupport} />
            </>
          )}
        </Card>

        <Card>
          <div className="card-title mb-2">AI Match</div>
          <div className="flex items-center gap-3">
            <div className="bold" style={{ fontSize: 44, color: score >= 90 ? 'var(--green)' : 'var(--primary-dark)' }}>{score}%</div>
            <div className="flex gap-1" style={{ flexWrap: 'wrap' }}>
              {reasons.map((r, i) => (
                <span key={i} className="badge badge-green">✓ {r}</span>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <Card className="mt-3">
        <div className="card-title mb-1">About</div>
        <div className="small">{showDescription ? ent.bio : '🔒 This entrepreneur has chosen to keep their business description private.'}</div>
      </Card>

      <Card className="mt-3">
        <div className="card-title mb-2">Business Plan (Private)</div>
        <div className="small muted">
          {ent.privacy.shareDetailedBusinessPlan ? (
            <div className="grid grid-2">
              {businessPlan.sections.map(s => (
                <div key={s.id} style={{ padding: 10, border: '1px solid var(--border)', borderRadius: 10 }}>
                  <div className="bold small">{s.title}</div>
                  {s.answer ? <div className="small mt-1">{s.answer}</div> : <div className="small muted">Not completed</div>}
                </div>
              ))}
            </div>
          ) : (
            <p>🔒 This entrepreneur's detailed business plan is private. Reach out through a connection to learn more about their business.</p>
          )}
        </div>
      </Card>
    </div>
  );
}