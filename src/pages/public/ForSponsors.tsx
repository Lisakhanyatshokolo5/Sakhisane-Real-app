import { Button, Card } from '../../components';

export function ForSponsors() {
  return (
    <div>
      <div className="hero" style={{ padding: '60px 32px' }}>
        <h1>For <span className="gradient-text">Sponsors</span></h1>
        <p className="sub">
          Discover prepared, Sponsor Ready young women entrepreneurs — matched to your funding, equipment and mentorship goals.
        </p>
        <div className="hero-actions">
          <Button to="/register-sponsor" variant="primary" size="lg">Become a Sponsor</Button>
          <Button to="/sponsor/dashboard" variant="outline" size="lg">View Sponsor Dashboard</Button>
        </div>
      </div>
      <div className="section">
        <h2>Find the right entrepreneurs</h2>
        <p className="lede">Every entrepreneur on Sakhisane has completed learning, business planning and profile preparation before sponsors ever see them.</p>
        <div className="grid grid-3">
          {[
            ['🔍', 'Discover', 'Search Sponsor Ready entrepreneurs by industry, location, age, stage and support required.'],
            ['🎯', 'AI Match', 'A transparent weighted algorithm shows you why each entrepreneur is a fit before you connect.'],
            ['💬', 'Connect', 'Send a connection request. Once accepted, chat directly to begin a real partnership.'],
            ['📈', 'Measure impact', 'Track women supported, funding committed, equipment provided and potential jobs created.'],
            ['🛡️', 'Privacy protected', 'Entrepreneurs control exactly what you can see — professional and safe.'],
            ['🏆', 'Build a programme', 'Sponsor 100 women: recruitment, learning, preparation, matching, connections, impact tracking — all in one platform.'],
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
        <h2>Your support changes everything</h2>
        <div className="grid grid-3">
          <Card className="w-full" hover>
            <div className="emoji-lg">💰</div>
            <div className="bold mt-1">Funding</div>
            <div className="small muted mt-1">Provide capital that launches and grows businesses. Fully reported.</div>
          </Card>
          <Card className="w-full" hover>
            <div className="emoji-lg">🧰</div>
            <div className="bold mt-1">Equipment</div>
            <div className="small muted mt-1">Give businesses the physical tools to operate — from machinery to tech.</div>
          </Card>
          <Card className="w-full" hover>
            <div className="emoji-lg">🤝</div>
            <div className="bold mt-1">Mentorship</div>
            <div className="small muted mt-1">Connect your team and experts with the next generation of leaders.</div>
          </Card>
        </div>
      </div>
      <div className="section text-center">
        <h2>Sponsor 100 Women</h2>
        <p className="lede" style={{ margin: '0 auto 28px' }}>
          Sakhisane provides recruitment, learning, preparation, matching, connections and impact tracking — so your programme is seamless.
        </p>
        <Button to="/register-sponsor" variant="primary" size="lg">Start Sponsoring →</Button>
      </div>
    </div>
  );
}