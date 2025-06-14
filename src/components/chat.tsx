import { type FC, useCallback, useState } from 'react'
import { Chat as DxChat } from 'devextreme-react/chat'
import type { ChatTypes } from 'devextreme-react/chat'
import type { MessageEnteredEvent, Message } from 'devextreme/ui/chat_types'
import type OpenAI from 'openai';
import { tools } from '../services/tools';
import { AzureOpenAIConfig } from '../services/openai';

export type ChatMessage = ChatTypes.Message;

export interface ChatUser {
  id: string
  name: string
}

export interface ChatProperties extends ChatTypes.Properties {
  openai: OpenAI,
}

export const chatUsers: ChatUser[] = [
  { id: 'bot', name: 'Support Bot' },
  { id: 'customer', name: 'Customer' }
]

const initialMessages: Message[] = [
  { text: 'Hello! How can I help you today?', timestamp: new Date(Date.now() - 5000), author: chatUsers[0] },
  { text: 'Hi! I have a question about your services.', timestamp: new Date(Date.now() - 4000), author: chatUsers[1] },
  { text: "I'll be happy to assist you. What would you like to know?", timestamp: new Date(Date.now() - 3000), author: chatUsers[0] },
]

export const Chat: FC<ChatProperties> = ({ openai, ...props}) =>  {
  const [messages, setMessages] = useState<Message[]>(initialMessages)

  const handleMessageSent = useCallback((event: MessageEnteredEvent) => {
    if(!event.message || !event.message.text) {
      return null;
    }

    const message:Message = event.message;
    const text: string = event.message.text

    setMessages(prev => [...prev, message])

    async function fetchAI() {
      const chat = await openai.chat.completions.create({
        messages: [{ role: 'user', content: text }],
        model: AzureOpenAIConfig.deployment,
        functions: [...tools]
      });

      console.log(chat)
      console.log(chat.choices[0].message.function_call);
    }

    fetchAI()
  }, [])


    return <DxChat items={messages} onMessageEntered={handleMessageSent} {...props} />
}