import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button, Card, Badge, ProgressBar } from '../../components';

export function BusinessBuilder() {
  const { businessPlan, saveBusinessPlanSection } = useApp();
  const navigate = useNavigate();
  const { section } = useParams();
  const [draft, setDraft] = useState('');

  useEffect(() => {
    setDraft('');
    if (section) {
      const sec = businessPlan.sections.find(s => s.id === section);
      if (sec?.answer) setDraft(sec.answer);
    }
  }, [section]);

  const completed = businessPlan.sections.filter(s => s.completed).length;
  const total = businessPlan.sections.length;
  const pct = Math.round((completed / total) * 100);

  const activeSection = section ? businessPlan.sections.find(s => s.id === section) : undefined;

  const save = () => {
    if (activeSection && draft.trim()) {
      saveBusinessPlanSection(activeSection.id, draft);
      setDraft('');
      navigate('/entrepreneur/business');
    }
  };

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>Business Builder 📝</h1>
          <div className="subtitle">Build your business plan step by step</div>
        </div>
        <Badge color={pct === 100 ? 'green' : 'purple'}>{completed} / {total} complete</Badge>
      </div>

      <Card className="mb-3">
        <ProgressBar value={pct} label="Business Plan Progress" />
      </Card>

      {activeSection ? (
        <Card>
          <div className="flex justify-between items-center mb-2">
            <div>
              <div className="card-title">{activeSection.title}</div>
              <div className="small muted">{activeSection.question}</div>
            </div>
            <Button variant="secondary" size="sm" onClick={() => navigate('/entrepreneur/business')}>← All Sections</Button>
          </div>
          <p className="small muted mb-2">{activeSection.explanation}</p>
          <textarea
            className="textarea"
            value={draft || activeSection.answer || ''}
            onChange={e => setDraft(e.target.value)}
            placeholder={activeSection.placeholder}
          />
          <div className="flex gap-1 mt-2">
            <Button variant="primary" onClick={save} disabled={!draft.trim()}>Save Section</Button>
            <Button variant="outline" onClick={() => navigate('/entrepreneur/ai-coach')}>Need help? Ask AI Coach 🤖</Button>
          </div>
        </Card>
      ) : (
        <div className="grid grid-2">
          {businessPlan.sections.map(s => (
            <Card key={s.id} hover className="w-full" onClick={() => navigate(`/entrepreneur/business/${s.id}`)} style={{ cursor: 'pointer' }}>
              <div className="flex justify-between items-center mb-1">
                <span className="bold">{s.title}</span>
                {s.completed ? <Badge color="green">✓ Done</Badge> : <Badge color="amber">In Progress</Badge>}
              </div>
              <div className="small muted">{s.question}</div>
              {s.answer && <div className="small mt-2" style={{ color: 'var(--text)', background: '#f6f3fb', padding: 10, borderRadius: 10 }}>{s.answer}</div>}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}