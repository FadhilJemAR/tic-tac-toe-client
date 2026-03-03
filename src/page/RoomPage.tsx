import { useState,useEffect} from "react";
import { socket } from "../service/socketIo";
import { useNavigate, useParams } from "react-router";
import { ToastContainer,toast } from "react-toastify";
function RoomPage(){
   const [board,setBoard] = useState<string[]>(["","","","","","","","",""]);
   const [isTurn,setIsTurn] = useState<boolean>(false);
   const [symbol,setSymbol] = useState<string>('');
   const [roomId,setRoomId] = useState<string>('');
   const [backButton,setBackButton] = useState<boolean>(false);
   const [stop,setStop] = useState<boolean>(false);
   const [stopMessage,setStopMessage] = useState<string>('');
   let params = useParams();
   let navigate = useNavigate();

  useEffect(()=>{
   
     socket.on('board',(board)=>{
       setBoard(board)
     });

     socket.on('try-reconnect',(data)=>{
      console.log(data)
      const {stop,message} = data;

      setStop(stop);
      setStopMessage(message);
     })

     socket.on('turn',(turn)=>{
      setIsTurn(turn);
     });

     socket.on('result',(result)=>{
       const {win,message} = result;
       if(win){
        toast.success(message);
       }else{
        toast.error(message);
       }
       setBackButton(true)
     })

    //ambil data awall (dijalankan setiap kali terkoneksi)
    socket.emit('getInitState',params.roomId);
    socket.on('getInitState',(data)=>{
      //set data simbol dan giliran serta board
    
     setBoard(data.board);
     setSymbol(data.symbol);
     setIsTurn(data.isTurn);
    });

     setRoomId(params.roomId || 'room-id');
  
     return ()=>{
      socket.off('result');
    }
  },[]);
 
   const handleClick = (clickedIndex:number)=>{
      if(isTurn){
        if(board[clickedIndex] === 'O' || board[clickedIndex] === "X"){
          //jika user mengklik kotak yang sudah berisi maka tidak akan terjadi apa apaa atau tidka lanjut ke giliran player selanjutnya
        }else{
          const newBoardValue = board.map((value:string,index:number)=>{
            if(clickedIndex == index){
              if(value == ''){
                return symbol
              }else{
                return value;
              }
            }else{
              return value
            }
          })
          socket.emit('board',{board:newBoardValue,roomId,symbol});
          socket.emit('turn',{roomId,symbol});
        }
      }
      }
  
    const handleBackToLobby = ()=>{
      socket.emit('exit-room',{symbol,roomId})
      navigate('/');
      
    }


  return (
    <>
    {stop && (
    <div className="overlay">
        <div className="stop-game-modal">
          <p>{stopMessage}</p>
        </div>
    </div>
    )}
    <ToastContainer position="top-center" />
      <div className="board">
        {board.map((value:string,index:number)=>{
          return(
            <button key={index} className={`box ${value == 'X'?'x-box':'o-box'}`} onClick={()=>{handleClick(index)}}>{value}</button>
          )
        })}
     </div>
     <button  className={`back-to-lobby-btn ${backButton?'':'hidden'}`} onClick={()=>{handleBackToLobby()}}>Kembali ke lobi</button>
    </>
  )
}

export default RoomPage