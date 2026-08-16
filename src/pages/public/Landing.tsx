import { Link } from 'react-router-dom';
import { Button, Card } from '../../components';

const journeySteps = ['IDEA', 'LEARN', 'BUILD', 'AI COACH', 'SPONSOR READY', 'AI MATCH', 'CONNECT', 'GROW'];

export function Landing() {
  return (
    <div>
      <div className="hero">
        <h1>
          SAKHISANE
          <div className="gradient-text">From Idea → Readiness → Opportunity</div>
        </h1>
        <p className="sub">
          Helping young women aged 18–34 turn business ideas into sustainable opportunities through learning, AI guidance and meaningful connections.
        </p>
        <div className="hero-actions">
          <Link to="/register" className="btn btn-primary btn-lg">Start Your Journey 🌱</Link>
          <Link to="/register-sponsor" className="btn btn-secondary btn-lg">Become a Sponsor 🏢</Link>
        </div>
        <div className="hero-image-wrap">
          <img src="/landing-hero.jpg" alt="Young women entrepreneurs building their businesses" className="hero-image" />
        </div>
      </div>

      <div className="journey">
        {journeySteps.map((step, i) => (
          <span key={step} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {i > 0 && <span className="journey-arrow">→</span>}
            <span className="journey-step">{step}</span>
          </span>
        ))}
      </div>

      <div className="section">
        <h2>The Problem</h2>
        <p className="lede">Young South African women have brilliant business ideas — but the journey from idea to a funded, sustainable business is broken.</p>
        <div className="grid grid-2">
          <Card>
            <div className="feature-icon" style={{ background: 'rgba(124,58,237,0.1)' }}>💡</div>
            <div className="card-title">Young women have ideas</div>
            <div className="card-sub mt-1">
              But they often lack business skills, funding, equipment, mentorship and the right connections to turn an idea into a growing business.
            </div>
          </Card>
          <Card>
            <div className="feature-icon" style={{ background: 'rgba(219,39,119,0.1)' }}>🏦</div>
            <div className="card-title">Sponsors have capital</div>
            <div className="card-sub mt-1">
              Companies, funds and NGOs have the money, equipment, mentors and opportunities — but struggle to find the right young women to support.
            </div>
          </Card>
        </div>
      </div>

      <div className="section section-alt">
        <h2>How Sakhisane Works</h2>
        <p className="lede">A complete ecosystem that takes a young woman from a business idea to a sponsor-ready, connected, growing business.</p>
        <div className="grid grid-4">
          {[
            ['👩🏾', 'Register', 'Young women join Sakhisane and share their business idea.'],
            ['📚', 'Learn', 'Complete practical mini-courses in business basics, finance, marketing and pitching.'],
            ['📝', 'Build', 'A guided business plan builder helps you structure your full business.'],
            ['🤖', 'AI Coach', 'Get instant help thinking through your biggest business challenges.'],
            ['🎓', 'Sponsor Ready', 'Your approved profile becomes discoverable to eligible sponsors.'],
            ['🎯', 'AI Match', 'Our smart algorithm matches you with the right sponsors.'],
            ['🤝', 'Connect', 'Sponsors send connection requests. You accept and open the chat.'],
            ['🚀', 'Grow', 'Secure funding, equipment and mentorship — and grow.'],
          ].map(([icon, title, desc]) => (
            <Card key={title} hover className="w-full">
              <div className="feature-icon">{icon}</div>
              <div className="bold mb-1">{title}</div>
              <div className="small muted">{desc}</div>
            </Card>
          ))}
        </div>
      </div>

      <div className="section">
        <h2>For Entrepreneurs</h2>
        <p className="lede">Everything you need to prepare your business and win support — free.</p>
        <div className="grid grid-3">
          {[
            ['📚', 'Learn for free', '8 focused mini-courses in business basics, finance, marketing, operations and pitching.'],
            ['📝', 'Build your business plan', 'A guided plan with 12 sections — built step by step with AI support.'],
            ['🤖', 'AI Coach', 'Instant help on customers, pricing, marketing, finance and pitching.'],
            ['🎓', 'Become Sponsor Ready', 'Complete your profile, learning and business plan to become discoverable.'],
            ['🎯', 'AI Sponsor Matching', 'Get matched with sponsors based on your industry, needs and stage.'],
            ['🚀', 'Connect and grow', 'Receive connection requests, chat, and secure funding, equipment and mentorship.'],
          ].map(([icon, title, desc]) => (
            <Card key={title} hover className="w-full">
              <div className="feature-icon">{icon}</div>
              <div className="bold mb-1">{title}</div>
              <div className="small muted">{desc}</div>
            </Card>
          ))}
        </div>
        <div className="mt-3">
          <Button to="/register" variant="primary">Start for Free →</Button>
        </div>
      </div>

      <div className="section section-alt">
        <h2>For Sponsors</h2>
        <p className="lede">Discover, match, connect and measure the impact of supporting young women entrepreneurs.</p>
        <div className="grid grid-2">
          {[
            ['🔍', 'Discover Sponsor Ready women', 'Filter by industry, location, age, stage and support needed to find your perfect match.'],
            ['🎯', 'AI-powered matching', 'A transparent weighted algorithm shows you exactly why each match is a good fit.'],
            ['💬', 'Connect and communicate', 'Send connection requests, chat directly and build real partnerships.'],
            ['📈', 'Measure your impact', 'Track women supported, funding committed, equipment provided, mentorship connections and potential jobs.'],
          ].map(([icon, title, desc]) => (
            <Card key={title} hover className="w-full">
              <div className="feature-icon">{icon}</div>
              <div className="bold mb-1">{title}</div>
              <div className="small muted">{desc}</div>
            </Card>
          ))}
        </div>
        <div className="mt-3">
          <Button to="/for-sponsors" variant="outline">Learn About Sponsorship →</Button>
        </div>
      </div>

      <div className="section">
        <h2>AI-Powered Features</h2>
        <p className="lede">Sakhisane uses smart technology to make the entrepreneur journey easier and matching smarter.</p>
        <div className="grid grid-3">
          {[
            ['🤖', 'AI Business Coach', 'Chat-style mentor answers questions about ideas, customers, pricing, marketing, finance, pitching and growth.'],
            ['🎯', 'AI Matching', 'A weighted matching engine (Industry, Location, Age, Stage, Funding, Equipment, Mentorship) surfaces the right connections.'],
            ['🔒', 'Privacy-first by design', 'Authentic business plans stay private. You decide exactly what sponsors can see.'],
          ].map(([icon, title, desc]) => (
            <Card key={title} hover className="w-full">
              <div className="feature-icon">{icon}</div>
              <div className="bold mb-1">{title}</div>
              <div className="small muted">{desc}</div>
            </Card>
          ))}
        </div>
      </div>

      <div className="section">
        <h2>IP Protection</h2>
        <p className="lede">Your business plan is yours. Sakhisane treats it with full care.</p>
        <div className="grid grid-2">
          <Card>
            <div className="card-title">🔒 What stays private</div>
            <ul className="mt-2 small" style={{ paddingLeft: 18, listStyle: 'disc', color: 'var(--text-muted)' }}>
              <li>Your full business plan</li>
              <li>Detailed financials</li>
              <li>Supplier information</li>
              <li>Detailed strategy and documents</li>
            </ul>
          </Card>
          <Card>
            <div className="card-title">👀 What sponsors can see</div>
            <ul className="mt-2 small" style={{ paddingLeft: 18, listStyle: 'disc', color: 'var(--text-muted)' }}>
              <li>Name, age and general location</li>
              <li>Business, industry and stage</li>
              <li>Short description</li>
              <li>Funding, equipment & mentorship needs</li>
              <li>🎓 Sponsor Ready status</li>
            </ul>
          </Card>
        </div>
        <p className="small muted mt-2">You control everything. Your Sponsor Ready profile only shares approved information, and your detailed business plan is never exposed without your permission.</p>
      </div>

      <div className="section section-alt">
        <h2>Support Types</h2>
        <p className="lede">Sponsors support entrepreneurs in three clear ways.</p>
        <div className="grid grid-3">
          <Card className="w-full" hover>
            <div className="emoji-lg">💰</div>
            <div className="bold mt-1">Funding</div>
            <div className="small muted mt-1">Capital to launch, grow and sustain the business. From equipment to start-up costs — tracked to your needs.</div>
          </Card>
          <Card className="w-full" hover>
            <div className="emoji-lg">🧰</div>
            <div className="bold mt-1">Equipment</div>
            <div className="small muted mt-1">Physical equipment that got you the equipment you need to operate and deliver for your customers.</div>
          </Card>
          <Card className="w-full" hover>
            <div className="emoji-lg">🤝</div>
            <div className="bold mt-1">Mentorship</div>
            <div className="small muted mt-1">Real guidance from people who have done it — scheduled connections with experienced mentors.</div>
          </Card>
        </div>
      </div>

      <div className="section">
        <h2>Impact</h2>
        <p className="lede">We build with impact — real businesses, real jobs, real communities.</p>
        <div className="grid grid-4" style={{ textAlign: 'center' }}>
          <Card><div className="bold" style={{ fontSize: 34, color: 'var(--primary-dark)' }}>2,400+</div><div className="small muted">Young women learning</div></Card>
          <Card><div className="bold" style={{ fontSize: 34, color: 'var(--accent)' }}>120+</div><div className="small muted">Sponsors connected</div></Card>
          <Card><div className="bold" style={{ fontSize: 34, color: 'var(--teal)' }}>R5.2m</div><div className="small muted">Funding committed</div></Card>
          <Card><div className="bold" style={{ fontSize: 34, color: 'var(--amber)' }}>380+</div><div className="small muted">Potential jobs created</div></Card>
        </div>
      </div>

      <div className="section">
        <h2>Revenue Model — Sustainable and Free for Women</h2>
        <p className="lede">Sakhisane is free to every young woman entrepreneur. Sponsors fund the ecosystem.</p>
        <div className="grid grid-3">
          {[
            ['👩🏾', 'Entrepreneurs', 'Free. Always.'],
            ['🏢', 'Sponsors', 'Paid subscriptions to discover Sponsor Ready entrepreneurs and run programmes.'],
            ['🏛️', 'Corporates', 'Sponsored entrepreneurship programmes with recruitment, learning, matching, coaching & impact.'],
            ['📊', 'Organisations', 'Premium impact reporting and dashboard for programme funders.'],
          ].map(([icon, title, desc]) => (
            <Card key={title} hover className="w-full">
              <div className="feature-icon">{icon}</div>
              <div className="bold mb-1">{title}</div>
              <div className="small muted">{desc}</div>
            </Card>
          ))}
        </div>
      </div>

      <div className="section text-center" style={{ paddingBottom: 90 }}>
        <h2>Ready to build your story?</h2>
        <p className="lede" style={{ margin: '0 auto 28px' }}>
          Whether you are ready to start a business or ready to support the next generation of women entrepreneurs...
        </p>
        <div className="hero-actions">
          <Button to="/register" variant="primary" size="lg">Start as an Entrepreneur</Button>
          <Button to="/register-sponsor" variant="outline" size="lg">Become a Sponsor</Button>
        </div>
      </div>
    </div>
  );
}
