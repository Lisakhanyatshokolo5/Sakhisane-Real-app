import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Card, Button, NotificationCard } from '../../components';

export function EntrepreneurNotifications() {
  const { notifications, markNotificationsRead } = useApp();
  const navigate = useNavigate();
  const myNotifs = notifications.filter(n => n.targetRole === 'entrepreneur');
  const unread = myNotifs.filter(n => !n.read).length;

  const handleClick = (n: any) => {
    if (n.type === 'CONNECTION_REQUEST' || n.connectionId) {
      navigate('/entrepreneur/connections');
    } else if (n.type === 'NEW_MESSAGE') {
      navigate('/entrepreneur/messages');
    } else if (n.type === 'NEW_MATCH') {
      navigate('/entrepreneur/matches');
    }
  };

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>Notifications 🔔</h1>
          <div className="subtitle">{unread > 0 ? `${unread} unread notifications` : 'You are all caught up'}</div>
        </div>
        {unread > 0 && <Button variant="secondary" size="sm" onClick={markNotificationsRead}>Mark All Read</Button>}
      </div>

      <Card>
        {myNotifs.length === 0 && <div className="small muted text-center">No notifications yet.</div>}
        {myNotifs.map(n => (
          <NotificationCard
            key={n.id}
            notification={n}
            onRead={markNotificationsRead}
            onClick={() => handleClick(n)}
          />
        ))}
      </Card>
    </div>
  );
}