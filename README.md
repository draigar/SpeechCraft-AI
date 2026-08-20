# GC SpeechCraft AI 🎙️✨

**GC SpeechCraft AI** is an interactive, gamified educational web application designed to teach how **Speech AI** pipelines work — specifically **Speech-to-Text (STT)** and **Text-to-Speech (TTS)**.

Guided by intelligent virtual voice personas, learners explore real-time transcription, audio signal processing, speech synthesis, prosody control, and neural voice cloning through hands-on activities, live waveform visualizations, and interactive coding challenges.

---

## 🌟 Key Features & Highlights

- 🗣️ **Wake Word & Voice Onboarding**: Start by saying *"Hey Craft"* or typing your name, complete with natural voice confirmation and Web Audio sound cues.
- 🤖 **4 Distinct Voice Guide Personas**: Audition and pick your guide (**Echo**, **Spark**, **Dr. Bunsen**, or **Human Guide**), each configured with unique pitch, rate, and vocal personality.
- 📚 **10 Comprehensive Learning Modes**: 5 dedicated STT modes (hearing/decoding) and 5 TTS modes (speaking/synthesizing).
- 🔄 **Interactive Pipeline Visualizer**: Animated, real-time node progression illustrating how audio and text transform at each stage.
- 💻 **Interactive Code Sandbox**: Drag-and-drop / click-to-place token tray for completing real JavaScript Web Speech and Web Audio API implementations with immediate feedback and hints.
- 📊 **Live Audio Waveform Analyzer**: Real-time microphone frequency spectrum visualizer rendered onto an HTML canvas.
- 🎮 **Drag-and-Drop Pipeline Ordering Challenge**: Test your architectural understanding by rearranging pipeline stages into the correct sequence, celebrated with confetti effects.
- 📈 **Admin Dashboard & Activity Logs**: Real-time metrics on registered users, interaction counts, challenge completion rates, and speech logs.

---

## 👥 Voice Guide Personas

| Guide | Character / Role | Pitch | Rate | Accent Palette |
|---|---|---|---|---|
| **Echo** | Female Robot | 1.4 (High) | 1.2 (Fast) | Purple / Pink |
| **Spark** | Male Robot | 0.6 (Deep) | 0.9 (Slow) | Cyan / Blue |
| **Dr. Bunsen** | Eccentric Scientist | 1.2 (Expressive) | 1.1 (Quick) | Emerald / Teal |
| **Human Guide** | Natural Guide (Arthur / Ada) | 1.0 (Balanced) | 1.0 (Natural) | Amber / Orange |

---

## 🎯 Learning Modes

### Speech-to-Text (STT) — *How Machines Hear*
1. **Keyword Spotter**: Wake-word detection & continuous command matching (`Continuous`, `lang`, `transcript`).
2. **Streaming Scribe**: Real-time transcription showing the difference between interim and final results (`interimResults`, `resultIndex`, `isFinal`).
3. **Multilingual Translator**: Adapting speech recognition across various languages and regional accents (`es-ES`, `maxAlternatives`).
4. **Sound Filter**: Audio preprocessing, noise gating, gain normalization, and biquad filters (`AudioContext`, `createBiquadFilter`, `lowpass`).
5. **Phonetic Builder**: Breaking raw speech waveforms into phonemes and frequency bins (`createAnalyser`, `fftSize`, `Uint8Array`).

### Text-to-Speech (TTS) — *How Machines Speak*
6. **Robot Voice**: Machine-like prosody by tuning fundamental pitch and rate (`SpeechSynthesisUtterance`, `pitch`, `rate`).
7. **Neural Expresser**: Adding emotional expressiveness through neural prosody and synthesis voices (`text`, `pitch`, `getVoices`).
8. **Vocoder Synthesizer**: Reconstructing audible waveforms from spectrograms using oscillators (`createOscillator`, `square`, `frequency`).
9. **Voice Cloner**: Capturing voice embeddings from audio streams (`mediaDevices`, `MediaRecorder`, `ondataavailable`).
10. **Style Controller**: Dynamic delivery styling for whispers, shouts, and questions (`volume`, `rate`, `pitch`).

---

## 🛠️ Technology Stack

- **Language & Runtime**: TypeScript, Node.js
- **Framework**: Next.js (App Router) & React
- **Styling**: Tailwind CSS with dark-mode glassmorphism and animated CSS gradients
- **Icons**: Lucide React
- **Drag & Drop**: `@hello-pangea/dnd`
- **Database & ORM**: SQLite with Prisma ORM
- **Browser APIs**: Web Speech API (`SpeechRecognition`, `SpeechSynthesis`), Web Audio API (`AudioContext`, `AnalyserNode`), `MediaDevices`

---

## 🚀 Getting Started with npm

Follow the steps below to set up and run the application locally:

### 1. Prerequisites
- **Node.js** (v18.18+ or v20+)
- **npm** (comes bundled with Node.js)
- A modern browser with microphone support (e.g. Google Chrome, Microsoft Edge, Safari)

### 2. Install Dependencies
In the root directory of the project, install the required packages:

```bash
npm install
```

### 3. Initialize the Database
Generate the Prisma client and apply the SQLite database migrations:

```bash
npx prisma generate
npx prisma db push
```

### 4. Run the Development Server
Start the local Next.js dev server:

```bash
npm run dev
```

### 5. Open the Application
Navigate to [http://localhost:3000](http://localhost:3000) in your web browser.

- **Main App / Onboarding**: `http://localhost:3000/`
- **Speech AI Hub**: `http://localhost:3000/hub`
- **Admin Dashboard**: `http://localhost:3000/admin`

---

## 📜 Available Scripts

- `npm run dev`: Runs the development server on port 3000.
- `npm run build`: Compiles the production build.
- `npm run start`: Starts the application in production mode.
- `npm run lint`: Runs ESLint to verify code quality.
