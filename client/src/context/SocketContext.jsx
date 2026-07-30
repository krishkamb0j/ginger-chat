import { createContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from '../hooks/useAuth.js';
import { connectSocket, disconnectSocket } from '../services/socketService.js';

export const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const { token, isAuthenticated } = useAuth();
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    if (!isAuthenticated || !token) {
      disconnectSocket();
      setSocket(null);
      return undefined;
    }

    const nextSocket = connectSocket(token);
    setSocket(nextSocket);

    return () => {
      disconnectSocket();
      setSocket(null);
    };
  }, [isAuthenticated, token]);

  const value = useMemo(() => ({ socket, isConnected: Boolean(socket?.connected) }), [socket]);
  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>;
};
