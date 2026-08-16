import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button, Card } from '../../components';
import { SupportType } from '../../types';
import { saveRegisteredUser, saveRegisteredEntrepreneurProfile } from '../../data/users';

const industries = ['Services', 'Food', 'Retail', 'Technology', 'Design', 'Beauty', 'Textiles', 'Manufacturing', 'Agriculture', 'Other'];
const supportOptions: { key: SupportType; icon: string }[] = [
  { key: 'Funding', icon: '💰' },
  { key: 'Equipment', icon: '🧰' },
  { key: 'Mentorship', icon: '🤝' },
];

export function Register() {
  const { registerEntrepreneur, loginAs, setCurrentUser } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [data, setData] = useState<any>({
    name: '',
    age: '',
    location: '',
    gender: 'Female',
    businessName: '',
    businessIdea: '',
    industry: 'Services',
    stage: 'Early Stage',
    support: ['Funding'],
    funding: '',
    description: '',
  });

  const toggleSupport = (s: SupportType) => {
    setData((prev: any) => ({
      ...prev,
      support: prev.support.includes(s) ? prev.support.filter((x: string) => x !== s) : [...prev.support, s],
    }));
  };

  const finish = () => {
    // Validate email & password
    if (!email.trim() || !email.includes('@') || password.length < 6) {
      setError('Please enter a valid email and a password of at least 6 characters.');
      return;
    }

    // Create registered user
    const userId = `u-${Date.now()}`;
    const newUser = {
      id: userId,
      name: data.name,
      email,
      password,
      role: 'entrepreneur' as const,
      createdAt: new Date().toISOString(),
    };
    saveRegisteredUser(newUser);
    setCurrentUser(newUser);

    // Build entrepreneur profile
    const profile = {
      id: `e-${Date.now()}`,
      userId,
      name: data.name,
      age: Number(data.age) || 23,
      location: data.location,
      gender: data.gender,
      businessName: data.businessName,
      businessIdea: data.businessIdea,
      industry: data.industry,
      stage: data.stage,
      supportNeeded: data.support,
      fundingNeeded: data.funding,
      shortDescription: data.description,
      avatar: data.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase() || 'SA',
      gradient: 'linear-gradient(135deg, #7C3AED, #DB2777)',
      sponsorReady: false,
      learningComplete: false,
      businessPlanComplete: false,
      profileComplete: false,
      privacy: {
        showBusinessDescription: true,
        showFundingRequirements: true,
        showEquipmentRequirements: true,
        showMentorshipRequirements: true,
        shareDetailedBusinessPlan: false,
      },
      bio: data.description,
    };
    saveRegisteredEntrepreneurProfile(profile);
    registerEntrepreneur(profile);
    loginAs('entrepreneur');
    navigate('/entrepreneur/dashboard');
  };

  const canNext = () => {
    if (step === 0) return true;
    if (step === 1) return data.name.trim() && data.age && data.location.trim();
    if (step === 2) return data.businessName.trim() && data.businessIdea.trim();
    if (step === 3) return data.support.length > 0;
    if (step === 4) return data.funding.trim();
    return data.description.trim().length > 10 && email.includes('@') && password.length >= 6;
  };

  const stepTitles = ['Choose', 'Personal', 'Business', 'Support', 'Funding', 'Profile & Account'];

  return (
    <div className="hero" style={{ padding: '50px 20px' }}>
      <h1 style={{ fontSize: 32 }}>Create Your <span className="gradient-text">Account</span></h1>
      <p className="sub">Choose how you want to join Sakhisane</p>
      {step > 0 && (
        <div className="progress-track mt-2" style={{ maxWidth: 480, margin: '0 auto' }}>
          <div className="progress-fill" style={{ width: `${(step / 5) * 100}%` }} />
        </div>
      )}
      <Card className="mt-3" style={{ maxWidth: 540, margin: '0 auto', textAlign: 'left' }}>
        {error && <div className="badge badge-red mb-2" style={{ width: '100%', justifyContent: 'center' }}>{error}</div>}
        {step === 0 && (
          <div>
            <div className="grid grid-2" style={{ gap: 14 }}>
              <div
                className="card card-hover"
                style={{ textAlign: 'center', padding: '28px 20px', cursor: 'pointer', borderColor: 'var(--primary)' }}
                onClick={() => setStep(1)}
              >
                <div className="emoji-lg">👩🏾</div>
                <div className="bold mt-2" style={{ fontSize: 17 }}>Entrepreneur</div>
                <div className="small muted mt-1">I'm a young woman with a business idea. I want to learn, build my plan and get discovered by sponsors.</div>
                <Button variant="primary" size="sm" className="mt-3" onClick={() => setStep(1)}>Continue as Entrepreneur →</Button>
              </div>
              <Link
                to="/register-sponsor"
                className="card card-hover"
                style={{ display: 'block', textAlign: 'center', padding: '28px 20px', borderColor: 'var(--teal)' }}
              >
                <div className="emoji-lg">🏢</div>
                <div className="bold mt-2" style={{ fontSize: 18 }}>Sponsor</div>
                <div className="small muted mt-1">I'm an organisation looking to fund, equip or mentor young women entrepreneurs.</div>
                <span
                  className="btn btn-primary btn-sm mt-3"
                  style={{ background: 'var(--teal)', boxShadow: '0 4px 16px rgba(15,118,110,0.25)', color: 'white' }}
                >
                  Continue as Sponsor →
                </span>
              </Link>
            </div>
          </div>
        )}
        {step === 1 && (
          <div>
            <div className="field">
              <label>Full name</label>
              <input className="input" value={data.name} onChange={e => setData({ ...data, name: e.target.value })} placeholder="Zandile M" />
            </div>
            <div className="grid grid-2">
              <div className="field">
                <label>Age</label>
                <input className="input" type="number" value={data.age} onChange={e => setData({ ...data, age: e.target.value })} min={18} max={34} placeholder="23" />
              </div>
              <div className="field">
                <label>Gender</label>
                <select className="select" value={data.gender} onChange={e => setData({ ...data, gender: e.target.value })}>
                  <option>Female</option>
                  <option>Non-binary</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label>Location</label>
              <input className="input" value={data.location} onChange={e => setData({ ...data, location: e.target.value })} placeholder="Khayelitsha, Western Cape" />
            </div>
            <Button variant="primary" className="w-full" onClick={() => setStep(2)} disabled={!canNext()}>Continue →</Button>
          </div>
        )}
        {step === 2 && (
          <div>
            <div className="field">
              <label>Business name</label>
              <input className="input" value={data.businessName} onChange={e => setData({ ...data, businessName: e.target.value })} placeholder="Your business name" />
            </div>
            <div className="field">
              <label>Business idea</label>
              <textarea className="textarea" style={{ minHeight: 90 }} value={data.businessIdea} onChange={e => setData({ ...data, businessIdea: e.target.value })} placeholder="Describe your business idea..." />
            </div>
            <div className="grid grid-2">
              <div className="field">
                <label>Industry</label>
                <select className="select" value={data.industry} onChange={e => setData({ ...data, industry: e.target.value })}>
                  {industries.map(i => <option key={i}>{i}</option>)}
                </select>
              </div>
              <div className="field">
                <label>Business stage</label>
                <select className="select" value={data.stage} onChange={e => setData({ ...data, stage: e.target.value })}>
                  <option>Idea</option>
                  <option>Early Stage</option>
                  <option>Growing</option>
                  <option>Established</option>
                </select>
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
            <label className="bold small mb-2" style={{ display: 'block' }}>What support do you need?</label>
            {supportOptions.map(opt => (
              <div key={opt.key} className="flex items-center justify-between" style={{ padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                <span>{opt.icon} {opt.key}</span>
                <button type="button" className={`toggle ${data.support.includes(opt.key) ? 'on' : ''}`} onClick={() => toggleSupport(opt.key)}>
                  <span className="knob" />
                </button>
              </div>
            ))}
            <div className="flex gap-1 mt-3">
              <Button variant="secondary" onClick={() => setStep(2)}>← Back</Button>
              <Button variant="primary" onClick={() => setStep(4)} disabled={!canNext()}>Continue →</Button>
            </div>
          </div>
        )}
        {step === 4 && (
          <div>
            <div className="field">
              <label>How much funding do you need?</label>
              <input className="input" value={data.funding} onChange={e => setData({ ...data, funding: e.target.value })} placeholder="R50,000" />
              <div className="hint">Be specific — sponsors trust exact numbers.</div>
            </div>
            <div className="flex gap-1">
              <Button variant="secondary" onClick={() => setStep(3)}>← Back</Button>
              <Button variant="primary" onClick={() => setStep(5)} disabled={!canNext()}>Continue →</Button>
            </div>
          </div>
        )}
        {step === 5 && (
          <div>
            <div className="field">
              <label>Short business description</label>
              <textarea className="textarea" style={{ minHeight: 80 }} value={data.description} onChange={e => setData({ ...data, description: e.target.value })} placeholder="Describe your business in 1–2 sentences..." />
              <div className="hint">This is the first thing sponsors will see.</div>
            </div>
            <div className="field">
              <label>Email</label>
              <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.co.za" />
            </div>
            <div className="field">
              <label>Password</label>
              <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 6 characters" />
            </div>
            <div className="flex gap-1">
              <Button variant="secondary" onClick={() => setStep(4)}>← Back</Button>
              <Button variant="primary" onClick={finish} disabled={!canNext()}>Create Account & Start 🎉</Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}