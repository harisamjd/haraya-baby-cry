// Pemetaan Dunstan Baby Language (DBL) yang diekstrak dari enum Loo0 & resources.arsc Madsaz
const CRY_CUES = {
  NEH: {
    code: 'NEH',
    label: 'Neh',
    meaning: 'Lapar',
    detail: 'Ingin menyusu',
    sampleUrl: './samples/neh.mp3',
    description: 'Bayi merasa lapar.',
    features: [
      'Suara tangisan terdengar seperti “neh neh neh”.',
      'Tangisan berulang dan ritmenya semakin kuat.',
      'Gerakan mencari puting (rooting) atau membuka mulut.'
    ],
    solutions: [
      'Susui atau beri makan bayi Anda.',
      'Hindari mengganggu waktu menyusu dan makan bayi Anda.',
      'Jangan mencoba menyendawakan bayi saat ia sedang di tengah-tengah proses menyusu.',
      'Biarkan bayi menyusu sesuai kebutuhannya, kecuali bayi mengeluarkan suara “Eh” di tengah proses menyusu.'
    ]
  },
  OWH: {
    code: 'OWH',
    label: 'Owh',
    meaning: 'Lelah/Mengantuk',
    detail: 'Mulai Mengantuk',
    sampleUrl: './samples/owh.mp3',
    description: 'Bayi merasa lelah dan mulai mengantuk.',
    features: [
      'Suara bernada panjang, seperti “owh”.',
      'Menguap atau menggosok mata.',
      'Gerakan tubuh bayi mulai melambat.'
    ],
    solutions: [
      'Bantu bayi agar dapat tertidur lelap.',
      'Jika bayi sedang mengalami kembung, posisikan tubuh bayi secara agak tegak saat menidurkannya.',
      'Pastikan bayi sudah bersendawa agar ia bisa tidur lebih lelap dan mudah.',
      'Timang bayi Anda hingga tertidur; momen ini sangat baik untuk mempererat ikatan batin antara Anda dan buah hati.'
    ]
  },
  EH: {
    code: 'EH',
    label: 'Eh',
    meaning: 'Ingin Bersendawa',
    detail: 'Sendawakan Bayi',
    sampleUrl: './samples/eh.mp3',
    description: 'Bayi ingin bersendawa karena ada udara terjebak di dada/perut atas.',
    features: [
      'Suara pendek terdengar, seperti “eh”.',
      'Biasanya muncul setelah bayi selesai menyusu.',
      'Bayi tampak menggeliat atau merasa tidak nyaman.'
    ],
    solutions: [
      'Bantu bayi untuk bersendawa.',
      'Bayi mungkin perlu disendawakan kapan saja sepanjang hari, tidak hanya setelah menyusu.',
      'Jika bayi mengeluarkan suara “Eh” sebelum menyusu, prioritaskan untuk menyendawakannya terlebih dahulu.',
      'Suara sendawa yang keras tidak selalu menandakan semua udara di perut telah keluar; bayi lega jika berhenti mengeluarkan suara “Eh”.',
      'Jika bayi mengeluarkan suara “Eh” saat tertidur, sendawakan terlebih dahulu sebelum menidurkannya kembali.',
      'Saat membedong bayi yang kembung, balut area perut dengan lembut tetapi mantap, lalu biarkan tangan dan kaki bebas bergerak.'
    ]
  },
  HEH: {
    code: 'HEH',
    label: 'Heh',
    meaning: 'Tidak Nyaman',
    detail: 'Popok, Suhu, atau Posisi',
    sampleUrl: './samples/heh.mp3',
    description: 'Bayi merasa tidak nyaman (misalnya popok basah, suhu ruangan terlalu panas/dingin, atau posisi).',
    features: [
      'Suara terdengar seperti “heh” dengan jeda singkat.',
      'Bayi banyak bergerak gelisah atau merengek.',
      'Ekspresi wajah tampak tidak nyaman.'
    ],
    solutions: [
      'Jika bayi gerah, lepas selimut atau pakaian tebalnya. Jika kedinginan, berikan pakaian lebih hangat atau selimut tambahan.',
      'Jika popok basah, segera ganti popoknya.',
      'Coba gendong bayi Anda dan ubah posisi tubuhnya agar lebih nyaman.'
    ]
  },
  EAIRH: {
    code: 'EAIRH',
    label: 'Eairh',
    meaning: 'Perut Kembung / Masuk Angin',
    detail: 'Perut Kembung',
    sampleUrl: './samples/eairh.mp3',
    description: 'Bayi mengalami perut kembung (banyak gas terjebak di saluran pencernaan).',
    features: [
      'Suara terdengar seperti “eairh” yang disertai seperti mengejan.',
      'Bayi menarik atau menekuk kedua kakinya ke arah perut.',
      'Perut terasa penuh dan bayi sulit ditenangkan.'
    ],
    solutions: [
      'Lakukan pijatan lembut pada perut bayi, atau pangku bayi bersila dengan tekanan sangat lembut dari lutut.',
      'Posisikan bayi di atas bahu Anda sembari ditopang dengan aman, lalu bawa berjalan-jalan kecil.',
      'Letakkan bayi tengkurap di pangkuan Anda, lalu usap atau gosok punggungnya secara lembut.',
      'Pijat lembut perut bayi searah jarum jam untuk membantu memindahkan gelembung udara.',
      'Selalu sendawakan bayi saat ia mengeluarkan suara “Eh” agar gas tidak turun ke saluran pencernaan bawah.',
      'Jangan pernah menidurkan bayi saat ia sedang mengeluarkan suara “Eairh”.'
    ]
  }
};

