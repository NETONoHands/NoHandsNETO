/* eslint-disable @typescript-eslint/no-require-imports -- Backend CommonJS usado pela Vercel. */
require("dotenv").config();
const express = require("express");
const axios = require("axios");
const app = express();
const PORT = process.env.PORT || 3001;
const REQUEST_TIMEOUT = 5000;
const STATUS_TTL = 30000;

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", process.env.FRONTEND_ORIGIN || "http://localhost:3000");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

function cacheStatus(load) {
  let cached;
  let expiresAt = 0;
  let pending;
  return async () => {
    if (cached && Date.now() < expiresAt) return cached;
    if (!pending) {
      pending = load().then((result) => {
        cached = result;
        expiresAt = Date.now() + STATUS_TTL;
        return result;
      }).finally(() => {
        pending = undefined;
      });
    }
    return pending;
  };
}

let token;
let tokenExpiresAt = 0;
let pendingToken;

async function getTwitchToken(clientId, clientSecret) {
  if (token && Date.now() < tokenExpiresAt) return token;
  if (!pendingToken) {
    pendingToken = axios.post(
      "https://id.twitch.tv/oauth2/token",
      new URLSearchParams({ client_id: clientId, client_secret: clientSecret, grant_type: "client_credentials" }),
      { timeout: REQUEST_TIMEOUT, maxRedirects: 0 },
    ).then(({ data }) => {
      if (typeof data.access_token !== "string" || !data.access_token ||
          typeof data.expires_in !== "number" || !Number.isFinite(data.expires_in) || data.expires_in <= 0) {
        throw new Error("Resposta de token inválida");
      }
      token = data.access_token;
      tokenExpiresAt = Date.now() + Math.max(0, data.expires_in * 1000 - 60000);
      return token;
    }).finally(() => {
      pendingToken = undefined;
    });
  }
  return pendingToken;
}

const getTwitchStatus = cacheStatus(async () => {
  const clientId = process.env.TWITCH_CLIENT_ID;
  const clientSecret = process.env.TWITCH_CLIENT_SECRET;
  if (!clientId || !clientSecret) throw new Error("Credenciais da Twitch não configuradas");

  const fetchStreams = async (accessToken) => axios.get(
    "https://api.twitch.tv/helix/streams",
    {
      params: { user_login: "NoHandsNETO" },
      headers: { "Client-ID": clientId, Authorization: `Bearer ${accessToken}` },
      timeout: REQUEST_TIMEOUT,
      maxRedirects: 0,
    },
  );
  let response;
  try {
    response = await fetchStreams(await getTwitchToken(clientId, clientSecret));
  } catch (error) {
    if (error.response?.status !== 401) throw error;
    token = undefined;
    tokenExpiresAt = 0;
    response = await fetchStreams(await getTwitchToken(clientId, clientSecret));
  }
  if (!Array.isArray(response.data?.data)) throw new Error("Resposta da Twitch inválida");
  const stream = response.data.data[0];
  if (!stream) return { isLive: false };
  return {
    isLive: true,
    liveUrl: "https://twitch.tv/NoHandsNETO",
    title: stream.title,
    game: stream.game_name,
    platform: "Twitch",
  };
});

const getYouTubeStatus = cacheStatus(async () => {
  const apiKey = process.env.YOUTUBE_API_KEY;
  const channelId = process.env.YOUTUBE_CHANNEL_ID;
  if (!apiKey || !channelId) throw new Error("Credenciais do YouTube não configuradas");
  const response = await axios.get("https://www.googleapis.com/youtube/v3/search", {
    params: { key: apiKey, channelId, part: "snippet,id", order: "date", type: "video", eventType: "live" },
    timeout: REQUEST_TIMEOUT,
    maxRedirects: 0,
  });
  if (!Array.isArray(response.data?.items)) throw new Error("Resposta do YouTube inválida");
  const liveVideo = response.data.items.find((item) => item.snippet?.liveBroadcastContent === "live");
  if (!liveVideo) return { isLive: false };
  if (typeof liveVideo.id?.videoId !== "string" || !/^[\w-]+$/.test(liveVideo.id.videoId)) {
    throw new Error("Identificador de vídeo inválido");
  }
  return {
    isLive: true,
    liveUrl: `https://www.youtube.com/watch?v=${liveVideo.id.videoId}`,
    title: liveVideo.snippet.title,
    game: liveVideo.snippet.channelTitle,
    platform: "YouTube",
  };
});

function statusRoute(platform, load) {
  return async (req, res) => {
    res.set("Cache-Control", "no-store");
    try {
      res.json(await load());
    } catch (error) {
      console.error(`Erro ao buscar status ${platform}:`, error.code || "consulta indisponível");
      res.status(502).json({ error: `Não foi possível consultar ${platform}.` });
    }
  };
}

app.get("/api/live-status/twitch", statusRoute("Twitch", getTwitchStatus));
app.get("/api/live-status/youtube", statusRoute("YouTube", getYouTubeStatus));

if (require.main === module) {
  app.listen(PORT, () => console.log(`Backend server running on port ${PORT}`));
}

module.exports = app;
