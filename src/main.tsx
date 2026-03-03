import { createBrowserRouter ,RouterProvider} from 'react-router'
import { SocketProvider } from './context/SocketContext.tsx'
import { createRoot } from 'react-dom/client'
import './index.css'
import LobbyPage from './page/LobbyPage.tsx'
import RoomPage from './page/RoomPage.tsx'

const router =  createBrowserRouter([
    {
        path:'/',
        element:<LobbyPage/>
    },
    {
        path:'/room/:roomId',
        element:<RoomPage/>
    }
])

createRoot(document.getElementById('root')!).render(
  <SocketProvider>
      <RouterProvider router={router}/>
  </SocketProvider>
)