const RECORD_DURATION_MS = 6000;
const HISTORY_KEY = 'madsaz_cry_history_v1';

// State
let audioCtx = null;
let analyser = null;
let mediaStream = null;
let rafId = null;
let recordTimerId = null;
let isRecording = false;
let recordStartTime = 0;
let collectedFrames = [];
let demoIndex = 0;

// DOM Elements
const btnRecord = document.getElementById('btn-record');
const iconMic = document.getElementById('icon-mic');
const iconStop = document.getElementById('icon-stop');
const statusPill = document.getElementById('status-pill');
const timerDisplay = document.getElementById('timer-display');
const recordHint = document.getElementById('record-hint');
const canvas = document.getElementById('waveform-canvas');
const ctx2d = canvas.getContext('2d');
const metricPitch = document.getElementById('metric-pitch');
const metricCentroid = document.getElementById('metric-centroid');
const metricDb = document.getElementById('metric-db');
const audioUpload = document.getElementById('audio-upload');
const btnDemo = document.getElementById('btn-demo');

const resultSection = document.getElementById('result-section');
const resCode = document.getElementById('res-code');
const resMeaning = document.getElementById('res-meaning');
const resDesc = document.getElementById('res-desc');
const resConfidence = document.getElementById('res-confidence');
const scoresList = document.getElementById('scores-list');
const resFeatures = document.getElementById('res-features');
const resSolutions = document.getElementById('res-solutions');

const guideList = document.getElementById('guide-list');
const historyList = document.getElementById('history-list');
const btnClearHistory = document.getElementById('btn-clear-history');
const btnTheme = document.getElementById('btn-theme');
const iconMoon = document.getElementById('icon-moon');
const iconSun = document.getElementById('icon-sun');
const metaThemeColor = document.getElementById('meta-theme-color');

const THEME_KEY = 'binara_theme_v1';

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.setAttribute('data-theme', theme);
  iconMoon.classList.toggle('hidden', isDark);
  iconSun.classList.toggle('hidden', !isDark);
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', isDark ? '#12151C' : '#FAF8F5');
  }
  drawIdleWave();
}

(function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));
})();

btnTheme.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
});

// Navigation Tabs
document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.tab;
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(targetId).classList.add('active');
  });
});

// Initialize AudioContext safely for iOS Safari
function ensureAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    return audioCtx.resume();
  }
  return Promise.resolve();
}

// Idle waveform baseline
function drawIdleWave() {
  const w = canvas.width;
  const h = canvas.height;
  const idleColor = getComputedStyle(document.documentElement).getPropertyValue('--wave-idle').trim() || '#D5CCC0';
  ctx2d.clearRect(0, 0, w, h);
  ctx2d.strokeStyle = idleColor;
  ctx2d.lineWidth = 2;
  ctx2d.beginPath();
  ctx2d.moveTo(0, h / 2);
  ctx2d.lineTo(w, h / 2);
  ctx2d.stroke();
}

