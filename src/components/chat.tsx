import { type FC, useCallback, useState } from 'react'
import { Chat as DxChat } from 'devextreme-react/chat'
import type { ChatTypes } from 'devextreme-react/chat'

export type ChatMessage = ChatTypes.Message;

export interface ChatUser {
  id: string
  name: string
}

export interface ChatProps {
  messages: ChatMessage[]
  currentUser: ChatUser
  onMessageSent?: (message: ChatMessage) => void
  onTypingStart?: () => void
  onTypingEnd?: () => void
  height?: number | string
  width?: number | string
}

export const Chat: FC<ChatProps> = ({
  messages,
  currentUser,
  onMessageSent,
  onTypingStart,
  onTypingEnd,
  height = 400,
  width = '100%'
}) => {
  const [typingUsers, setTypingUsers] = useState<ChatUser[]>([])

  const handleMessageEntered = useCallback((e: ChatTypes.MessageEnteredEvent) => {
    if(!e.message) {
      return
    }

    const newMessage: ChatMessage = {
      text: e.message.text,
      timestamp: new Date(),
      author: currentUser
    }

    onMessageSent?.(newMessage)
  }, [currentUser, onMessageSent])

  const handleTypingStart = useCallback(() => {
    setTypingUsers([currentUser])
    onTypingStart?.()
  }, [currentUser, onTypingStart])

  const handleTypingEnd = useCallback(() => {
    setTypingUsers([])
    onTypingEnd?.()
  }, [onTypingEnd])

  return (
    <DxChat
      items={messages}
      user={currentUser}
      typingUsers={typingUsers}
      onMessageEntered={handleMessageEntered}
      onTypingStart={handleTypingStart}
      onTypingEnd={handleTypingEnd}
      height={height}
      width={width}
    />
  )
}