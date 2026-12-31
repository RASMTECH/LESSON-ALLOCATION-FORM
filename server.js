'use strict';
const express = require('express');
const path = require('path');
const textToSpeech = require('@google-cloud/text-to-speech');
const app = express();
const client = new textToSpeech.TextToSpeechClient();
const PORT = process.env.PORT || 3000;
app.use(express.json({limit:'1mb'}));
app.use(express.static(path.join(__dirname)));
app.get('/api/health', (_req,res)=>res.json({ok:true,service:'RASM 360 Voice Studio'}));
app.get('/api/voices', async (req,res)=>{
  try {
    const [result] = await client.listVoices({languageCode:req.query.languageCode || undefined});
    res.json({voices:(result.voices||[]).map(v=>({name:v.name,languageCodes:v.languageCodes,ssmlGender:v.ssmlGender,naturalSampleRateHertz:v.naturalSampleRateHertz}))});
  } catch(err) { console.error('listVoices:',err.message); res.status(503).json({error:'Unable to load cloud voices. Check Google Cloud credentials and Text-to-Speech API.'}); }
});
app.post('/api/tts', async (req,res)=>{
  try {
    const {text,languageCode,voiceName,speakingRate,pitch}=req.body||{};
    if(typeof text!=='string'||!text.trim()) return res.status(400).json({error:'Text is required.'});
    if(Buffer.byteLength(text,'utf8')>4800) return res.status(413).json({error:'Text section is too long. Please send a shorter section.'});
    if(typeof languageCode!=='string'||! /^[a-z]{2,3}-[A-Z]{2,4}$/.test(languageCode)) return res.status(400).json({error:'A valid language code is required.'});
    const audioConfig={audioEncoding:'MP3',speakingRate:Math.min(2,Math.max(0.5,Number(speakingRate)||1)),pitch:Math.min(20,Math.max(-20,Number(pitch)||0))};
    const voice={languageCode}; if(typeof voiceName==='string'&&voiceName.trim()) voice.name=voiceName;
    const [response]=await client.synthesizeSpeech({input:{text:text.trim()},voice,audioConfig});
    res.json({audioContent:Buffer.from(response.audioContent).toString('base64'),mimeType:'audio/mpeg'});
  } catch(err) { console.error('synthesizeSpeech:',err.message); res.status(502).json({error:'Cloud speech generation failed. Check the selected language/voice and Google Cloud billing/API setup.'}); }
});
app.listen(PORT,()=>console.log(`RASM 360 Voice Studio running on http://localhost:${PORT}`));