// Autocorrelation pitch estimator (focused on 150–900 Hz baby cry band)
function estimatePitch(timeData, sampleRate) {
  let rms = 0;
  for (let i = 0; i < timeData.length; i++) {
    rms += timeData[i] * timeData[i];
  }
  rms = Math.sqrt(rms / timeData.length);
  if (rms < 0.012) return { pitch: 0, rms };

  const minLag = Math.floor(sampleRate / 900);
  const maxLag = Math.floor(sampleRate / 150);
  let bestLag = -1;
  let bestCorr = 0;

  for (let lag = minLag; lag <= maxLag; lag++) {
    let corr = 0;
    let normA = 0;
    let normB = 0;
    for (let i = 0; i < timeData.length - lag; i++) {
      const a = timeData[i];
      const b = timeData[i + lag];
      corr += a * b;
      normA += a * a;
      normB += b * b;
    }
    const denom = Math.sqrt(normA * normB) || 1;
    const nCorr = corr / denom;
    if (nCorr > bestCorr) {
      bestCorr = nCorr;
      bestLag = lag;
    }
  }

  const pitch = bestCorr > 0.35 && bestLag > 0 ? sampleRate / bestLag : 0;
  return { pitch, rms };
}

function extractFrameFeatures(timeData, freqData, sampleRate) {
  const { pitch, rms } = estimatePitch(timeData, sampleRate);
  const db = rms > 0 ? Math.max(-80, 20 * Math.log10(rms)) : -80;

  // Zero-crossing rate
  let zcr = 0;
  for (let i = 1; i < timeData.length; i++) {
    if ((timeData[i - 1] >= 0 && timeData[i] < 0) || (timeData[i - 1] < 0 && timeData[i] >= 0)) {
      zcr++;
    }
  }
  zcr /= timeData.length;

  // Spectral centroid & band energies
  const binHz = sampleRate / (freqData.length * 2);
  let weightedSum = 0;
  let totalMag = 0;
  let lowEnergy = 0;   // 150 - 450 Hz
  let midEnergy = 0;   // 450 - 1100 Hz
  let highEnergy = 0;  // 1100 - 3200 Hz

  for (let i = 0; i < freqData.length; i++) {
    const freq = i * binHz;
    const mag = Math.pow(10, freqData[i] / 20);
    if (freq >= 80 && freq <= 4500) {
      weightedSum += freq * mag;
      totalMag += mag;
    }
    if (freq >= 150 && freq < 450) lowEnergy += mag;
    else if (freq >= 450 && freq < 1100) midEnergy += mag;
    else if (freq >= 1100 && freq <= 3200) highEnergy += mag;
  }

  const centroid = totalMag > 0 ? weightedSum / totalMag : 0;
  const bandSum = lowEnergy + midEnergy + highEnergy + 1e-9;

  return {
    pitch,
    rms,
    db,
    zcr,
    centroid,
    lowRatio: lowEnergy / bandSum,
    midRatio: midEnergy / bandSum,
    highRatio: highEnergy / bandSum
  };
}

// Profil akustik terkalibrasi dari 5 sampel suara bayi asli (Priscilla Dunstan / Oprah)
const CALIBRATED_PROFILES = {
  NEH:   { pitch: 606.9, zcr: 0.1129, burst: 0.65 },
  OWH:   { pitch: 563.3, zcr: 0.1320, burst: 0.65 },
  EH:    { pitch: 527.0, zcr: 0.0841, burst: 0.71 },
  HEH:   { pitch: 605.7, zcr: 0.0573, burst: 0.75 },
  EAIRH: { pitch: 479.8, zcr: 0.1641, burst: 0.51 }
};

