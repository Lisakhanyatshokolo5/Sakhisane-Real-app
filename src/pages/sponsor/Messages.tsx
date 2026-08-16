import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Button, Card } from '../../components';
import { entrepreneurs, loadRegisteredEntrepreneurs } from '../../data/users';

export function SponsorMessages() {
  const { sponsorProfile, conversations, sendMessage } = useApp();
  const [activeConvId, setActiveConvId] = useState<string | null>(conversations.find(c => c.sponsorId === sponsorProfile.id)?.connectionId || null);
  const [input, setInput] = useState('');

  const allEnts = [...entrepreneurs, ...loadRegisteredEntrepreneurs()];
  const myConvs = conversations.filter(c => c.sponsorId === sponsorProfile.id);
  const active = myConvs.find(c => c.connectionId === activeConvId);
  const ent = active ? allEnts.find(e => e.id === active.entrepreneurId) : undefined;

  const send = () => {
    if (active && input.trim()) {
      sendMessage(active.connectionId, input.trim());
      setInput('');
    }
  };

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>Messages 💬</h1>
          <div className="subtitle">Chat with your connected entrepreneurs</div>
        </div>
      </div>

      <div className="grid grid-2">
        <Card>
          <div className="card-title mb-2">Conversations</div>
          {myConvs.length === 0 && <div className="small muted">No conversations yet. Connect with an entrepreneur to start chatting.</div>}
          {myConvs.map(conv => {
            const convEnt = allEnts.find(e => e.id === conv.entrepreneurId);
            return (
              <div
                key={conv.connectionId}
                className="list-item"
                style={{ cursor: 'pointer', background: conv.connectionId === activeConvId ? 'rgba(124,58,237,0.05)' : 'transparent', borderRadius: 12 }}
                onClick={() => setActiveConvId(conv.connectionId)}
              >
                {convEnt && (
                  <>
                    <div style={{ width: 44, height: 44, borderRadius: '50%', background: convEnt.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800 }}>{convEnt.avatar}</div>
                    <div style={{ flex: 1 }}>
                      <div className="bold small">{convEnt.name}</div>
                      <div className="small muted">{(conv.messages[conv.messages.length - 1]?.text || 'Start a conversation').slice(0, 40)}…</div>
                    </div>
                  </>
                )}
                {conv.messages.some(m => m.sender === 'entrepreneur' && !m.read) && <span className="nav-badge">●</span>}
              </div>
            );
          })}
        </Card>

        <Card style={{ minHeight: 460, display: 'flex', flexDirection: 'column' }}>
          {active && ent ? (
            <>
              <div className="flex items-center gap-2 mb-3">
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: ent.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800 }}>{ent.avatar}</div>
                <div>
                  <div className="bold small">{ent.name} — {ent.businessName}</div>
                  <div className="small muted">Connected</div>
                </div>
              </div>
              <div className="coach-messages" style={{ flex: 1, minHeight: 300 }}>
                {active.messages.length === 0 && <div className="small muted text-center">No messages yet. Introduce yourself! 👋</div>}
                {active.messages.map(m => (
                  <div key={m.id} className={`chat-bubble ${m.sender === 'sponsor' ? 'out' : 'in'}`}>
                    {m.text}
                    <span className="chat-time">{m.timestamp}</span>
                  </div>
                ))}
              </div>
              <div className="coach-input">
                <input className="input" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Type a message…" />
                <Button onClick={send} disabled={!input.trim()}>Send</Button>
              </div>
            </>
          ) : (
            <div className="text-center" style={{ margin: 'auto' }}>
              <div className="emoji-lg mb-2">💬</div>
              <div className="bold">Select a conversation</div>
              <div className="small muted">Choose a conversation to start chatting with an entrepreneur.</div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}