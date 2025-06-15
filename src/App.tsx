import { useState } from 'react'
import 'devextreme/dist/css/dx.light.css'
import DataGrid from './dataGrid/dataGrid'
import { Chat, chatUsers } from './components/chat'
import openai from './services/openai'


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

function App() {
    const [users, setUsers] = useState<User[]>(mockUsers);

    const handler = (arg) => {
      setUsers(prev => [...prev, {...arg, id: prev.length + 1}]);
    }

  return (
    <div style={{ padding: '20px' }}>
      <h2>User Data</h2>
      <DataGrid dataSource={users}/>
      <h2 style={{ marginTop: '20px' }}>Support Chat</h2>
      <div style={{ height: '400px' }}>
        <Chat
          user={chatUsers[1]}
          openai={openai}
          callFunc={handler}
        />
      </div>
    </div>
  )
}

export default App
