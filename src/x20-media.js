'use strict';
const express = require('express');
const { CONFIG } = require('./config');

const router = express.Router();
const BASE = 'https://dl.downfshare.top';
const HEADERS = { 'User-Agent': CONFIG.userAgent, Referer: 'https://xem20.net/' };
const ID = '/x20/:hash([a-f0-9]+)';

async function relay(res, url, type) {
  try {
    const r = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(20000) });
    if (!r.ok) return res.sendStatus(r.status);
    res.type(type).send(Buffer.from(await r.arrayBuffer()));
  } catch {
    res.sendStatus(502);
  }
}

router.get(`${ID}/media-info`, (req, res) =>
  relay(res, `${BASE}/x/${req.params.hash}/media-info`, 'application/json'));

router.get(`${ID}/subtitles/:n(\\d+).vtt`, (req, res) =>
  relay(res, `${BASE}/x/${req.params.hash}/subtitles/${req.params.n}.vtt`, 'text/vtt'));

module.exports = router;