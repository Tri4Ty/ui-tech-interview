import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8080 });

const messages = [
  {
    id: 1,
    user: 'Alice',
    action: 'logged in',
    timestamp: new Date(),
  },
  {
    id: 2,
    user: 'Bob',
    action: 'updated profile',
    timestamp: new Date(),
  },
  {
    id: 3,
    user: 'Charlie',
    action: 'posted a message',
    timestamp: new Date(),
  },
];

let messageIndex = 0;

wss.on('connection', (ws) => {
  const interval = setInterval(() => {
    if (messageIndex < messages.length) {
      ws.send(JSON.stringify(messages[messageIndex]));
      messageIndex++;
    } else {
      messageIndex = 0;
    }
  }, 3000);

  ws.on('close', () => {
    clearInterval(interval);
  });

  ws.on('error', (error) => {
    clearInterval(interval);
  });
});
