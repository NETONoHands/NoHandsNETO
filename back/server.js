require("dotenv").config();
const express = require("express");
const axios = require("axios");
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// Middleware para CORS (permita apenas seu frontend)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:3000"); // Ou a URL do seu frontend em produção
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

// Endpoint para obter status da live da Twitch
app.get("/api/live-status/twitch", async (req, res) => {
  try {
    const twitchClientId = process.env.TWITCH_CLIENT_ID;
    const twitchClientSecret = process.env.TWITCH_CLIENT_SECRET;
    const twitchUsername = "NoHandsNETO"; // Seu nome de usuário na Twitch

    if (!twitchClientId || !twitchClientSecret) {
      return res.status(500).json({ error: "TWITCH_CLIENT_ID or TWITCH_CLIENT_SECRET not set" });
    }

    // 1. Obter um App Access Token (cachear isso é uma boa prática)
    const tokenResponse = await axios.post(
      `https://id.twitch.tv/oauth2/token`,
      new URLSearchParams({
        client_id: twitchClientId,
        client_secret: twitchClientSecret,
        grant_type: "client_credentials"
      })
    );
    const accessToken = tokenResponse.data.access_token;

    // 2. Usar o token para verificar o status da live
    const liveResponse = await axios.get(
      `https://api.twitch.tv/helix/streams?user_login=${twitchUsername}`,
      {
        headers: {
          "Client-ID": twitchClientId,
          "Authorization": `Bearer ${accessToken}`
        }
      }
    );

    const stream = liveResponse.data.data[0];
    if (stream) {
      res.json({
        isLive: true,
        liveUrl: `https://twitch.tv/${twitchUsername}`,
        title: stream.title,
        game: stream.game_name,
        platform: "Twitch"
      });
    } else {
      res.json({ isLive: false });
    }
  } catch (error) {
    console.error("Erro ao buscar status da Twitch:", error.response ? error.response.data : error.message);
    res.status(500).json({ error: "Erro ao buscar status da Twitch." });
  }
});

// Endpoint para obter status da live do YouTube (simplificado)
app.get("/api/live-status/youtube", async (req, res) => {
  try {
    const youtubeApiKey = process.env.YOUTUBE_API_KEY;
    const youtubeChannelId = process.env.YOUTUBE_CHANNEL_ID; // Obtenha no seu canal do YouTube

    if (!youtubeApiKey || !youtubeChannelId) {
      return res.status(500).json({ error: "YOUTUBE_API_KEY or YOUTUBE_CHANNEL_ID not set" });
    }

    const uploadsResponse = await axios.get(
      `https://www.googleapis.com/youtube/v3/search?key=${youtubeApiKey}&channelId=${youtubeChannelId}&part=snippet,id&order=date&type=video&eventType=live`
    );

    const liveVideo = uploadsResponse.data.items.find(item => item.snippet.liveBroadcastContent === "live");

    if (liveVideo) {
      res.json({
        isLive: true,
        liveUrl: `https://www.youtube.com/watch?v=${liveVideo.id.videoId}`,
        title: liveVideo.snippet.title,
        game: liveVideo.snippet.channelTitle, 
        platform: "YouTube"
      });
    } else {
      res.json({ isLive: false });
    }
  } catch (error) {
    console.error("Erro ao buscar status do YouTube:", error.response ? error.response.data : error.message);
    res.status(500).json({ error: "Erro ao buscar status do YouTube." });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
