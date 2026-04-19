// Vercel serverless function — ready to wire up OpenRouter / Gemma 4 31B.
//
// Local dev:    POST /api/chat  { messages: [{ role, content }] }
// Production:   Set OPENROUTER_API_KEY in Vercel env settings.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  const { messages = [] } = req.body || {}
  const last = messages[messages.length - 1]?.content || ''

  // --- Hardcoded fallback (same keyword rules as the UI) ------------------
  const t = last.toLowerCase()
  let reply = "I'll connect you with our team. Please call +91 98765 43210."
  if (/(timing|hour|open|close)/.test(t)) reply = 'Mon–Sat 8 AM – 9 PM • Sunday 9 AM – 2 PM • Emergency 24×7.'
  else if (/(service|speciality|department)/.test(t)) reply = 'We offer Cardiology, Orthopedics, Neurology, Pediatrics, Dental Care, Diagnostics.'
  else if (/(doctor|specialist)/.test(t)) reply = 'Dr. Aditi Rao, Dr. Rohan Mehta, Dr. Priya Nair, Dr. Kabir Shah.'
  else if (/(fee|cost|price)/.test(t)) reply = 'Consultation ₹500 • Follow-up ₹300.'
  else if (/(location|address|where)/.test(t)) reply = '123 Health Avenue, Sector 21, Pune - 411033.'
  else if (/(book|appointment)/.test(t)) reply = 'Use the Appointment form on site or call +91 98765 43210.'

  // --- Production: OpenRouter + Gemma ------------------------------------
  //
  // const apiKey = process.env.OPENROUTER_API_KEY
  // if (apiKey) {
  //   const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
  //     method: 'POST',
  //     headers: {
  //       'Authorization': `Bearer ${apiKey}`,
  //       'Content-Type': 'application/json',
  //       'HTTP-Referer': 'https://vitacare.clinic',
  //       'X-Title': 'VitaCare Clinic'
  //     },
  //     body: JSON.stringify({
  //       model: 'google/gemma-4-31b-it',
  //       messages: [
  //         { role: 'system', content: 'You are VitaCare Clinic\'s helpful assistant. Answer briefly.' },
  //         ...messages
  //       ]
  //     })
  //   })
  //   const data = await r.json()
  //   reply = data?.choices?.[0]?.message?.content || reply
  // }

  res.status(200).json({ reply })
}
