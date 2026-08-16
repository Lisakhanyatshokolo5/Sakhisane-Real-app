import { Card, Badge, SupportNeeds } from '../../components';
import { useApp } from '../../context/AppContext';

export function SponsorProfilePage() {
  const { sponsorProfile } = useApp();

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>Sponsor Profile 🏢</h1>
          <div className="subtitle">Your organisation and sponsorship preferences</div>
        </div>
      </div>

      <div className="grid grid-2">
        <Card>
          <div className="flex items-center gap-3 mb-3">
            <div style={{ width: 72, height: 72, borderRadius: 18, background: sponsorProfile.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 24 }}>{sponsorProfile.avatar}</div>
            <div>
              <div className="bold" style={{ fontSize: 18 }}>{sponsorProfile.name}</div>
              <div className="small muted">{sponsorProfile.organisationType}</div>
            </div>
          </div>
          <div className="small mb-2">📍 {sponsorProfile.location}</div>
          <div className="small mb-2">🏛 Founded {sponsorProfile.founded}</div>
          <p className="small muted">{sponsorProfile.description}</p>
        </Card>

        <Card>
          <div className="card-title mb-2">Sponsorship Preferences</div>
          <div className="small bold">Industries</div>
          <div className="flex gap-1 mt-1 mb-2" style={{ flexWrap: 'wrap' }}>
            {sponsorProfile.industries.map(i => <Badge key={i} color="purple">{i}</Badge>)}
          </div>
          <div className="small bold">Locations</div>
          <div className="flex gap-1 mt-1 mb-2" style={{ flexWrap: 'wrap' }}>
            {sponsorProfile.locations.map(l => <Badge key={l} color="teal">{l}</Badge>)}
          </div>
          <div className="small bold">Age range</div>
          <div className="small muted mb-2">{sponsorProfile.ageRange[0]}–{sponsorProfile.ageRange[1]} years</div>
          <div className="small bold">Business stages</div>
          <div className="flex gap-1 mt-1 mb-2" style={{ flexWrap: 'wrap' }}>
            {sponsorProfile.businessStages.map(s => <Badge key={s} color="amber">{s}</Badge>)}
          </div>
          <div className="small bold">Funding range</div>
          <div className="small muted">{sponsorProfile.fundingRange}</div>
        </Card>
      </div>

      <Card className="mt-3">
        <div className="card-title mb-2">Support Offered</div>
        <SupportNeeds needs={sponsorProfile.supportOffered} />
      </Card>
    </div>
  );
}