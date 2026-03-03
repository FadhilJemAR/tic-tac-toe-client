import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { socket } from '../service/socketIo';

const SocketContext = createContext<null>(null);

export const SocketProvider = ({ children }:{children:ReactNode}) => {
 

  useEffect(() => {
    // Inisialisasi koneksi hanya SEKALI saat aplikasi dibuka
    socket.connect();

    // Cleanup saat aplikasi ditutup total
    return () => {socket.disconnect()};
  }, []);

  
  return (
    <SocketContext.Provider  value={null}>
      {children}
    </SocketContext.Provider>
  );
};

// Hook custom biar pakainya gampang di halaman manapun
export const useSocket = () => useContext(SocketContext);