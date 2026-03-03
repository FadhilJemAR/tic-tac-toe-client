import { socket } from "../service/socketIo";
import { useEffect,useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router";

function LobbyPage() {  
  const [roomId,setRoomId] = useState<string>('');
 
  let navigate = useNavigate()

  const joinRoom = ()=>{
    socket.emit('join-room',roomId);
  }

  useEffect(()=>{
   
      socket.on('joined-room',(data)=>{
        if(data.success){
           navigate(`/room/${data.roomId}`)
        }
      })
      return ()=>{
        socket.off('joined-room')
      }
  },[]);


  return (
    <>
        <div className="overlay">
            <div className="room-input-modal">
              <h2>Masukkan id room</h2>
              <input onChange={(e:ChangeEvent<HTMLInputElement>)=>{setRoomId(e.target.value)}}></input>
              <button onClick={joinRoom}>Masuk</button>
            </div>
        </div>
    </>
  )
}

export default LobbyPage
