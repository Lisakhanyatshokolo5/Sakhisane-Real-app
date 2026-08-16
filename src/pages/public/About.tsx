import { Button, Card } from '../../components';

export function About() {
  return (
    <div>
      <div className="hero" style={{ padding: '60px 32px' }}>
        <h1>About <span className="gradient-text">Sakhisane</span></h1>
        <p className="sub">
          We connect two sides of one problem — talented young women with business ideas, and sponsors with the resources to back them.
        </p>
        <div className="hero-image-wrap" style={{ maxWidth: 800 }}>
          <img src="/about.jpg" alt="Sakhisane community of women entrepreneurs and sponsors" className="hero-image" />
        </div>
      </div>

      <div className="section">
        <h2>Our Story</h2>
        <p className="lede">
          South Africa is full of entrepreneurial talent. Every day, young women across townships, cities and rural communities come up with brilliant business ideas — a bakery, a mobile service, a design studio, a tech solution.
        </p>
        <p className="lede">
          But between a great idea and a growing business stands a broken bridge: missing business skills, no funding, no equipment, no mentorship and no connections to the people who can help.
        </p>
        <p className="lede" style={{ marginBottom: 36 }}>
          Meanwhile, corporates, funds and NGOs have the capital, equipment and expertise to change lives — but they struggle to find the right, prepared, trustworthy young women to support.
        </p>
        <div className="grid grid-2">
          <Card>
            <div className="feature-icon" style={{ background: 'rgba(124,58,237,0.1)' }}>👩🏾</div>
            <div className="card-title">Young women have ideas</div>
            <ul className="mt-2 small" style={{ paddingLeft: 18, listStyle: 'disc', color: 'var(--text-muted)' }}>
              <li>Business skills and training</li>
              <li>Start-up funding</li>
              <li>Equipment to operate</li>
              <li>Mentorship and guidance</li>
              <li>Connections to the right people</li>
            </ul>
          </Card>
          <Card>
            <div className="feature-icon" style={{ background: 'rgba(219,39,119,0.1)' }}>🏢</div>
            <div className="card-title">Sponsors have resources</div>
            <ul className="mt-2 small" style={{ paddingLeft: 18, listStyle: 'disc', color: 'var(--text-muted)' }}>
              <li>Funding and grant capital</li>
              <li>Equipment and inventory</li>
              <li>Mentors and expert teams</li>
              <li>Corporate programmes</li>
            </ul>
            <p className="small muted mt-2">…but they can't easily find the right prepared entrepreneurs.</p>
          </Card>
        </div>
      </div>

      <div className="section section-alt">
        <h2>How Sakhisane bridges the gap</h2>
        <p className="lede">
          Young women join free, learn practical business skills, build a real business plan, get AI coaching and become 🎓 Sponsor Ready. Sponsors then discover prepared, matched entrepreneurs and provide funding, equipment and mentorship.
        </p>
        <div className="grid grid-2">
          <Card>
            <div className="card-title">🎓 Sponsor Ready, not just registered</div>
            <div className="card-sub mt-1">
              Every entrepreneur who appears to sponsors has completed learning, built their business plan and prepared a professional profile. Sponsors see quality, not just quantity.
            </div>
          </Card>
          <Card>
            <div className="card-title">🎯 Matched, not random</div>
            <div className="card-sub mt-1">
              Our weighted matching engine considers industry, location, age, stage and support needs — so the right women and the right sponsors find each other.
            </div>
          </Card>
        </div>
        <div className="flex gap-2 mt-3" style={{ flexWrap: 'wrap' }}>
          <Button to="/how-it-works" variant="primary">See How It Works</Button>
          <Button to="/register" variant="outline">Join Now — Free</Button>
        </div>
      </div>

      <div className="section text-center">
        <h2>Our Mission</h2>
        <p className="lede" style={{ margin: '0 auto' }}>
          To unlock the business potential of young South African women by connecting their ideas with the learning, preparation and sponsorship they need to grow — sustainably and at scale.
        </p>
        <div className="grid grid-4 mt-3" style={{ textAlign: 'center' }}>
          <Card><div className="bold" style={{ fontSize: 34, color: 'var(--primary-dark)' }}>100%</div><div className="small muted">Free for women</div></Card>
          <Card><div className="bold" style={{ fontSize: 34, color: 'var(--accent)' }}>8</div><div className="small muted">Practical mini-courses</div></Card>
          <Card><div className="bold" style={{ fontSize: 34, color: 'var(--teal)' }}>12</div><div className="small muted">Business plan sections</div></Card>
          <Card><div className="bold" style={{ fontSize: 34, color: 'var(--amber)' }}>3</div><div className="small muted">Support types: Funding · Equipment · Mentorship</div></Card>
        </div>
      </div>
    </div>
  );
}