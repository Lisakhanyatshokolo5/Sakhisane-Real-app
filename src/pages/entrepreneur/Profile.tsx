import { useApp } from '../../context/AppContext';
import { Button, Card, Badge, ProgressBar, Avatar, SupportNeeds, Toggle } from '../../components';
import { matchingService } from '../../services';

export function EntrepreneurProfile() {
  const { entrepreneur, courses, businessPlan, getCourseProgress, isSponsorReady, updatePrivacy, sponsorProfile } = useApp();
  const bpPct = Math.round((businessPlan.sections.filter(s => s.completed).length / businessPlan.sections.length) * 100);
  const learningPct = Math.round((courses.filter(c => getCourseProgress(c.id) === 100).length / courses.length) * 100);
  const ready = isSponsorReady();
  const match = matchingService.calculate(entrepreneur, sponsorProfile);

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>My Profile 👤</h1>
          <div className="subtitle">{ready ? '✔ Full profile, ready for sponsors' : 'Complete your profile to become Sponsor Ready'}</div>
        </div>
        {ready ? <Badge color="teal">🎓 Sponsor Ready</Badge> : <Badge color="amber">In Progress</Badge>}
      </div>

      {ready ? (
        <div className="ready-banner mb-3">
          <span className="emoji">🎓</span>
          <div style={{ flex: 1 }}>
            <div className="bold" style={{ fontSize: 18 }}>Congratulations!</div>
            <div className="small">You are now Sponsor Ready. Your profile can now be discovered by eligible sponsors.</div>
            <div className="small mt-1">Sponsor Ready does not guarantee funding — it means your preparation journey is complete.</div>
          </div>
          <div className="flex gap-1">
            <Button to="/entrepreneur/matches" variant="primary" size="sm">See Matches</Button>
          </div>
        </div>
      ) : (
        <Card className="mb-3">
          <div className="bold mb-1">Complete your Sakhisane journey to become Sponsor Ready.</div>
          <div className="ready-checklist mt-2">
            <div className={`ready-item ${100 === 100 ? '' : 'incomplete'}`}><span className="check">✓</span> Required profile information</div>
            <div className={`ready-item ${learningPct === 100 ? '' : 'incomplete'}`}><span className="check">{learningPct === 100 ? '✓' : ''}</span> Required learning ({learningPct}%)</div>
            <div className={`ready-item ${bpPct === 100 ? '' : 'incomplete'}`}><span className="check">{bpPct === 100 ? '✓' : ''}</span> Required business plan sections ({bpPct}%)</div>
          </div>
          <div className="flex gap-1 mt-3">
            <Button to="/entrepreneur/learning" variant="secondary" size="sm">Continue Learning</Button>
            <Button to="/entrepreneur/business" variant="primary" size="sm">Finish Business Plan</Button>
          </div>
        </Card>
      )}

      <div className="grid grid-2">
        <Card>
          <div className="card-title mb-3">Personal Information</div>
          <div className="flex items-center gap-3 mb-3">
            <div
              style={{
                width: 80, height: 80, borderRadius: '50%',
                background: entrepreneur.gradient,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', fontWeight: 800, fontSize: 26,
              }}
            >
              {entrepreneur.avatar}
            </div>
            <div>
              <div className="bold" style={{ fontSize: 18 }}>{entrepreneur.name}</div>
              <div className="small muted">{entrepreneur.age} years old • {entrepreneur.gender}</div>
              <div className="small muted">📍 {entrepreneur.location}</div>
            </div>
          </div>
          <div className="small">{entrepreneur.bio}</div>
        </Card>

        <Card>
          <div className="card-title mb-3">Business</div>
          <div className="bold" style={{ fontSize: 18 }}>{entrepreneur.businessName}</div>
          <div className="small muted">{entrepreneur.businessIdea}</div>
          <div className="flex gap-1 mt-2" style={{ flexWrap: 'wrap' }}>
            <Badge color="purple">{entrepreneur.industry}</Badge>
            <Badge color="amber">{entrepreneur.stage}</Badge>
          </div>
          <div className="divider" />
          <div className="small bold mb-1">Support Needed:</div>
          <SupportNeeds needs={entrepreneur.supportNeeded} />
          <div className="divider" />
          <div className="small bold">Funding Needed</div>
          <div className="bold" style={{ fontSize: 22, color: 'var(--primary-dark)' }}>{entrepreneur.fundingNeeded}</div>
        </Card>
      </div>

      <div className="grid grid-2 mt-3">
        <Card>
          <div className="card-title mb-2">Learning Progress</div>
          <ProgressBar value={learningPct} />
          <div className="small muted mt-2">{courses.filter(c => getCourseProgress(c.id) === 100).length} of {courses.length} courses complete</div>
        </Card>
        <Card>
          <div className="card-title mb-2">Business Plan Progress</div>
          <ProgressBar value={bpPct} />
          <div className="small muted mt-2">{businessPlan.sections.filter(s => s.completed).length} of {businessPlan.sections.length} sections complete</div>
        </Card>
      </div>

      <Card className="mt-3">
        <div className="card-title mb-1">Privacy Settings</div>
        <div className="small muted mb-2">Control what sponsors can see.</div>
        <Toggle
          checked={entrepreneur.privacy.showBusinessDescription}
          onChange={v => updatePrivacy({ ...entrepreneur.privacy, showBusinessDescription: v })}
          label="Show business description"
        />
        <Toggle
          checked={entrepreneur.privacy.showFundingRequirements}
          onChange={v => updatePrivacy({ ...entrepreneur.privacy, showFundingRequirements: v })}
          label="Show funding requirements"
        />
        <Toggle
          checked={entrepreneur.privacy.showEquipmentRequirements}
          onChange={v => updatePrivacy({ ...entrepreneur.privacy, showEquipmentRequirements: v })}
          label="Show equipment requirements"
        />
        <Toggle
          checked={entrepreneur.privacy.showMentorshipRequirements}
          onChange={v => updatePrivacy({ ...entrepreneur.privacy, showMentorshipRequirements: v })}
          label="Show mentorship requirements"
        />
        <Toggle
          checked={entrepreneur.privacy.shareDetailedBusinessPlan}
          onChange={v => updatePrivacy({ ...entrepreneur.privacy, shareDetailedBusinessPlan: v })}
          label="Share detailed business plan"
        />
        <div className="small muted mt-2" style={{ background: '#f6f3fb', padding: 12, borderRadius: 12 }}>
          🔒 Your full business plan is private. Sponsors only see the information you approve above.
        </div>
      </Card>
    </div>
  );
}