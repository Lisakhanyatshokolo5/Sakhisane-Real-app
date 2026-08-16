import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button, Card, ProgressBar, Avatar, Badge, SupportNeeds, JourneyTracker, StatusBadge } from '../../components';
import { entrepreneurs } from '../../data/users';
import { matchingService } from '../../services';

export function EntrepreneurDashboard() {
  const { entrepreneur, courses, businessPlan, getCourseProgress, getPendingConnections, notifications, getMatchScore, sponsorProfile } = useApp();
  const navigate = useNavigate();
  const bpProgress = Math.round((businessPlan.sections.filter(s => s.completed).length / businessPlan.sections.length) * 100);
  const learningDone = courses.filter(c => getCourseProgress(c.id) === 100).length;
  const learningPct = Math.round((learningDone / courses.length) * 100);
  const profilePct = 100;
  const pending = getPendingConnections();
  const sponsorMatch = getMatchScore(entrepreneur.id, sponsorProfile.id);
  const match = matchingService.calculate(entrepreneur, sponsorProfile);

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>Welcome back, {entrepreneur.name.split(' ')[0]} 👋🏾</h1>
          <div className="subtitle">{entrepreneur.businessName}</div>
        </div>
        <div className="flex items-center gap-2">
          <Badge color="amber">🟡 IN PROGRESS</Badge>
          {entrepreneur.sponsorReady && <Badge color="teal">🎓 Sponsor Ready</Badge>}
        </div>
      </div>

      <Card className="mb-3">
        <div className="card-title mb-2">Your Journey</div>
        <JourneyTracker current="learning" />
      </Card>

      <div className="grid grid-4 mb-3">
        <Card hover>
          <div className="bold" style={{ fontSize: 30, color: 'var(--primary-dark)' }}>{learningPct}%</div>
          <div className="small muted">Learning Progress</div>
        </Card>
        <Card hover>
          <div className="bold" style={{ fontSize: 30, color: 'var(--accent)' }}>{bpProgress}%</div>
          <div className="small muted">Business Plan</div>
        </Card>
        <Card hover>
          <div className="bold" style={{ fontSize: 30, color: 'var(--teal)' }}>100%</div>
          <div className="small muted">Profile Complete</div>
        </Card>
        <Card hover>
          <div className="bold" style={{ fontSize: 30, color: 'var(--amber)' }}>{pending.length}</div>
          <div className="small muted">Connection Requests</div>
        </Card>
      </div>

      <div className="grid grid-2">
        <Card>
          <div className="card-title mb-2">Learning Progress</div>
          <ProgressBar value={learningPct} />
          <div className="small muted mt-2">{learningDone} / {courses.length} courses complete</div>
          <Link to="/entrepreneur/learning" className="btn btn-secondary btn-sm mt-2">Continue Learning →</Link>
        </Card>
        <Card>
          <div className="card-title mb-2">Business Plan</div>
          <ProgressBar value={bpProgress} />
          <div className="small muted mt-2">{businessPlan.sections.filter(s => s.completed).length} / {businessPlan.sections.length} sections complete</div>
          <Link to="/entrepreneur/business" className="btn btn-secondary btn-sm mt-2">Open Business Builder →</Link>
        </Card>
      </div>

      {entrepreneur.sponsorReady ? (
        <div className="ready-banner mt-3">
          <span className="emoji">🎓</span>
          <div style={{ flex: 1 }}>
            <div className="bold" style={{ fontSize: 17 }}>You are Sponsor Ready!</div>
            <div className="small">Your profile is now discoverable by eligible sponsors. {entrepreneur.name.split(' ')[0]} — {entrepreneur.supportNeeded.length} support need(s):</div>
            <div className="mt-1"><SupportNeeds needs={entrepreneur.supportNeeded} /></div>
          </div>
          <div className="flex gap-1">
            <Button to="/entrepreneur/profile" variant="secondary" size="sm">View Sponsor Profile</Button>
            <Button to="/entrepreneur/matches" variant="primary" size="sm">See Matches</Button>
          </div>
        </div>
      ) : (
        <Card className="mt-3">
          <div className="bold mb-1">Complete your Sakhisane journey to become Sponsor Ready.</div>
          <div className="small muted mb-2">Finish your learning, business plan and profile to open yourself to sponsors.</div>
          <Button to="/entrepreneur/learning" variant="primary" size="sm">Continue My Journey</Button>
        </Card>
      )}

      <div className="grid grid-3 mt-3">
        <Card hover>
          <div className="emoji-lg">🎯</div>
          <div className="bold mt-1">Sponsor Match</div>
          <div className="small muted">Our AI found: {sponsorProfile.name}</div>
          <div className="mt-2"><Badge color="green">{match.score}% Match</Badge></div>
          <Link to="/entrepreneur/matches" className="btn btn-outline btn-sm mt-2">View Match</Link>
        </Card>
        <Card hover>
          <div className="emoji-lg">🔔</div>
          <div className="bold mt-1">Notifications</div>
          <div className="small muted">{notifications.filter(n => !n.read && n.targetRole === 'entrepreneur').length} unread</div>
          <Link to="/entrepreneur/notifications" className="btn btn-outline btn-sm mt-2">View Notifications</Link>
        </Card>
        <Card hover>
          <div className="emoji-lg">💬</div>
          <div className="bold mt-1">Messages</div>
          <div className="small muted">Chat with your connected sponsors</div>
          <Link to="/entrepreneur/messages" className="btn btn-outline btn-sm mt-2">Open Messages</Link>
        </Card>
      </div>
    </div>
  );
}
