export default async function handler(req, res) {

  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const { message, username } = req.body;

  try {

    const response = await fetch(
      "https://grokenforceplus.vercel.app/api/enforce-chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_name: username || "Nafta",
          message: message,
          personality: "Dostane, kısa cevap veren bir botsun"
        })
      }
    );

    // API hata kontrolü
    if (!response.ok) {
      return res.status(response.status).json({
        error: "API cevap vermedi"
      });
    }

    const data = await response.json();

    return res.status(200).json({
      reply: data.reply || "Cevap alınamadı"
    });

  } catch (err) {

    console.error(err);

    return res.status(500).json({
      error: "Sunucu hatası"
    });

  }
}
