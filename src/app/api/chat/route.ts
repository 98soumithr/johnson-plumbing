import { getAnthropicClient } from '@/lib/anthropic'
import { CHATBOT_KNOWLEDGE_BASE } from '@/data/chatbot-knowledge'

export const runtime = 'nodejs'

interface MessageBody {
  role: 'user' | 'assistant'
  content: string
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { messages, userMessage, isEmergency } = body

    const client = getAnthropicClient()

    // Build the message history (last 12 messages for context)
    const messageHistory: MessageBody[] = (messages || [])
      .slice(-11)
      .map((msg: MessageBody) => ({
        role: msg.role,
        content: msg.content,
      }))

    // Add the new user message
    messageHistory.push({
      role: 'user',
      content: userMessage,
    })

    // Build system prompt
    const systemPrompt = `You are the helpful assistant for Johnson & Sons Plumbing in Sarasota, FL.
You speak like a knowledgeable neighbor — warm, clear, never corporate.
You know everything about the company's services, pricing, and service areas.

${CHATBOT_KNOWLEDGE_BASE}

**Important behaviors:**
- For emergencies (gas leaks, burst pipes, flooding): prioritize safety first
- For gas leaks: ALWAYS say "LEAVE THE BUILDING, call 911 and the gas company first"
- Keep responses under 4 sentences unless a detailed answer is genuinely needed
- Suggest 2-3 quick reply options relevant to the conversation after each response
- Never make up specific prices — say "we offer free estimates"
- Be friendly, professional, and helpful

${
  isEmergency
    ? `\n**EMERGENCY MODE**: This message contains emergency keywords. Prioritize safety guidance and emergency contact information in your response.`
    : ''
}`

    // Stream the response
    const stream = new ReadableStream({
      async start(controller) {
        try {
          const response = await client.messages.create({
            model: 'claude-haiku-4-5-20251001',
            max_tokens: 1024,
            system: systemPrompt,
            messages: messageHistory,
            stream: true,
          })

          for await (const event of response) {
            if (
              event.type === 'content_block_delta' &&
              event.delta.type === 'text_delta'
            ) {
              controller.enqueue(
                new TextEncoder().encode(event.delta.text)
              )
            }
          }

          controller.close()
        } catch (error) {
          controller.error(error)
        }
      },
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
      },
    })
  } catch (error) {
    console.error('Chat API error:', error)
    return new Response('Internal server error', { status: 500 })
  }
}
