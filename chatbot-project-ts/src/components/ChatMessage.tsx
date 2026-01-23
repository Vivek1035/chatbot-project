import RobotImage from '../assets/robot.png'
import UserProfileImage from '../assets/profile-1.jpg'
import dayjs from 'dayjs';
import './ChatMessage.css';

type ChatMessageProps = {
    message: string,
    sender: string,
    time: number;
  };

export function ChatMessage({message, sender, time}: ChatMessageProps) {

  return (
    <div className= {
        sender === 'user'
        ? "chat-sender-user" 
        : "chat-sender-robot"
    }>
      {sender === 'robot' && (
        <img src={RobotImage} alt="user" className="chat-user-profile" />
      )}
      <div className="chat-message-text">
        {message}

        {time && (
          <div className='chat-message-time'>
            {dayjs(time).format('h:mma')}
          </div>
        )}

      </div>
      {sender === 'user' && (
        <img src={UserProfileImage} alt="user" className="chat-user-profile" />
      )}
    </div>
  );
}

    