// Classify collected frames into normalized CryScore list
function classifyAcousticFrames(frames) {
  const voiced = frames.filter((f) => f.rms > 0.015);
  if (voiced.length < 3) {
    return null;
  }

  const avg = (arr, fn) => arr.reduce((s, x) => s + fn(x), 0) / arr.length;
  const avgPitch = avg(voiced.filter((f) => f.pitch > 0), (f) => f.pitch) || 550;
  const avgZcr = avg(voiced, (f) => f.zcr);

  // Measure burstiness (short staccato vs sustained cry)
  let rmsVar = 0;
  const meanRms = avg(frames, (f) => f.rms);
  for (const f of frames) {
    rmsVar += Math.pow(f.rms - meanRms, 2);
  }
  const burstiness = Math.sqrt(rmsVar / frames.length) / (meanRms + 1e-6);

  // Calibrated Gaussian similarity to the 5 real newborn cry profiles
  const rawScores = {};
  for (const [code, ref] of Object.entries(CALIBRATED_PROFILES)) {
    const dPitch = (avgPitch - ref.pitch) / 55;
    const dZcr = (avgZcr - ref.zcr) / 0.032;
    const dBurst = (burstiness - ref.burst) / 0.11;
    const distSq = dPitch * dPitch + dZcr * dZcr + dBurst * dBurst;
    rawScores[code] = -0.5 * distSq;
  }

  // Softmax normalization
  const keys = Object.keys(rawScores);
  const maxVal = Math.max(...keys.map((k) => rawScores[k]));
  const exps = {};
  let sumExp = 0;
  for (const k of keys) {
    exps[k] = Math.exp(rawScores[k] - maxVal);
    sumExp += exps[k];
  }

  return keys
    .map((code) => ({
      code,
      label: CRY_CUES[code].label,
      confidence: exps[code] / sumExp
    }))
    .sort((a, b) => b.confidence - a.confidence);
}

// Recording loop
async function startRecording() {
  try {
    await ensureAudioContext();
    recordHint.textContent = 'Meminta izin mikrofon...';

    mediaStream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false
      }
    });

    const source = audioCtx.createMediaStreamSource(mediaStream);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 2048;
    analyser.smoothingTimeConstant = 0.8;
    source.connect(analyser);

    isRecording = true;
    collectedFrames = [];
    recordStartTime = Date.now();

    btnRecord.classList.add('recording');
    iconMic.classList.add('hidden');
    iconStop.classList.remove('hidden');
    statusPill.textContent = 'Mendengarkan...';
    statusPill.classList.add('recording');
    recordHint.textContent = 'Dekatkan iPhone ke bayi. Ketuk lagi untuk berhenti lebih cepat.';

    const timeData = new Float32Array(analyser.fftSize);
    const freqData = new Float32Array(analyser.frequencyBinCount);

    const tick = () => {
      if (!isRecording) return;
      analyser.getFloatTimeDomainData(timeData);
      analyser.getFloatFrequencyData(freqData);

      const features = extractFrameFeatures(timeData, freqData, audioCtx.sampleRate);
      collectedFrames.push(features);

      // Update live metrics
      metricPitch.textContent = features.pitch > 0 ? `${Math.round(features.pitch)} Hz` : '— Hz';
      metricCentroid.textContent = features.centroid > 0 ? `${Math.round(features.centroid)} Hz` : '— Hz';
      metricDb.textContent = `${Math.round(features.db)} dB`;

      // Draw waveform
      const w = canvas.width;
      const h = canvas.height;
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E07A5F';
      ctx2d.lineWidth = 2.5;
      ctx2d.beginPath();
      const step = Math.floor(timeData.length / 120);
      for (let i = 0; i < 120; i++) {
        const v = timeData[i * step] || 0;
        const x = (i / 119) * w;
        const y = h / 2 + v * (h * 0.44);
        if (i === 0) ctx2d.moveTo(x, y);
        else ctx2d.lineTo(x, y);
      }
      ctx2d.stroke();

      const elapsed = Date.now() - recordStartTime;
      const secs = Math.min(6, Math.floor(elapsed / 1000));
      timerDisplay.textContent = `00:0${secs} / 00:06`;

      if (elapsed >= RECORD_DURATION_MS) {
        stopRecording();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
  } catch (err) {
    statusPill.textContent = 'Mikrofon Ditolak';
    recordHint.textContent = 'Pastikan izin mikrofon di Safari / Pengaturan iPhone sudah aktif dan diakses lewat HTTPS.';
    console.error(err);
  }
}

