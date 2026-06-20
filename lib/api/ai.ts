'use server'
// To wire a real AI call, set ANTHROPIC_API_KEY in .env.local and replace the stub below:
// import Anthropic from '@anthropic-ai/sdk'
// const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function generateCopy(prompt: string): Promise<string> {
  await new Promise(r => setTimeout(r, 1200))
  return `✨ AI-generated copy for: "${prompt}"\n\nHey there! We have an incredible offer just for you. Don't miss out on our latest products — crafted with care, delivered with love. Shop now and save big! 🎉`
}

export async function suggestReply(conversationContext: string): Promise<string> {
  await new Promise(r => setTimeout(r, 900))
  return `Thank you for reaching out! I can see you have a concern about ${conversationContext}. I'm looking into this for you right now and will have an update within a few minutes. Is there anything else I can help you with in the meantime?`
}

export async function summarizeConversation(_conversationId: string): Promise<string> {
  await new Promise(r => setTimeout(r, 800))
  return 'Customer inquired about order status. Agent confirmed order is confirmed and being packed. Customer is following up on delivery timeline. Priority: Medium.'
}

export async function generateTemplate(category: string, channel: string): Promise<string> {
  await new Promise(r => setTimeout(r, 1100))
  return `Hi {{name}}, this is a ${category} message via ${channel}. We wanted to share something exciting with you: {{offer_details}}. Visit {{link}} to learn more. Reply STOP to unsubscribe.`
}

export async function getInsights(_workspaceId: string): Promise<string[]> {
  await new Promise(r => setTimeout(r, 700))
  return [
    '📉 Open rates dropped 12% this week — consider refreshing subject lines.',
    '🚀 WhatsApp campaigns have 3× higher CTR than email this month.',
    '⏰ Best send time for your audience: Tuesday & Thursday 10–11 AM.',
    '🎯 VIP segment responds 2× faster — consider prioritizing them in campaigns.',
  ]
}
