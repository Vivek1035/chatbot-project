import { useEffect, useRef } from 'react';
import { ChatMessage } from './ChatMessage';
import './ChatMessages.css';

type ChatMessagesProps = {
  chatMessages: {
    id: string,
    message: string,
    sender: string,
    time: number,
  }[];
};

export function ChatMessages({chatMessages}: ChatMessagesProps) {
  const chatMessagesRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
    const containerElem = chatMessagesRef.current;
    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [chatMessages]);

  return (
      <div className="chat-messages-container" ref={chatMessagesRef}>
        {chatMessages.map((chatMessage) => {
          return (
            <ChatMessage
              message={chatMessage.message}
              sender={chatMessage.sender}
              time={chatMessage.time}
              key={chatMessage.id}
            />
          ); 
        })}
      </div>
  )};