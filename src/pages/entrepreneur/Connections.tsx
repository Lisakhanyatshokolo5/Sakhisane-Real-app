import { useApp } from '../../context/AppContext';
import { Button, Card, Badge } from '../../components';
import { sponsor } from '../../data/users';
import { Connection } from '../../types';

export function EntrepreneurConnections() {
  const { entrepreneur, connections, respondToConnection, conversations } = useApp();

  // Pending requests where entrepreneur is the recipient (initiator sponsor) or sent by entrepreneur
  const pendingReceived = connections.filter(c => c.entrepreneurId === entrepreneur.id && c.sponsorId === sponsor.id && c.status === 'pending' && c.initiator === 'sponsor');
  const pendingSent = connections.filter(c => c.entrepreneurId === entrepreneur.id && c.initiator === 'entrepreneur' && c.status === 'pending');
  const active = connections.filter(c => c.entrepreneurId === entrepreneur.id && c.status === 'accepted');

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>Connections 🤝</h1>
          <div className="subtitle">Manage your sponsor connections</div>
        </div>
      </div>

      {pendingReceived.length > 0 && (
        <div className="mb-3">
          <h3 className="bold mb-2" style={{ fontSize: 18 }}>Connection Requests</h3>
          <Card>
            {pendingReceived.map(conn => (
              <div key={conn.id} className="list-item">
                <div
                  style={{
                    width: 52, height: 52, borderRadius: 16,
                    background: sponsor.gradient,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontWeight: 800,
                  }}
                >
                  {sponsor.avatar}
                </div>
                <div style={{ flex: 1 }}>
                  <div className="bold small">{sponsor.name}</div>
                  <div className="small muted">wants to connect with you</div>
                </div>
                <div className="flex gap-1">
                  <Button variant="success" size="sm" onClick={() => respondToConnection(conn.id, true)}>Accept</Button>
                  <Button variant="secondary" size="sm" onClick={() => respondToConnection(conn.id, false)}>Decline</Button>
                </div>
              </div>
            ))}
          </Card>
        </div>
      )}

      {pendingSent.length > 0 && (
        <div className="mb-3">
          <h3 className="bold mb-2" style={{ fontSize: 18 }}>Sent Requests</h3>
          <Card>
            {pendingSent.map(conn => (
              <div key={conn.id} className="list-item">
                <div
                  style={{
                    width: 52, height: 52, borderRadius: 16,
                    background: sponsor.gradient,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontWeight: 800,
                  }}
                >
                  {sponsor.avatar}
                </div>
                <div style={{ flex: 1 }}>
                  <div className="bold small">{sponsor.name}</div>
                  <div className="small muted">Waiting for response</div>
                </div>
                <Badge color="amber">⏳ Pending</Badge>
              </div>
            ))}
          </Card>
        </div>
      )}

      <div>
        <h3 className="bold mb-2" style={{ fontSize: 18 }}>Active Connections</h3>
        {active.length === 0 ? (
          <Card>
            <div className="text-center py-3">
              <div className="emoji-lg mb-2">🤝</div>
              <div className="bold">No active connections yet</div>
              <div className="small muted mt-1">Accept a connection request or find matches to start connecting.</div>
              <Button to="/entrepreneur/matches" variant="primary" size="sm" className="mt-2">See Matches</Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-2">
            {active.map(conn => {
              const conv = conversations.find(c => c.connectionId === conn.id);
              return (
                <Card key={conn.id} hover>
                  <div className="flex items-center gap-3">
                    <div
                      style={{
                        width: 52, height: 52, borderRadius: 16,
                        background: sponsor.gradient,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'white', fontWeight: 800,
                      }}
                    >
                      {sponsor.avatar}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div className="bold small">{sponsor.name}</div>
                      <div className="small muted">Connected • {conv?.messages.length || 0} messages</div>
                    </div>
                  </div>
                  <div className="flex gap-1 mt-2">
                    <Button to="/entrepreneur/messages" variant="primary" size="sm">💬 Chat</Button>
                    <Button to="/entrepreneur/matches" variant="secondary" size="sm">View Sponsor</Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}