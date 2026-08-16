import { Card, ProgressBar } from '../../components';

const metrics = [
  { icon: '👩🏾', label: 'Women Supported', value: '72', sub: 'Across Western Cape & Gauteng' },
  { icon: '💼', label: 'Businesses Supported', value: '35', sub: 'Active businesses' },
  { icon: '💰', label: 'Funding Committed', value: 'R1.2m', sub: 'Across 22 women' },
  { icon: '🧰', label: 'Equipment Provided', value: '48', sub: 'Items delivered' },
  { icon: '🤝', label: 'Mentorship Connections', value: '31', sub: 'Active mentorship pairs' },
  { icon: '🚀', label: 'Potential Jobs Created', value: '80', sub: 'Across supported businesses' },
];

export function SponsorImpact() {
  return (
    <div>
      <div className="topbar">
        <div>
          <h1>Impact Dashboard 📈</h1>
          <div className="subtitle">Measure the real difference your sponsorship makes</div>
        </div>
      </div>

      <div className="grid grid-3">
        {metrics.map(m => (
          <Card key={m.label} hover className="w-full">
            <div className="emoji-lg">{m.icon}</div>
            <div className="bold" style={{ fontSize: 34, color: 'var(--primary-dark)', marginTop: 8 }}>{m.value}</div>
            <div className="bold">{m.label}</div>
            <div className="small muted">{m.sub}</div>
          </Card>
        ))}
      </div>

      <Card className="mt-3">
        <div className="card-title mb-2">Programme Performance</div>
        <div className="mb-2"><ProgressBar value={72} label="Women supported vs goal of 100" /></div>
        <div className="mb-2"><ProgressBar value={35} label="Businesses actively supported" /></div>
        <div className="mb-2"><ProgressBar value={48} label="Equipment provided" /></div>
        <div className="mb-2"><ProgressBar value={80} label="Potential jobs created" /></div>
      </Card>
    </div>
  );
}