import { useState} from 'react'
import {Chatbot} from 'supersimpledev'
import dayjs from 'dayjs';
import SpinnerImage from '../assets/loading-spinner.gif'
import './ChatInput.css';

type ChatMessages = {
  message: React.ReactNode;
  sender: string;
  id: string;
}[];

type ChatInputProps = {
  chatMessages: ChatMessages;
  setChatMessages: (chatMessages: ChatMessages) => void;
};

export function ChatInput({chatMessages, setChatMessages}: ChatInputProps) {
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);


    function saveInputText(event: React.ChangeEvent<HTMLInputElement>) {
      setInputText(event.target.value);
    }

      async function sendMessage() {
        if (isLoading || inputText === '') {
          return;
        }
        setIsLoading(true);

        setInputText('');

        const newChatMessages = [
          ...chatMessages,
          {
            message: inputText,
            sender: 'user',
            id: crypto.randomUUID(),
            time: dayjs().valueOf()
          }
        ];

        //  setChatMessages(newChatMessages);
      setChatMessages([
        ...newChatMessages,
        {
            message: <img src={SpinnerImage} className="spinner-image"/>,
            sender: 'robot',
            id: crypto.randomUUID()
        }
      ]);

        const response = await Chatbot.getResponseAsync(inputText);
        setChatMessages([
          ...newChatMessages,
          {
            message: response,
            sender: 'robot',
            id: crypto.randomUUID(),
            time: dayjs().valueOf()
          }
        ]);

        setIsLoading(false);
    }

    function clearMessages() {
      setChatMessages([]);
    }

    function enterKey(event: React.KeyboardEvent<HTMLInputElement>) {
      if (event.key === 'Enter') {
        sendMessage();
      } else if (event.key === 'Escape') {
        setInputText('');
      }
    }

    return (
      <div className="chat-input-container">
          <input 
            placeholder="Send a message to chatbot" 
            size={30} 
            onChange={saveInputText}
            onKeyDown={enterKey}
            value={inputText}
            className="chat-input"
          />
          <button 
          onClick={sendMessage}
          className="send-button">
            Send
          </button>
          <button 
          onClick={clearMessages}
          className="clear-button">
            Clear
          </button>
      </div>
    );
  }