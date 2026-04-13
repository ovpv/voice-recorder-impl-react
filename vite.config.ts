import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import type { Plugin } from 'vite'
import fs from 'node:fs'
import path from 'node:path'
import type { IncomingMessage, ServerResponse } from 'node:http'

type ExtractedFile = { data: Buffer; mimeType: string }

function extractMultipartFile(body: Buffer, contentType: string): ExtractedFile | null {
  const boundaryMatch = contentType.match(/boundary=(.+)/)
  if (!boundaryMatch) return null
  const boundary = Buffer.from('--' + boundaryMatch[1].trim())
  const start = body.indexOf(boundary)
  if (start === -1) return null
  // Find the blank line separating part headers from file data
  const headerEnd = body.indexOf(Buffer.from('\r\n\r\n'), start)
  if (headerEnd === -1) return null
  // Extract part headers to read the actual Content-Type
  const partHeaders = body.subarray(start + boundary.length, headerEnd).toString()
  const partTypeMatch = partHeaders.match(/content-type:\s*([^\r\n]+)/i)
  const mimeType = partTypeMatch ? partTypeMatch[1].trim() : 'audio/webm'
  const dataStart = headerEnd + 4
  // Use lastIndexOf so binary audio data containing boundary bytes doesn't truncate early
  const endBoundary = Buffer.from('\r\n--' + boundaryMatch[1].trim())
  const dataEnd = body.lastIndexOf(endBoundary)
  if (dataEnd === -1 || dataEnd < dataStart) return null
  return { data: body.subarray(dataStart, dataEnd), mimeType }
}

function mockApiPlugin(): Plugin {
  return {
    name: 'mock-api',
    configureServer(server) {
      server.middlewares.use('/api/chat', (req: IncomingMessage, res: ServerResponse, next: () => void) => {
        if (req.method !== 'POST') return next()
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ response: 'This is a static response from the mock API.' }))
      })

      server.middlewares.use('/api/transcribe', (req: IncomingMessage, res: ServerResponse, next: () => void) => {
        if (req.method !== 'POST') return next()
        const chunks: Buffer[] = []
        req.on('data', (chunk: Buffer) => chunks.push(chunk))
        req.on('end', () => {
          const body = Buffer.concat(chunks)
          console.log('[transcribe] body size:', body.length)
          const contentType = req.headers['content-type'] ?? ''
          const file = extractMultipartFile(body, contentType)
          console.log('[transcribe] extracted size:', file?.data.length ?? 0, 'mime:', file?.mimeType)
          if (file && file.data.length > 0) {
            const outputDir = path.resolve('outputs')
            fs.mkdirSync(outputDir, { recursive: true })
            const ext = file.mimeType.split('/')[1]?.split(';')[0] ?? 'webm'
            const filename = `recording-${Date.now()}.${ext}`
            fs.writeFileSync(path.join(outputDir, filename), file.data)
            console.log('[transcribe] saved:', filename)
          }
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ transcription: 'This is a mock transcription of the recorded audio.' }))
        })
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    mockApiPlugin(),
  ],
})
