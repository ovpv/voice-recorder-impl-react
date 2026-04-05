import { atom } from 'jotai'

export type Message = {
  id: string
  type: 'query' | 'response'
  text: string
}

export const messagesAtom = atom<Message[]>([])
export const loadingAtom = atom<boolean>(false)
