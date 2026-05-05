export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { message, username } = req.body;

  try {
    const response = await fetch("https://geminienfore.vercel.app/api/gemini", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        user_name: username || "Nafta",
        message: message,
        personality: "Dostane, kısa cevap veren bir botsun"
      })
    });

    const data = await response.json();

    res.status(200).json(data);

  } catch (err) {
    res.status(500).json({ error: "Sunucu hatası" });
  }
}
