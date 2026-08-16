import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Button, Card } from '../../components';
import { sponsor } from '../../data/users';

export function EntrepreneurMessages() {
  const { entrepreneur, conversations, sendMessage } = useApp();
  const [activeConvId, setActiveConvId] = useState<string | null>(conversations.find(c => c.entrepreneurId === entrepreneur.id)?.connectionId || null);
  const [input, setInput] = useState('');

  const myConvs = conversations.filter(c => c.entrepreneurId === entrepreneur.id);
  const active = myConvs.find(c => c.connectionId === activeConvId);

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
          <div className="subtitle">Chat with your sponsors</div>
        </div>
      </div>

      <div className="grid grid-2">
        <Card>
          <div className="card-title mb-2">Conversations</div>
          {myConvs.length === 0 && <div className="small muted">No conversations yet. Connect with a sponsor to start chatting.</div>}
          {myConvs.map(conv => (
            <div
              key={conv.connectionId}
              className="list-item"
              style={{ cursor: 'pointer', background: conv.connectionId === activeConvId ? 'rgba(124,58,237,0.05)' : 'transparent', borderRadius: 12 }}
              onClick={() => setActiveConvId(conv.connectionId)}
            >
              <div style={{ width: 44, height: 44, borderRadius: 14, background: sponsor.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800 }}>
                {sponsor.avatar}
              </div>
              <div style={{ flex: 1 }}>
                <div className="bold small">{sponsor.name}</div>
                <div className="small muted">{(conv.messages[conv.messages.length - 1]?.text || 'Start a conversation').slice(0, 40)}…</div>
              </div>
              {conv.messages.some(m => m.sender === 'sponsor' && !m.read) && <span className="nav-badge">●</span>}
            </div>
          ))}
        </Card>

        <Card style={{ minHeight: 460, display: 'flex', flexDirection: 'column' }}>
          {active ? (
            <>
              <div className="flex items-center gap-2 mb-3">
                <div style={{ width: 44, height: 44, borderRadius: 14, background: sponsor.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800 }}>
                  {sponsor.avatar}
                </div>
                <div>
                  <div className="bold small">{sponsor.name}</div>
                  <div className="small muted">Connected</div>
                </div>
              </div>
              <div className="coach-messages" style={{ flex: 1, minHeight: 300 }}>
                {active.messages.length === 0 && <div className="small muted text-center">No messages yet. Say hello! 👋</div>}
                {active.messages.map(m => (
                  <div key={m.id} className={`chat-bubble ${m.sender === 'entrepreneur' ? 'out' : 'in'}`}>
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
              <div className="small muted">Choose a conversation to start chatting with a sponsor.</div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}