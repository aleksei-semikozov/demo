import { useState, useCallback } from 'react'
import 'devextreme/dist/css/dx.light.css'
import { DataGrid, Column } from 'devextreme-react/data-grid'
import { Chat, type ChatMessage, type ChatUser } from './components/chat'
import type { MessageEnteredEvent, Message } from 'devextreme/ui/chat_types'

interface User {
  id: number
  name: string
  email: string
  phone: string
  company: string
}

const mockUsers: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', phone: '123-456-7890', company: 'Tech Corp' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '234-567-8901', company: 'Digital Inc' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', phone: '345-678-9012', company: 'Web Solutions' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', phone: '456-789-0123', company: 'Data Systems' },
  { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', phone: '567-890-1234', company: 'Cloud Tech' },
]

const chatUsers: ChatUser[] = [
  { id: 'bot', name: 'Support Bot' },
  { id: 'customer', name: 'Customer' }
]

const initialMessages: Message[] = [
  { text: 'Hello! How can I help you today?', timestamp: new Date(Date.now() - 5000), author: chatUsers[0] },
  { text: 'Hi! I have a question about your services.', timestamp: new Date(Date.now() - 4000), author: chatUsers[1] },
  { text: "I'll be happy to assist you. What would you like to know?", timestamp: new Date(Date.now() - 3000), author: chatUsers[0] },
]

function App() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)

  const handleMessageSent = useCallback((event: MessageEnteredEvent) => {
    if(!event.message) {
      return null;
    }

    const message: Message = event.message

    setMessages(prev => [...prev, message])

    const timer = setTimeout(() => {
      const botResponse: Message = {
        text: "Thank you for your message. I'll get back to you shortly.",
        timestamp: new Date(),
        author: chatUsers[0] 
      }
      setMessages(prev => [...prev, botResponse])
    }, 2000)
    return () => {
      clearTimeout(timer);
    }
  }, [])

  const handleTypingStart = useCallback(() => {
    console.log('Customer started typing')
  }, [])

  const handleTypingEnd = useCallback(() => {
    console.log('Customer stopped typing')
  }, [])

  return (
    <div style={{ padding: '20px' }}>
      <h2>User Data</h2>
      <DataGrid
        dataSource={mockUsers}
        showBorders={true}
        columnAutoWidth={true}
      >
        <Column dataField="name" caption="Name" />
        <Column dataField="email" caption="Email" />
        <Column dataField="phone" caption="Phone" />
        <Column dataField="company" caption="Company" />
      </DataGrid>

      <h2 style={{ marginTop: '20px' }}>Support Chat</h2>
      <div style={{ height: '400px' }}>
        <Chat
          items={messages}
          user={chatUsers[1]}
          onMessageEntered={handleMessageSent}
          onTypingStart={handleTypingStart}
          onTypingEnd={handleTypingEnd}
        />
      </div>
    </div>
  )
}

export default App
