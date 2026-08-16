import { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { aiCoachService } from '../../services';
import { Button, Card, Badge } from '../../components';
import type { CoachMessage } from '../../services';

const initialMessages: CoachMessage[] = [
  {
    id: 'c-welcome',
    sender: 'coach',
    text: "Hello {name}! 👋🏾 I'm your Sakhisane AI Coach. I'm here to help you think through your business — your customers, pricing, marketing, money, plan, or pitch. What would you like to work through today?",
    time: '09:00',
  },
];

export function AICoach() {
  const { entrepreneur } = useApp();
  const [messages, setMessages] = useState<CoachMessage[]>(() =>
    initialMessages.map(m => ({ ...m, text: m.text.replace('{name}', entrepreneur.name.split(' ')[0]) }))
  );
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const send = async (text?: string) => {
    const content = (text || input).trim();
    if (!content || loading) return;
    const userMsg: CoachMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: content,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    try {
      const reply = await aiCoachService.sendMessage(content);
      setMessages(prev => [...prev, reply]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>Sakhisane AI Coach 🤖</h1>
          <div className="subtitle">Your personal business thinking partner — powered by AI</div>
        </div>
        <Badge color="purple">Online</Badge>
      </div>

      <Card className="coach-chat">
        <div className="coach-messages">
          {messages.map(m => (
            <div key={m.id} className={`chat-bubble ${m.sender === 'user' ? 'out' : 'in'}`}>
              {m.sender === 'coach' && <span style={{ marginRight: 4 }}>🤖</span>}
              {m.text}
              <span className="chat-time">{m.time}</span>
            </div>
          ))}
          {loading && (
            <div className="chat-bubble in">
              <div className="small muted">Thinking…</div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
        <div>
          {messages.length <= 1 && (
            <div className="flex gap-1" style={{ flexWrap: 'wrap' }}>
              {aiCoachService.getSuggestedQuestions().map(q => (
                <button key={q} className="suggestion-chip" onClick={() => send(q)}>{q}</button>
              ))}
            </div>
          )}
        </div>
        <div className="coach-input">
          <input
            className="input"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
            placeholder="Ask me anything about your business…"
          />
          <Button onClick={() => send()} disabled={!input.trim() || loading}>Send</Button>
        </div>
      </Card>
    </div>
  );
}