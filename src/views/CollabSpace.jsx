import React, { useState } from 'react';
import PresenceTracker from '../components/PresenceTracker';
import SharedContextLog from '../components/SharedContextLog';
import CodexaAvatar from '../components/CodexaAvatar';
import LiveChatSimulation from '../components/LiveChatSimulation';

const CollabSpace = () => {
  const [users] = useState([
    { id: 'obispo', name: 'Obispo', avatarUrl: '/avatars/obispo.png' },
    { id: 'lina', name: 'Lina', avatarUrl: '/avatars/lina.png' },
    { id: 'javi', name: 'Javi', avatarUrl: '/avatars/javi.png' }
  ]);

  const [contextLogs] = useState([
    { message: 'Obispo ha entrado al espacio.' },
    { message: 'Lina está revisando el flujo de onboarding.' },
    { message: 'Javi ha compartido un snippet de CSS.' }
  ]);

  const [chatMessages] = useState([
    '¿Podemos mejorar el contraste en el botón de inicio?',
    'Aquí va una animación para el avatar de Javi.',
    'Obispo está editando el manifiesto en vivo.'
  ]);

  return (
    <div className="collab-space">
      <h2>🤝 Espacio de colaboración · /collab</h2>
      <p>Este es el núcleo vivo de Codexa. Aquí, cada presencia importa.</p>

      {/* Presencia en tiempo real */}
      {users.map((user) => (
        <PresenceTracker key={user.id} userId={user.id} />
      ))}

      {/* Avatares con identidad emocional */}
      <div className="avatar-row">
        {users.map((user) => (
          <CodexaAvatar key={user.id} user={user} />
        ))}
      </div>

      {/* Historial narrativo compartido */}
      <SharedContextLog logs={contextLogs} />

      {/* Simulación de conversación colaborativa */}
      <LiveChatSimulation messages={chatMessages} />
    </div>
  );
};

export default CollabSpace;
