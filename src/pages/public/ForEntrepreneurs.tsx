import { Button, Card } from '../../components';

export function ForEntrepreneurs() {
  return (
    <div>
      <div className="hero" style={{ padding: '60px 32px' }}>
        <h1>For <span className="gradient-text">Entrepreneurs</span></h1>
        <p className="sub">
          You have the idea. We help you build the knowledge, the plan and the sponsorship to make it real — free.
        </p>
        <div className="hero-actions">
          <Button to="/register" variant="primary" size="lg">Start for Free</Button>
          <Button to="/how-it-works" variant="outline" size="lg">See How It Works</Button>
        </div>
      </div>
      <div className="section">
        <h2>What you get</h2>
        <div className="grid grid-3">
          {[
            ['📚', 'Free learning system', '8 practical mini-courses with lessons, examples and key takeaways — built for South African entrepreneurs.'],
            ['📝', 'Guided business builder', 'A 12-section business plan that is simple enough to hold in your mind, powerful enough for sponsors.'],
            ['🤖', 'AI Business Coach', 'Get instant, practical guidance on customers, pricing, marketing, finance, pitching and growth.'],
            ['🎓', 'Sponsor Ready status', 'When your profile, learning and plan are complete, you become discoverable to eligible sponsors.'],
            ['🎯', 'AI sponsor matching', 'We weigh your industry, location, age, stage and support needs to surface sponsors that fit you.'],
            ['💬', 'Connections & chat', 'Sponsors can send you a connection request. Accept and start a conversation toward funding or mentorship.'],
          ].map(([icon, title, desc]) => (
            <Card key={title} hover className="w-full">
              <div className="feature-icon">{icon}</div>
              <div className="bold mb-1">{title}</div>
              <div className="small muted">{desc}</div>
            </Card>
          ))}
        </div>
      </div>
      <div className="section section-alt">
        <h2>The value for you</h2>
        <div className="grid grid-2">
          <Card>
            <div className="card-title">Learn</div>
            <div className="card-sub mt-1">Gain real business knowledge — business basics, finance, marketing, operations, pitching.</div>
          </Card>
          <Card>
            <div className="card-title">Build</div>
            <div className="card-sub mt-1">Turn your idea into a structured business plan you are proud of.</div>
          </Card>
          <Card>
            <div className="card-title">Prepare</div>
            <div className="card-sub mt-1">Become Sponsor Ready with a profile that sponsors can trust.</div>
          </Card>
          <Card>
            <div className="card-title">Connect</div>
            <div className="card-sub mt-1">Get connected to sponsors who can fund, equip and mentor your dream.</div>
          </Card>
        </div>
        <div className="text-center mt-3">
          <Button to="/register" variant="primary" size="lg">Begin Your Journey →</Button>
        </div>
      </div>
    </div>
  );
}
