import { Button, Card } from '../../components';

const steps = [
  { icon: '👩🏾', title: 'Register', desc: 'Create a free profile and share your business idea. It takes 5 minutes.', color: '#f3f0fb' },
  { icon: '📚', title: 'Learn', desc: 'Complete practical mini-courses covering business basics, finance, marketing, operations and pitching.', color: '#fdf0f6' },
  { icon: '📝', title: 'Build', desc: 'Use the guided Business Builder to write a complete, well-structured business plan — 12 sections.', color: '#f3f0fb' },
  { icon: '🤖', title: 'AI Coach', desc: 'Get instant help from the Sakhisane AI Coach on customers, pricing, marketing, finance, business models and more.', color: '#fdf0f6' },
  { icon: '🎓', title: 'Profile Ready', desc: 'Once your profile, learning and business plan are complete, you become 🎓 Sponsor Ready.', color: '#e8f7f0' },
  { icon: '🎯', title: 'AI Match', desc: 'Our weighted matching engine pairs you with sponsors based on industry, location, age, stage and support.', color: '#f3f0fb' },
  { icon: '🤝', title: 'Connect', desc: 'Sponsors send connection requests. You accept — then the conversation begins.', color: '#fdf0f6' },
  { icon: '🚀', title: 'Grow', desc: 'Secure funding, equipment and mentorship. Build your business. Create jobs. Grow.', color: '#f3f0fb' },
];

export function HowItWorks() {
  return (
    <div>
      <div className="hero" style={{ padding: '60px 32px' }}>
        <h1>How It <span className="gradient-text">Works</span></h1>
        <p className="sub">Your complete journey from business idea to sponsor connection — in 8 clear steps.</p>
      </div>
      <div className="section">
        <div className="grid grid-2">
          {steps.map((step, i) => (
            <Card key={step.title} hover className="w-full">
              <div className="flex gap-3">
                <div style={{ width: 56, height: 56, borderRadius: 16, background: step.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, flexShrink: 0 }}>
                  {step.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="badge badge-purple">Step {i + 1}</span>
                    <span className="bold">{step.title}</span>
                  </div>
                  <div className="small muted">{step.desc}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="text-center mt-3">
          <Button to="/register" variant="primary" size="lg">Start Step 1 — Register Free</Button>
        </div>
      </div>
    </div>
  );
}
