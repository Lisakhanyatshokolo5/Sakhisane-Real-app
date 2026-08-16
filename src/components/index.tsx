import React, { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Entrepreneur } from '../types';

// ---- Button ----
interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  to?: string;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit';
}

export function Button({ children, variant = 'primary', size = 'md', onClick, to, disabled, className = '', type = 'button' }: ButtonProps) {
  const classes = `btn btn-${variant}${size !== 'md' ? ` btn-${size}` : ''} ${className}`;
  if (to) return <Link to={to} className={classes}>{children}</Link>;
  return <button type={type} className={classes} onClick={onClick} disabled={disabled}>{children}</button>;
}

// ---- Card ----
export function Card({ children, className = '', hover, onClick, style }: { children: ReactNode; className?: string; hover?: boolean; onClick?: () => void; style?: React.CSSProperties }) {
  return <div className={`card ${hover ? 'card-hover' : ''} ${className}`} onClick={onClick} style={style}>{children}</div>;
}

// ---- Badge ----
export function Badge({ children, color = 'purple' }: { children: ReactNode; color?: 'purple' | 'pink' | 'green' | 'amber' | 'teal' | 'red' | 'blue' }) {
  return <span className={`badge badge-${color}`}>{children}</span>;
}

// ---- ProgressBar ----
export function ProgressBar({ value, label }: { value: number; label?: string }) {
  return (
    <div>
      {label && (
        <div className="progress-label">
          <span>{label}</span>
          <span className="pct">{value}%</span>
        </div>
      )}
      <div className="progress-track"><div className="progress-fill" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} /></div>
    </div>
  );
}

// ---- Avatar ----
export function Avatar({ initials, gradient, size = 48 }: { initials: string; gradient: string; size?: number }) {
  return <div className="avatar" style={{ background: gradient, width: size, height: size, fontSize: size / 3 }}>{initials}</div>;
}

// ---- StatusBadge ----
export function StatusBadge({ status }: { status: 'IN_PROGRESS' | 'COMPLETE' | 'PENDING' | 'ACCEPTED' | 'DECLINED' | 'SPONSOR_READY' }) {
  const map: Record<string, { label: string; color: 'amber' | 'green' | 'purple' | 'red' | 'teal' | 'pink' }> = {
    IN_PROGRESS: { label: '🟡 In Progress', color: 'amber' },
    COMPLETE: { label: '✅ Complete', color: 'green' },
    PENDING: { label: '⏳ Pending', color: 'amber' },
    ACCEPTED: { label: '✅ Connected', color: 'green' },
    DECLINED: { label: 'Declined', color: 'red' },
    SPONSOR_READY: { label: '🎓 Sponsor Ready', color: 'teal' },
  };
  const config = map[status];
  return <Badge color={config.color}>{config.label}</Badge>;
}

// ---- Toggle ----
export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <div className="flex items-center justify-between gap-2" style={{ padding: '10px 0' }}>
      <span className="small bold">{label}</span>
      <button type="button" className={`toggle ${checked ? 'on' : ''}`} onClick={() => onChange(!checked)} aria-label={label}>
        <span className="knob" />
      </button>
    </div>
  );
}

// ---- SupportNeeds ----
const supportIcons: Record<string, string> = {
  Funding: '💰',
  Equipment: '🧰',
  Mentorship: '🤝',
};

export function SupportNeeds({ needs }: { needs: string[] }) {
  return (
    <div className="flex gap-1" style={{ flexWrap: 'wrap' }}>
      {needs.map(n => (
        <Badge key={n} color={n === 'Funding' ? 'green' : n === 'Equipment' ? 'blue' : 'pink'}>
          {supportIcons[n] || '✨'} {n}
        </Badge>
      ))}
    </div>
  );
}

// ---- MatchCard ----
export function MatchCard({ score, entrepreneur, onView, onConnect, actionLabel }: {
  score?: number;
  entrepreneur: { name: string; age: number; location: string; businessName: string; avatar: string; gradient: string; industry: string };
  onView: () => void;
  onConnect?: () => void;
  actionLabel: string;
}) {
  return (
    <Card hover className="w-full">
      <div className="flex items-center gap-3 mb-2">
        <Avatar initials={entrepreneur.avatar} gradient={entrepreneur.gradient} />
        <div className="flex-col" style={{ flex: 1 }}>
          <div className="bold">{entrepreneur.name}, {entrepreneur.age}</div>
          <div className="small muted">{entrepreneur.location}</div>
        </div>
        {score !== undefined && <Badge color="green">{score}% Match</Badge>}
      </div>
      <div className="bold" style={{ fontSize: 17 }}>{entrepreneur.businessName}</div>
      <div className="small muted mb-2">{entrepreneur.industry}</div>
      <div className="flex gap-1 mt-2">
        <Button variant="outline" size="sm" onClick={onView}>View Profile</Button>
        {onConnect && <Button variant="primary" size="sm" onClick={onConnect}>{actionLabel}</Button>}
      </div>
    </Card>
  );
}

