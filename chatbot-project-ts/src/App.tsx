import { useState, useEffect } from 'react';
import { Chatbot } from 'supersimpledev';
import { ChatMessages } from './components/ChatMessages';
import { ChatInput } from './components/ChatInput';
import './App.css'
import RobotImage from '../src/assets/robot.png'

function App() {
  const [chatMessages, setChatMessages] =
    useState(
      JSON.parse(localStorage.getItem('messages')!) || [
        {
          message: 'hello chatbot',
          sender: 'user',
          id: 'id1',
          time: 1736127288920
        }, {
          message: 'Hello! How can I help you?',
          sender: 'robot',
          id: 'id2',
          time: 1736127291230
        }, {
          message: 'can you get me todays date?',
          sender: 'user',
          id: 'id3',
          time: 1736127385356
        }, {
          message: 'Today is September 27',
          sender: 'robot',
          id: 'id4',
          time: 1736127385500
        }
      ]
    );

  // const [chatMessages, setChatMessages] = array;
  // const chatMessages = array[0];
  // const setChatMessages = array[1];

  useEffect(() => {
    Chatbot.addResponses({
      'bye': 'Bye. Have a great day!',
      'kaisi hai': 'Main Ekdum bindass re baba',
      'give me a unique id': function () {
        return `Sure! Here is your Unique ID: ${crypto.randomUUID()}`;
      }
    });
  }, []);

  useEffect(() => {
    localStorage.setItem('messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  const title = `${chatMessages.length} Messages`;

  return (
    <>
      <title>{title}</title>
      <link rel="icon" type="image/svg+xml" href={RobotImage} />

      <div className="app-container">
        {chatMessages.length === 0 && (
          <p className="welcome-message">
            Welcome to the Chatbot Project! Send a message using the textbox below.
          </p>
        )}
        <ChatMessages
          chatMessages={chatMessages}
        />
        <ChatInput
          chatMessages={chatMessages}
          setChatMessages={setChatMessages}
        ></ChatInput>
      </div>
    </>
  );
}

export default App
