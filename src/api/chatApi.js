import axios from 'axios'

const HF_API = 'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2'

export async function askChatbot(userMessage, issData, newsArticles) {
  const apiKey = import.meta.env.VITE_HF_API_KEY

  const newsContext = newsArticles
    .slice(0, 5)
    .map((a, i) => `${i + 1}. "${a.title}" — ${a.source?.name || 'Unknown'} (${new Date(a.publishedAt).toLocaleDateString()})`)
    .join('\n')

  const issContext = issData
    ? `ISS Position: Lat ${issData.latitude?.toFixed(4)}, Lon ${issData.longitude?.toFixed(4)}, Altitude: ${issData.altitude?.toFixed(1)} km, Speed: ${issData.velocity?.toFixed(1)} km/h`
    : 'ISS data not available.'

  const systemPrompt = `You are an AI assistant for an ISS Dashboard. You ONLY answer questions about:
1. The International Space Station (ISS) and its current data
2. Space news articles shown on this dashboard

Current ISS Data:
${issContext}

Recent Space News:
${newsContext}

STRICT RULES:
- If the user asks about anything NOT related to ISS or the above news articles, respond: "I can only answer questions about the ISS and space news on this dashboard."
- Be concise and factual.
- Do not make up data beyond what is provided.`

  const prompt = `<s>[INST] ${systemPrompt}\n\nUser question: ${userMessage} [/INST]`

  if (!apiKey) {
    return simulateResponse(userMessage, issData, newsArticles)
  }

  const { data } = await axios.post(
    HF_API,
    { inputs: prompt, parameters: { max_new_tokens: 300, temperature: 0.4, return_full_text: false } },
    { headers: { Authorization: `Bearer ${apiKey}` } }
  )

  return data[0]?.generated_text?.trim() || 'Sorry, I could not generate a response.'
}

function simulateResponse(message, issData, newsArticles) {
  const lower = message.toLowerCase()
  const spaceKeywords = ['iss', 'space', 'station', 'astronaut', 'orbit', 'nasa', 'satellite', 'speed', 'altitude', 'latitude', 'longitude', 'news', 'launch', 'crew', 'mission']
  const isRelevant = spaceKeywords.some(k => lower.includes(k))
  if (!isRelevant) {
    return "I can only answer questions about the ISS and space news on this dashboard."
  }
  if (lower.includes('speed') || lower.includes('velocity')) {
    return issData ? `The ISS is currently traveling at approximately ${issData.velocity?.toFixed(0)} km/h — that's about 7.66 km/s, completing one orbit every ~90 minutes.` : 'ISS speed data is loading...'
  }
  if (lower.includes('altitude')) {
    return issData ? `The ISS is orbiting at about ${issData.altitude?.toFixed(1)} km above Earth's surface.` : 'ISS altitude data is loading...'
  }
  if (lower.includes('astronaut') || lower.includes('crew')) {
    return 'The ISS typically hosts 6–7 crew members. Check the Astronauts panel for the current crew list.'
  }
  if (lower.includes('news')) {
    return newsArticles.length > 0 ? `Here's a recent headline: "${newsArticles[0].title}" — ${newsArticles[0].source?.name}` : 'News is loading...'
  }
  return `The ISS is currently ${issData ? `at latitude ${issData.latitude?.toFixed(2)}, longitude ${issData.longitude?.toFixed(2)}` : 'being tracked'}. Add your VITE_HF_API_KEY to .env for full AI responses.`
}
