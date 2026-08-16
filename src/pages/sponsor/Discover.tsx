import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Badge, SupportNeeds } from '../../components';
import { entrepreneurs, loadRegisteredEntrepreneurs, sponsor } from '../../data/users';
import { matchingService } from '../../services';

export function Discover() {
  const navigate = useNavigate();
  const [industry, setIndustry] = useState('');
  const [location, setLocation] = useState('');
  const [support, setSupport] = useState('');

  const allEntrepreneurs = [...entrepreneurs, ...loadRegisteredEntrepreneurs()];

  const filtered = allEntrepreneurs.filter(e => {
    if (!e.sponsorReady) return false;
    if (industry && e.industry !== industry) return false;
    if (location) {
      const loc = e.location.toLowerCase();
      if (!loc.includes(location.toLowerCase())) return false;
    }
    if (support && !e.supportNeeded.includes(support as any)) return false;
    return true;
  });

  const industries = ['All', ...Array.from(new Set(entrepreneurs.map(e => e.industry)))];

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>Discover Entrepreneurs 🔍</h1>
          <div className="subtitle">Only 🎓 Sponsor Ready entrepreneurs with approved profiles appear here</div>
        </div>
      </div>

      <div className="filter-bar">
        <div className="field">
          <label>Industry</label>
          <select className="select" value={industry} onChange={e => setIndustry(e.target.value)}>
            <option value="">All Industries</option>
            {industries.filter(i => i !== 'All').map(i => <option key={i}>{i}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Location</label>
          <input className="input" value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. Khayelitsha" />
        </div>
        <div className="field">
          <label>Support required</label>
          <select className="select" value={support} onChange={e => setSupport(e.target.value)}>
            <option value="">Any support</option>
            <option>Funding</option>
            <option>Equipment</option>
            <option>Mentorship</option>
          </select>
        </div>
      </div>

      <div className="grid grid-3">
        {filtered.map(e => {
          const match = matchingService.calculate(e, sponsor);
          return (
            <Card key={e.id} hover className="w-full">
              <div className="flex items-center gap-3 mb-2">
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: e.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800 }}>{e.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div className="bold">{e.name}</div>
                  <div className="small muted">{e.age} • {e.location.split(',')[0]}</div>
                </div>
                <Badge color="green">{match.score}%</Badge>
              </div>
              <div className="bold" style={{ fontSize: 16 }}>{e.businessName}</div>
              <div className="small muted">{e.industry} • {e.stage}</div>
              <div className="mt-2"><Badge color="teal">🎓 Sponsor Ready</Badge></div>
              <div className="small bold mt-2">Support needed:</div>
              <div className="mt-1"><SupportNeeds needs={e.supportNeeded} /></div>
              <div className="flex gap-1 mt-3">
                <Button variant="outline" size="sm" onClick={() => navigate(`/sponsor/entrepreneur/${e.id}`)}>View Profile</Button>
                <Button variant="primary" size="sm" onClick={() => navigate(`/sponsor/entrepreneur/${e.id}`)}>Connect</Button>
              </div>
            </Card>
          );
        })}
        {filtered.length === 0 && (
          <Card style={{ gridColumn: '1 / -1' }}>
            <div className="text-center">
              <div className="emoji-lg mb-2">🔍</div>
              <div className="bold">No entrepreneurs match your filters</div>
              <div className="small muted">Try adjusting your filters.</div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}