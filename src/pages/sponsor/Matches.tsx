import { useNavigate } from 'react-router-dom';
import { Button, Card, Badge, SupportNeeds } from '../../components';
import { entrepreneurs, loadRegisteredEntrepreneurs, sponsor } from '../../data/users';
import { matchingService } from '../../services';

export function SponsorMatches() {
  const navigate = useNavigate();
  const matches = [...entrepreneurs, ...loadRegisteredEntrepreneurs()]
    .filter(e => e.sponsorReady)
    .map(e => ({ e, match: matchingService.calculate(e, sponsor) }))
    .sort((a, b) => b.match.score - a.match.score);

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>AI Matches 🎯</h1>
          <div className="subtitle">Weighted matching: Industry 20% • Location 20% • Age 10% • Stage 15% • Funding 15% • Equipment 10% • Mentorship 10%</div>
        </div>
      </div>

      <div className="grid grid-2">
        {matches.map(({ e, match }) => (
          <Card key={e.id} hover className="w-full">
            <div className="flex items-center gap-3 mb-2">
              <div style={{ width: 52, height: 52, borderRadius: '50%', background: e.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800 }}>{e.avatar}</div>
              <div style={{ flex: 1 }}>
                <div className="bold">{e.name}, {e.age}</div>
                <div className="small muted">📍 {e.location.split(',')[0]}</div>
              </div>
              <Badge color={match.score >= 90 ? 'green' : 'purple'}>{match.score}% MATCH</Badge>
            </div>
            <div className="bold" style={{ fontSize: 16 }}>{e.businessName}</div>
            <div className="small muted">{e.industry} • {e.stage} • Needs {e.fundingNeeded}</div>
            <div className="mt-2"><SupportNeeds needs={e.supportNeeded} /></div>
            <div className="mt-2 small bold">Why this match:</div>
            <div className="flex gap-1 mt-1" style={{ flexWrap: 'wrap' }}>
              {match.reasons.map((reason, i) => (
                <span key={i} className="badge badge-green">✓ {reason}</span>
              ))}
            </div>
            <div className="flex gap-1 mt-3">
              <Button variant="outline" size="sm" onClick={() => navigate(`/sponsor/entrepreneur/${e.id}`)}>View Profile</Button>
              <Button variant="primary" size="sm" onClick={() => navigate(`/sponsor/entrepreneur/${e.id}`)}>Connect</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}