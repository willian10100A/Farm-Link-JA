"use client"
import {SetStateAction, useState} from 'react';

export default function MessagesPage(){
    const [message,setMessage] = useState('');
    
    const handleMessageChange = (event: { target: { value: SetStateAction<string>; }; }) => {
        setMessage(event.target.value)
    }

        const handlesendMessage = () => {
            console.log('Sending message:', message);
        setMessage('');
    }
    
    return(
<>
        
        <div  style = {{paddingBottom: '70px' }}>
            
            <h1>
                Messages
            </h1>
            <div className="<fixed-bottom-bar"> 
            <input
            type="text"
            value={message}
            onChange={handleMessageChange}
            placeholder="Type your message here ..."
            style = {{flexGrow: 1}}
            />
<button onClick={handlesendMessage}> Send</button>
            </div>
        </div> 
        </>
       );



        }