// ---- CourseCard ----
export function CourseCard({ course, progress, onClick }: {
  course: { id: string; title: string; description: string; duration: string; category: string; lessons: { id: string }[] };
  progress: number;
  onClick: () => void;
}) {
  return (
    <Card hover className="w-full" onClick={onClick} style={{ cursor: 'pointer' }}>
      <div className="flex justify-between items-center mb-1">
        <Badge color={progress === 100 ? 'green' : 'purple'}>{course.category}</Badge>
        <span className="small muted">⏱ {course.duration}</span>
      </div>
      <div className="card-title mt-1">{course.title}</div>
      <div className="card-sub mt-1 mb-2">{course.description}</div>
      <div className="small muted mb-1">{course.lessons.length} lessons</div>
      <ProgressBar value={progress} />
    </Card>
  );
}

// ---- NotificationCard ----
export function NotificationCard({ notification, onRead, onClick }: { notification: { id: string; icon: string; title: string; body: string; date: string; read: boolean }; onRead: () => void; onClick?: () => void }) {
  return (
    <div
      className="list-item"
      onClick={() => { onRead(); onClick?.(); }}
      style={{ cursor: onClick ? 'pointer' : 'default', opacity: notification.read ? 0.65 : 1, background: notification.read ? 'transparent' : 'rgba(124,58,237,0.04)', borderRadius: 12, padding: '12px 14px', transition: 'all 0.15s' }}
    >
      <div className="emoji-lg" style={{ fontSize: 28 }}>{notification.icon}</div>
      <div style={{ flex: 1 }}>
        <div className="bold small">{notification.title}</div>
        <div className="small muted">{notification.body}</div>
        <div className="small" style={{ color: '#aaa4bd', fontSize: 11 }}>{notification.date}</div>
      </div>
      {onClick && <span className="badge badge-purple">View →</span>}
      {!notification.read && <div style={{ width: 8, height: 8, background: 'var(--accent)', borderRadius: 99 }} />}
    </div>
  );
}

// ---- ConnectionCard ----
export function ConnectionCard({ connection }: { connection: any }) {
  return (
    <div className="list-item">
      <Avatar initials={connection.avatar} gradient={connection.gradient} />
      <div style={{ flex: 1 }}>
        <div className="bold small">{connection.name}</div>
        <div className="small muted">{connection.business}</div>
      </div>
      {connection.status === 'accepted' ? <StatusBadge status="ACCEPTED" /> : <StatusBadge status="PENDING" />}
    </div>
  );
}

// ---- MessageBubble ----
export function MessageBubble({ message, mine }: { message: { sender: string; text: string; timestamp: string }; mine: boolean }) {
  return (
    <div>
      <div className={`chat-bubble ${mine ? 'out' : 'in'}`}>
        {message.text}
        <span className="chat-time">{message.timestamp}</span>
      </div>
    </div>
  );
}

// ---- Modal ----
export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  if (!open) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-2">
          <h3 className="bold" style={{ fontSize: 18 }}>{title}</h3>
          <button className="icon-btn" onClick={onClose} style={{ width: 34, height: 34 }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ---- JourneyTracker ----
export function JourneyTracker({ current }: { current: string }) {
  const steps = [
    { label: 'Profile', icon: '✓' },
    { label: 'Registration', icon: '✓' },
    { label: 'Learning', icon: '✓' },
    { label: 'Business Plan', icon: '→' },
    { label: 'AI Coach', icon: '→' },
    { label: 'Sponsor Ready', icon: '○' },
    { label: 'Sponsor Matching', icon: '○' },
  ];
  const currentIndex = steps.findIndex(s => s.label.toLowerCase().includes(current.toLowerCase()));
  return (
    <div className="flex gap-1" style={{ alignItems: 'center', flexWrap: 'wrap' }}>
      {steps.map((step, i) => (
        <React.Fragment key={step.label}>
          {i > 0 && <span className="muted small">→</span>}
          <span
            className="small bold"
            style={{
              padding: '6px 12px',
              borderRadius: 99,
              background: i <= currentIndex ? 'linear-gradient(135deg, rgba(124,58,237,0.1), rgba(219,39,119,0.08))' : '#eeeaf8',
              color: i <= currentIndex ? 'var(--primary-dark)' : '#aaa4bd',
            }}
          >
            {step.icon} {step.label}
          </span>
        </React.Fragment>
      ))}
    </div>
  );
}