function stopRecording() {
  if (!isRecording) return;
  isRecording = false;
  if (rafId) cancelAnimationFrame(rafId);
  if (recordTimerId) clearTimeout(recordTimerId);
  if (mediaStream) {
    mediaStream.getTracks().forEach((t) => t.stop());
    mediaStream = null;
  }

  btnRecord.classList.remove('recording');
  iconMic.classList.remove('hidden');
  iconStop.classList.add('hidden');
  statusPill.textContent = 'Selesai';
  statusPill.classList.remove('recording');
  drawIdleWave();

  const scores = classifyAcousticFrames(collectedFrames);
  if (!scores) {
    recordHint.textContent = 'Suara terlalu pelan atau tidak terdeteksi tangisan. Coba dekatkan mikrofon.';
    return;
  }

  recordHint.textContent = 'Analisis selesai. Ketuk mikrofon untuk merekam ulang.';
  renderResult(scores, 'Mikrofon Langsung');
}

btnRecord.addEventListener('click', () => {
  if (isRecording) stopRecording();
  else startRecording();
});

// Shared helper: extract acoustic frames from a decoded AudioBuffer
function extractFramesFromAudioBuffer(audioBuffer) {
  const channel = audioBuffer.getChannelData(0);
  const sampleRate = audioBuffer.sampleRate;
  const frameSize = 2048;
  const frames = [];

  for (let offset = 0; offset + frameSize <= channel.length; offset += frameSize) {
    const slice = channel.subarray(offset, offset + frameSize);
    const { pitch, rms } = estimatePitch(slice, sampleRate);
    let zcr = 0;
    for (let i = 1; i < slice.length; i++) {
      if ((slice[i - 1] >= 0 && slice[i] < 0) || (slice[i - 1] < 0 && slice[i] >= 0)) zcr++;
    }
    zcr /= slice.length;
    const estCentroid = Math.min(2600, Math.max(300, zcr * sampleRate * 0.5));
    frames.push({
      pitch,
      rms,
      db: rms > 0 ? 20 * Math.log10(rms) : -80,
      zcr,
      centroid: estCentroid
    });
  }
  return frames;
}

// Audio File Upload Analysis
audioUpload.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    await ensureAudioContext();
    statusPill.textContent = 'Menganalisis File...';
    const buf = await file.arrayBuffer();
    const audioBuffer = await audioCtx.decodeAudioData(buf);
    const frames = extractFramesFromAudioBuffer(audioBuffer);
    const scores = classifyAcousticFrames(frames);
    statusPill.textContent = 'Selesai';
    if (!scores) {
      recordHint.textContent = 'File audio terlalu sunyi untuk dianalisis.';
      return;
    }
    renderResult(scores, `File: ${file.name}`);
  } catch (err) {
    statusPill.textContent = 'Gagal Membaca File';
    recordHint.textContent = 'Format audio tidak didukung browser ini.';
    console.error(err);
  } finally {
    audioUpload.value = '';
  }
});

// Uji Sampel Asli (decode & klasifikasi file MP3 tangisan bayi asli)
btnDemo.addEventListener('click', async () => {
  const codes = Object.keys(CRY_CUES);
  const chosen = codes[demoIndex % codes.length];
  const cue = CRY_CUES[chosen];
  demoIndex++;

  try {
    await ensureAudioContext();
    statusPill.textContent = 'Memuat Sampel...';
    const resp = await fetch(cue.sampleUrl);
    const buf = await resp.arrayBuffer();
    const audioBuffer = await audioCtx.decodeAudioData(buf);
    const frames = extractFramesFromAudioBuffer(audioBuffer);
    const scores = classifyAcousticFrames(frames);
    statusPill.textContent = 'Sampel Asli';
    recordHint.textContent = `Dianalisis dari rekaman bayi asli "${cue.label}".`;
    if (scores) {
      renderResult(scores, `Sampel Asli: ${cue.label}`);
    }
  } catch (err) {
    statusPill.textContent = 'Gagal Memuat';
    recordHint.textContent = 'Tidak dapat memuat file sampel audio.';
    console.error(err);
  }
});

