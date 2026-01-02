// import { WebSocketServer,WebSocket } from "ws";

// const wss=new WebSocketServer({port:8080})

// let connectedUser=0;
// let allSocket:WebSocket[]=[];

// wss.on("connection",(socket)=>{
//     connectedUser++;
//     console.log("Connected User #"+connectedUser);
//     allSocket.push(socket);
//     //GLOBAL VARIABLE FOR CREATING A ALL SOCKET ROOM
    

//     //NOW LETS IMPLEMENT THE MESSAGE PART
//     socket.on("message",(message)=>{
//         // console.log("Message recieved "+message.toString());
//         // socket.send(message.toString()+":message recieved from the server")

//         //STEP 2 : TILL NOW I CAN ONLY SEE MY MESSAGE THAT I SEND, NOW WAHT IF I HAVE TO CREATE A GROUP WHERE WE HAVE 
//         //MULTIPLE USER AND WE WANT TO MAKE A ROOM AND WE CAN CHAT OVER THERE
//         //SOLUTION -- WE CAN CREATE A GOLBAL ALLSOCKET WHERE WE WILL STORE ALL SOCKET
//         for(let i=0;i<allSocket.length;i++){
//             const s=allSocket[i];//store ith socket info
//             if(!s)continue;
//             s.send(message.toString()+": from the server# "+connectedUser);
//         }

//     })
// })



///------------ 2ND VERSION OF CHAT APPLICATION


import { WebSocketServer,WebSocket } from "ws";

const wss=new WebSocketServer({port:8080})

let connectedUser=0;

//but now we that there will be multiple rooms and based on user request we will reidrect 
// him in different room

//type of user
interface User{
    socket:WebSocket,
    room:string
}

let allSocket:User[]=[];

wss.on("connection",(socket)=>{
    
    //NOW LETS IMPLEMENT THE MESSAGE PART
    socket.on("message",(message)=>{
        //IN WS EVERYTHING WE GET IN FORM OF STRING 
        //SO FIRST WE HAVE TO COONVERT IT INTO JSON
        //@ts-ignore
        const parsedMessage=JSON.parse(message);
        if(parsedMessage.type=="join"){
            allSocket.push({
                socket,
                room:parsedMessage.payload.roomId
            })
        }else if(parsedMessage.type=="chat"){
            //first we have to find currUser room
            const currUserRoom=allSocket.find((x)=>x.socket==socket)?.room;

            //send the message
            for(let i=0;i<allSocket.length;i++){
                if(currUserRoom==allSocket[i]?.room){
                    allSocket[i]?.socket.send(parsedMessage.payload.message);
                }
            }
        }
    })
})
