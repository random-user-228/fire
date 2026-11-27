

export default async function Page() {
const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer YOUR_API_KEY`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "user", content: "Привіт, як справи?" }
      ],
    }),
  })
  
  const data = await res.json()
  console.log(data.choices[0].message.content)}