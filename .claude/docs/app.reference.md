# App Reference

## Overview

- A conversational chat SPA built with React 19 and TypeScript
- Single page, single main panel layout
- User submits a text query → POST to server API → string response rendered in chat

## File conventions

- All components live under `src/components/`
- Each component gets its own folder: `components/<ComponentName>/index.tsx` + `<ComponentName>.module.css`
- All types enforced by TypeScript strict mode

## Layout

`AppLayout` wraps the page and provides header/footer slots. Children are rendered in between.

```tsx
<AppLayout>
  <MainPanel />
</AppLayout>
```

Components:

- `AppLayout` — page shell; renders `AppHeader`, `AppFooter`, and `children`
- `AppHeader` — top bar
- `AppFooter` — bottom bar

## Main panel

`MainPanel` is the sole page content. It owns the chat state and is split into two vertical regions:

1. **`MessageList`** — scrollable list of chat turns; grows to fill available space
2. **`ChatPrompt`** — pinned to the bottom; textarea + submit button

## Message types

Each chat turn is one of two variants:

- `QueryMessage` — displays the user's submitted text
- `ResponseMessage` — displays the server's string reply

Both receive the message text as a prop.

## Data flow

1. User types in `ChatPrompt` textarea and submits
2. A `QueryMessage` is appended to the list immediately
3. A POST request is sent to the server API with the query text
4. On success, the response string is appended as a `ResponseMessage`
5. While awaiting the response, a loading indicator is shown in place of the response bubble

## State management

App state is managed with **Jotai** atoms.

- Message list atom: `atom<Message[]>([])` — holds all chat turns in order
- Loading atom: `atom<boolean>(false)` — true while a request is in flight
- Atoms are defined in `src/store/` and imported directly into components

Jotai docs: https://jotai.org/docs

## API

- Single endpoint: `POST /api/chat`
- Request body: `{ query: string }`
- Response body: `{ response: string }`
- API client lives in `src/api/chat.ts`
