import { io } from "socket.io-client";

const userId  = localStorage.getItem('userId') || (Math.round(Math.random()) * 100000 ).toString()

localStorage.setItem('userId',userId);

export const socket  =  io(`${import.meta.env.VITE_BASE_URL}`,{
    auth: {userId,roomId:''},
    autoConnect:false
})

