import { type FC, useCallback, useState } from 'react'
import { Chat as DxChat } from 'devextreme-react/chat'
import type { ChatTypes } from 'devextreme-react/chat'

export type ChatMessage = ChatTypes.Message;

export interface ChatUser {
  id: string
  name: string
}

export const Chat: FC<ChatTypes.Properties> = ({ ...props}) =>  <DxChat {...props} />