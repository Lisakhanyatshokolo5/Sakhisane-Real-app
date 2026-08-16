import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button, Card } from '../../components';
import { BusinessStage, SupportType } from '../../types';
import { saveRegisteredUser, saveRegisteredSponsorProfile } from '../../data/users';

const allIndustries = ['Services', 'Food', 'Retail', 'Technology', 'Design', 'Beauty', 'Textiles', 'Manufacturing', 'Agriculture'];
const locations = ['Western Cape', 'Gauteng', 'KwaZulu-Natal', 'Eastern Cape', 'Limpopo', 'Mpumalanga', 'North West', 'Free State', 'Northern Cape'];
const stages: BusinessStage[] = ['Idea', 'Early Stage', 'Growing', 'Established'];
const orgTypes = ['Accelerator / NGO', 'Corporate', 'Government', 'Development Agency', 'Foundation', 'Angel Network', 'Other'];
const supportOptions: { key: SupportType; icon: string }[] = [
  { key: 'Funding', icon: '💰' },
  { key: 'Equipment', icon: '🧰' },
  { key: 'Mentorship', icon: '🤝' },
];

export function SponsorRegister() {
  const { registerSponsor, loginAs, setCurrentUser } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [data, setData] = useState({
    name: '',
    organisationType: 'Accelerator / Fund',
    location: '',
    description: '',
    founded: '',
    focus: '',
    industries: [] as string[],
    regions: [] as string[],
    ageMin: 18,
    ageMax: 34,
    stages: ['Early Stage'] as BusinessStage[],
    fundingRange: '',
    support: ['Funding'] as SupportType[],
  });

  const toggle = (key: string, value: string) => {
    setData((prev: any) => ({
      ...prev,
      [key]: prev[key].includes(value) ? prev[key].filter((x: string) => x !== value) : [...prev[key], value],
    }));
  };

  const finish = () => {
    if (!email.trim() || !email.includes('@') || password.length < 6) {
      setError('Please enter a valid email and a password of at least 6 characters.');
      return;
    }

    const userId = `u-${Date.now()}`;
    const newUser = {
      id: userId,
      name: data.description || data.name,
      email,
      password,
      role: 'sponsor' as const,
      createdAt: new Date().toISOString(),
    };
    saveRegisteredUser(newUser);
    setCurrentUser(newUser);

    const profile = {
      id: `s-${Date.now()}`,
      userId,
      name: data.name,
      organisationType: data.organisationType || 'Corporate',
      location: data.location,
      description: data.description,
      industries: data.industries.length > 0 ? data.industries : allIndustries,
      locations: data.regions.length > 0 ? data.regions : locations,
      ageRange: [data.ageMin, data.ageMax] as [number, number],
      businessStages: data.stages,
      fundingRange: data.fundingRange || 'R25,000 – R150,000',
      supportOffered: data.support,
      avatar: data.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase() || 'SP',
      gradient: 'linear-gradient(135deg, #0F766E, #7C3AED)',
      founded: String(new Date().getFullYear()),
      focus: data.focus,
      email,
    };
    saveRegisteredSponsorProfile(profile);
    registerSponsor(profile);
    loginAs('sponsor');
    navigate('/sponsor/discover');
  };

  const canNext = () => {
    if (step === 1) return data.name.trim() && data.location.trim();
    if (step === 2) return data.industries.length > 0 && data.regions.length > 0;
    if (step === 3) return data.stages.length > 0 && data.support.length > 0;
    if (step === 4) return email.includes('@') && password.length >= 6;
    return false;
  };

  const stepTitles = ['Organisation', 'Who You Look For', 'Preferences', 'Support & Account'];

  return (
    <div className="hero" style={{ padding: '50px 20px' }}>
      <h1 style={{ fontSize: 32 }}>Register as <span className="gradient-text">Sponsor</span> 🏢</h1>
      <p className="sub">Tell Sakhisane what kind of entrepreneurs you're looking for — we'll do the matching.</p>
      <div className="progress-track mt-2" style={{ maxWidth: 480, margin: '0 auto' }}>
        <div className="progress-fill" style={{ width: `${(step / 4) * 100}%` }} />
      </div>
      <Card className="mt-3" style={{ maxWidth: 540, margin: '0 auto', textAlign: 'left' }}>
        {error && <div className="badge badge-red mb-2" style={{ width: '100%', justifyContent: 'center' }}>{error}</div>}
        {step === 1 && (
          <div>
            <div className="field">
              <label>Organisation name</label>
              <input className="input" value={data.name} onChange={e => setData({ ...data, name: e.target.value })} placeholder="e.g. Women in Business Accelerator" />
            </div>
            <div className="field">
              <label>Organisation type</label>
              <select className="select" value={data.organisationType} onChange={e => setData({ ...data, organisationType: e.target.value })}>
                {orgTypes.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="field">
              <label>Location / Province</label>
              <select className="select" value={data.location} onChange={e => setData({ ...data, location: e.target.value })}>
                <option value="">Select your province</option>
                {locations.map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div className="field">
              <label>Short description</label>
              <textarea className="textarea" style={{ minHeight: 80 }} value={data.description} onChange={e => setData({ ...data, description: e.target.value })} placeholder="Who are you and why do you support women entrepreneurs?" />
            </div>
            <Button variant="primary" className="w-full" onClick={() => setStep(2)} disabled={!canNext()}>Continue →</Button>
          </div>
        )}
        {step === 2 && (
          <div>
            <label className="bold small mb-2" style={{ display: 'block' }}>Which industries are you interested in?</label>
            <div className="flex gap-1" style={{ flexWrap: 'wrap', marginBottom: 16 }}>
              {allIndustries.map(i => (
                <button key={i} type="button" className={`suggestion-chip ${data.industries.includes(i) ? 'btn-primary' : ''}`} style={data.industries.includes(i) ? { background: 'var(--primary)', color: 'white', border: '1px solid var(--primary)' } : {}} onClick={() => toggle('industries', i)}>
                  {i}
                </button>
              ))}
            </div>
            <label className="bold small mb-2" style={{ display: 'block' }}>Which regions do you operate in?</label>
            <div className="flex gap-1" style={{ flexWrap: 'wrap', marginBottom: 16 }}>
              {locations.map(l => (
                <button key={l} type="button" className={`suggestion-chip ${data.regions.includes(l) ? 'btn-primary' : ''}`} style={data.regions.includes(l) ? { background: 'var(--primary)', color: '#fff', border: '1px solid var(--primary)' } : {}} onClick={() => toggle('regions', l)}>
                  {l}
                </button>
              ))}
            </div>
            <div className="field">
              <label>Age range you support</label>
              <div className="grid grid-2">
                <div className="field">
                  <label className="small">Min age</label>
                  <select className="select" value={data.ageMin} onChange={e => setData({ ...data, ageMin: Number(e.target.value) })}>
                    {Array.from({ length: 17 }, (_, i) => i + 18).map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label className="small">Max age</label>
                  <select className="select" value={data.ageMax} onChange={e => setData({ ...data, ageMax: Number(e.target.value) })}>
                    {Array.from({ length: 17 }, (_, i) => i + 18).map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <div className="flex gap-1">
              <Button variant="secondary" onClick={() => setStep(1)}>← Back</Button>
              <Button variant="primary" onClick={() => setStep(3)} disabled={!canNext()}>Continue →</Button>
            </div>
          </div>
        )}
        {step === 3 && (
          <div>
            <label className="bold small mb-2" style={{ display: 'block' }}>What business stages do you support?</label>
            <div className="flex gap-1" style={{ flexWrap: 'wrap', marginBottom: 16 }}>
              {stages.map(s => (
                <button key={s} type="button" className={`suggestion-chip ${data.stages.includes(s) ? 'btn-primary' : ''}`} style={data.stages.includes(s) ? { background: 'var(--primary)', color: '#fff', border: '1px solid var(--primary)' } : {}} onClick={() => toggle('stages', s)}>
                  {s}
                </button>
              ))}
            </div>
            <div className="field">
              <label>What support do you offer?</label>
              {supportOptions.map(opt => (
                <div key={opt.key} className="flex items-center justify-between" style={{ padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                  <span>{opt.icon} {opt.key}</span>
                  <button type="button" className={`toggle ${data.support.includes(opt.key) ? 'on' : ''}`} onClick={() => toggle('support', opt.key)}>
                    <span className="knob" />
                  </button>
                </div>
              ))}
            </div>
            <div className="field">
              <label>Funding range you provide</label>
              <input className="input" value={data.fundingRange} onChange={e => setData({ ...data, fundingRange: e.target.value })} placeholder="e.g. R25,000 – R150,000" />
            </div>
            <div className="flex gap-1">
              <Button variant="secondary" onClick={() => setStep(2)}>← Back</Button>
              <Button variant="primary" onClick={() => setStep(4)} disabled={!canNext()}>Continue →</Button>
            </div>
          </div>
        )}
        {step === 4 && (
          <div>
            <div className="field">
              <label>Email</label>
              <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@organisation.co.za" />
            </div>
            <div className="field">
              <label>Password</label>
              <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 6 characters" />
            </div>
            <div className="field">
              <label>What do you focus on?</label>
              <textarea className="textarea" style={{ minHeight: 60 }} value={data.focus} onChange={e => setData({ ...data, focus: e.target.value })} placeholder="e.g. Women entrepreneurs in underserved communities" />
            </div>
            <div className="flex gap-1">
              <Button variant="secondary" onClick={() => setStep(3)}>← Back</Button>
              <Button variant="primary" onClick={finish} disabled={!canNext()}>Create Sponsor Account 🎉</Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}