function renderResult(scores, sourceLabel) {
  const top = scores[0];
  const cue = CRY_CUES[top.code];

  resCode.textContent = cue.label;
  resMeaning.textContent = cue.meaning;
  resDesc.textContent = cue.description;
  resConfidence.textContent = `${Math.round(top.confidence * 100)}%`;

  scoresList.innerHTML = scores
    .map((s) => {
      const pct = Math.round(s.confidence * 100);
      return `
        <div class="score-row">
          <span class="score-label">${s.label}</span>
          <div class="score-bar-bg">
            <div class="score-bar-fill" style="width: ${pct}%"></div>
          </div>
          <span class="score-pct">${pct}%</span>
        </div>
      `;
    })
    .join('');

  resFeatures.innerHTML = cue.features.map((f) => `<li>${f}</li>`).join('');
  resSolutions.innerHTML = cue.solutions.map((s) => `<li>${s}</li>`).join('');

  resultSection.classList.remove('hidden');
  saveHistory({
    code: cue.code,
    label: cue.label,
    meaning: cue.meaning,
    confidence: Math.round(top.confidence * 100),
    source: sourceLabel,
    timestamp: new Date().toISOString()
  });
}

let activeAudio = null;
let activePlayBtn = null;

function stopActiveSample() {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if (activePlayBtn) {
    activePlayBtn.classList.remove('playing');
    activePlayBtn.textContent = '▶ Dengar Contoh Suara';
    activePlayBtn = null;
  }
}

function toggleSamplePlay(code, btnEl) {
  const wasSame = activePlayBtn === btnEl;
  stopActiveSample();
  if (wasSame) return;

  const cue = CRY_CUES[code];
  const audio = new Audio(cue.sampleUrl);
  activeAudio = audio;
  activePlayBtn = btnEl;
  btnEl.classList.add('playing');
  btnEl.textContent = '■ Hentikan Suara';

  audio.addEventListener('ended', stopActiveSample);
  audio.addEventListener('error', stopActiveSample);
  audio.play().catch(stopActiveSample);
}

// Render Panduan DBL
function renderGuide() {
  guideList.innerHTML = Object.values(CRY_CUES)
    .map(
      (cue) => `
      <article class="card">
        <div class="guide-item-head">
          <h3>“${cue.label}” — ${cue.meaning}</h3>
          <span class="meaning-tag">${cue.detail}</span>
        </div>
        <p class="result-desc" style="margin-bottom: 10px;">${cue.description}</p>
        <button class="btn-play-sample" type="button" data-code="${cue.code}">▶ Dengar Contoh Suara</button>
        <div class="guidance-box" style="margin-bottom: 8px;">
          <h3>Ciri-ciri</h3>
          <ul>${cue.features.map((f) => `<li>${f}</li>`).join('')}</ul>
        </div>
        <div class="guidance-box">
          <h3>Saran Tindakan</h3>
          <ul>${cue.solutions.map((s) => `<li>${s}</li>`).join('')}</ul>
        </div>
      </article>
    `
    )
    .join('');

  guideList.querySelectorAll('.btn-play-sample').forEach((btn) => {
    btn.addEventListener('click', () => toggleSamplePlay(btn.dataset.code, btn));
  });
}

// History
function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveHistory(entry) {
  const items = getHistory();
  items.unshift(entry);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, 30)));
  renderHistory();
}

function renderHistory() {
  const items = getHistory();
  if (!items.length) {
    historyList.innerHTML = '<div class="card empty-state">Belum ada riwayat deteksi tangisan.</div>';
    return;
  }
  historyList.innerHTML = items
    .map((item) => {
      const dateStr = new Date(item.timestamp).toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
      });
      return `
        <div class="card history-item">
          <div>
            <strong>“${item.label}” — ${item.meaning}</strong>
            <div class="history-meta">${dateStr} • ${item.source}</div>
          </div>
          <span class="meaning-tag">${item.confidence}%</span>
        </div>
      `;
    })
    .join('');
}

btnClearHistory.addEventListener('click', () => {
  localStorage.removeItem(HISTORY_KEY);
  renderHistory();
});

// Boot
drawIdleWave();
renderGuide();
renderHistory();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
