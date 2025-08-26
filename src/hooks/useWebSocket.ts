import { useEffect, useState, useRef } from 'react';

export const useWebSocket = (url: string) => {
  const [messages, setMessages] = useState<Array<any>>([]);
  const [error, setError] = useState<Event | null>(null);
  const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    ws.current = new WebSocket(url);

    ws.current.onmessage = event => {
      setMessages(prev => [...prev, JSON.parse(event.data)]);
    };

    ws.current.onerror = event => {
      setError(event);
    };

    return () => {
      if (ws.current) {
        ws.current.close();
      }
    };
  }, [url]);

  const sendMessage = (message: any) => {
    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify(message));
    }
  };

  return { messages, error, sendMessage };
};