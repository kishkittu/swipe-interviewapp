import React from 'react'
import { Card } from 'antd'

const ChatInterface = ({ messages }) => {
  return (
    <div className="chat-container">
      {messages.map((message, index) => (
        <div key={index} className={`message ${message.type}`}>
          <div style={{ fontWeight: message.type === 'bot' ? 'bold' : 'normal' }}>
            {message.type === 'bot' ? 'AI Assistant' : 'You'}
          </div>
          <div>{message.text}</div>
          {message.timestamp && (
            <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
              {new Date(message.timestamp).toLocaleTimeString()}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default ChatInterface