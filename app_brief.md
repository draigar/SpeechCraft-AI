# GC SpeechCraft AI — Full Application Brief

---

## What Is This App?

**GC SpeechCraft AI** is an interactive educational web application that teaches users how **Speech AI** works — specifically **Speech-to-Text (STT)** and **Text-to-Speech (TTS)** technology pipelines. It's designed as a gamified learning experience where users are guided through 10 different learning modes by a virtual voice guide they personally choose. The app makes the complex world of speech recognition and speech synthesis approachable and fun through hands-on activities, live audio visualizations, and code challenges.

The app is built using **TypeScript** with **Next.js** as the framework, styled with **Tailwind CSS**, and uses a **SQLite** database managed through **Prisma ORM** for persistence.

---

## Core Concept

The app treats learning like a guided adventure. Upon arrival, a user introduces themselves (via **voice** or **text**), selects an AI **voice guide** with a distinct personality, and then enters a **Learning Hub** where they can pick from 10 different Speech AI topics to explore. Each topic features:

- An animated **pipeline visualization** showing how the technology works step-by-step
- A **chat interface** where the guide explains concepts in its unique voice
- An **interactive code sandbox** where users fill in real JavaScript code blanks
- A **live audio waveform** visualizer powered by the user's own microphone
- A **drag-and-drop challenge** to test knowledge

---

## The Onboarding Experience

The app opens with a three-step onboarding flow:

### Step 1 — Name Introduction (Voice or Text)

The landing page greets the user with a time-aware message (*"Good morning"*, *"Good afternoon"*, or *"Good evening"*) and the app title. From here, the user can introduce themselves in two ways:

**Voice-first approach:**
- The user taps a large **microphone button** and says **"Hey Craft"** (the app's wake word)
- The app detects the wake word using pattern matching and then asks *"Let's have your name"* via spoken audio
- A subtle **"bloop" notification sound** plays (generated via the Web Audio API) to signal the app is listening
- The user speaks their name, and the app parses it from natural speech patterns such as *"My name is David"*, *"I'm Sarah"*, *"Call me Alex"*, etc.
- The app then asks for **spoken confirmation** — *"Did you say David?"* — which the user can confirm by saying *"Yes"* or reject by saying *"No"*
- Confirmation can also be given via on-screen **"Yes, that's me"** and **"Try again"** buttons
- After 3 failed voice attempts, the app gracefully falls back to typing

**Text fallback:**
- Below the voice interaction area, a text input field lets the user type their name and click **Continue**

The voice interaction includes a **live transcript display** that shows what the app is hearing in real-time and a **"Guide Speaking"** badge that appears when the app is using TTS to talk.

### Step 2 — Voice Guide Selection

After the name is captured, the user is presented with a **2×2 grid of four voice guides** to choose from. Each guide card shows:

- The guide's name and subtitle
- A **"Listen" button** to audition the guide's voice before committing
- The guide's **pitch** and **rate** parameters
- A colored accent and icon

When a guide is selected, the app creates the user in the database, speaks a personalized welcome greeting in that guide's voice, and transitions to the Learning Hub.

### Step 3 — Welcome Transition

A brief animated welcome screen appears with the message *"Welcome, [Name]!"* and visual wave bars while the guide speaks the welcome greeting. Once the speech finishes, the app automatically navigates to the Hub.

---

## The Four Voice Guides

Each guide has a distinct personality defined by a unique combination of **pitch**, **rate**, browser voice selection, and visual styling:

| Guide | Personality | Pitch | Rate | Visual Accent |
|-------|------------|-------|------|---------------|
| **Echo** | Female Robot | 1.4 (high) | 1.2 (fast) | Purple–Pink gradient |
| **Spark** | Male Robot | 0.6 (deep) | 0.9 (slow) | Cyan–Blue gradient |
| **Dr. Bunsen** | Eccentric Scientist | 1.2 (moderately high) | 1.1 (slightly fast) | Emerald–Teal gradient |
| **Human Guide** | Natural Human (Arthur/Ada) | 1.0 (natural) | 1.0 (natural) | Amber–Orange gradient |

The voice system works by using the browser's built-in **SpeechSynthesis API**. Each guide has a smart voice-matching algorithm that searches through the device's available voices for the best fit — for example, Echo looks for female-named voices like "Samantha" or "Karen", while Spark looks for male-named voices like "Daniel" or "David". Pitch and rate parameters are then applied on top for each persona's character.

The guides speak throughout the entire experience: during onboarding, when entering a learning mode, when responding to user questions, and on individual message replay.

---

## The Speech AI Hub

After onboarding, the user lands at the **Speech AI Hub** — the main navigation screen. It displays:

- A **personalized header** showing the user's name and their chosen guide
- Two organized columns of learning modes:
  - **Left column: Speech-to-Text (STT)** — *"How machines hear and understand"*
  - **Right column: Text-to-Speech (TTS)** — *"How machines speak and express"*

Each mode is displayed as a clickable card with its number, name, description, and a color-coded icon. Clicking a mode opens its full learning page.

---

## The 10 Learning Modes

### Speech-to-Text (STT) Modes

| # | Mode | What It Teaches |
|---|------|----------------|
| 1 | **Keyword Spotter** | How AI detects specific wake words and commands from continuous audio streams. Pipeline: Microphone Capture → Feature Extraction (MFCC) → Keyword Model Matching → Command Trigger |
| 2 | **Streaming Scribe** | Real-time transcription, teaching how interim and final results differ. Pipeline: Audio Stream Input → Voice Activity Detection → Acoustic Model → Language Model → Text Output |
| 3 | **Multilingual Translator** | How the recognition engine adapts to different languages and accents. Pipeline: Multilingual Audio Input → Language Detection → Language-Specific Acoustic Model → Cross-Language Mapping → Translated Text |
| 4 | **Sound Filter** | How noise filters, gain controls, and audio preprocessing prepare raw sound for recognition. Pipeline: Raw Audio Signal → Noise Gate/Filter → Gain Normalization → Band-Pass Filter → Clean Audio Output |
| 5 | **Phonetic Builder** | How speech is broken into phonemes — the smallest units of sound. Pipeline: Speech Waveform → Spectrogram Generation → Phoneme Segmentation → Phoneme Classification → Word Assembly |

### Text-to-Speech (TTS) Modes

| # | Mode | What It Teaches |
|---|------|----------------|
| 6 | **Robot Voice** | Creating robotic speech patterns by adjusting pitch, rate, and volume. Pipeline: Text Input → Text Normalization → Prosody Generation → Waveform Synthesis → Audio Output |
| 7 | **Neural Expresser** | How neural TTS adds emotion and expressiveness through advanced prosody controls. Pipeline: Text Analysis → Emotion Detection → Neural Prosody Model → Mel Spectrogram → Expressive Audio |
| 8 | **Vocoder Synthesizer** | How vocoders transform spectrograms back into audible waveforms. Pipeline: Mel Spectrogram Input → Vocoder Processing → Phase Reconstruction → Waveform Generation → Speaker Output |
| 9 | **Voice Cloner** | The concept of voice cloning — how AI replicates a specific speaker's voice. Pipeline: Voice Sample Recording → Speaker Embedding Extraction → Voice Feature Mapping → Synthesis with Cloned Profile → Cloned Voice Output |
| 10 | **Style Controller** | Mastering speech styles (whisper, shout, question) by controlling synthesis parameters dynamically. Pipeline: Style Selection → Parameter Adjustment → Text Processing → Styled Synthesis → Expressive Output |

---

## The Interactive Learning Page

Each learning mode opens a full-screen **split-panel layout**:

### Left Panel — Chat Sandbox

- A **guide avatar header** showing the selected guide's name, subtitle, and a visual speaking indicator (pulsing ring when active)
- A **Replay button** to hear the guide's last message again
- A scrolling **chat interface** where:
  - The guide introduces the mode and explains the concepts
  - The user can type messages or questions
  - The user can speak into the mic to ask questions (speech-to-text input)
  - The guide responds with contextual explanations and encouragement
  - Every guide message has an individual **"Listen" button** to replay that specific message via TTS
- A **message input bar** at the bottom with:
  - A **microphone toggle** for voice input
  - A text field for typing
  - A **send button**

When the user activates the **"Start Challenge"** button in the header, the left panel switches to the **Challenge Panel** (described below).

### Right Panel — Inspector Tabs

Three tabs provide different perspectives on the mode's technology:

#### 1. Pipeline Map Tab
An animated, vertically-flowing **step-by-step visualization** of the processing pipeline for the current mode. Each step is displayed as a numbered node with connector lines. The active node cycles automatically every 3 seconds, highlighting which stage is "currently processing" with a colored glow and label.

#### 2. Code Sandbox Tab
An **interactive fill-in-the-blank code editor** that teaches real JavaScript/Web Audio API code. Features include:

- A **token tray** of shuffled answer options at the top that can be **dragged** to blank spots in the code or **clicked** to auto-fill the next empty blank
- An interactive **code block** where blanks are shown as styled drop zones with placeholder text like *"Blank 1 (Drop here)"*
- Filled blanks can be **removed** by clicking an X button
- A **progress counter** showing how many blanks are filled (e.g., "2/3 Filled")
- A **"Verify Code"** button to check answers
- Visual feedback: correct blanks turn **green**, incorrect turn **red** with the expected answer shown
- A **hints section** at the bottom with a contextual hint for each blank
- **Confetti celebration** when all blanks are filled correctly

Each of the 10 modes has a unique code challenge with relevant JavaScript code (Web Speech API, Web Audio API, MediaRecorder API, etc.).

#### 3. Waveform Tab
A **real-time audio frequency visualizer** powered by the user's microphone:

- Clicking **"Start Mic"** activates the microphone and begins drawing a colorful **frequency bar visualization** on an HTML canvas
- The bars are rendered with a dynamic HSL color gradient from cyan to purple, with a subtle mirror reflection effect at the top
- The visualization updates in real-time at the browser's animation frame rate
- The canvas automatically resizes using a ResizeObserver for responsiveness
- Clicking **"Stop"** deactivates the microphone and clears the canvas

When the mic is inactive, a subtle animated waveform placeholder is displayed.

---

## The Challenge System

### Pipeline Challenge (Drag-and-Drop)

Accessed by clicking the **"🎮 Start Challenge"** button on any learning page:

- The pipeline steps for the current mode are **shuffled randomly**
- The user must **drag and drop** them into the correct order (first to last)
- Clicking **"Check Order"** verifies the sequence:
  - Correct items turn **green** with a checkmark
  - Incorrect items turn **red** with an arrow showing the correct position number
- On success, a **confetti explosion** fires across the screen and a celebration card appears showing the mode name and number of attempts
- A **"Shuffle" button** randomizes the order again for a fresh attempt
- An **attempts counter** tracks how many times the user has checked

### Code Challenge (Fill-in-the-Blank)

Integrated into the Code Sandbox tab (described above). Uses a drag-and-drop or click-to-fill mechanic with 3 blanks per mode.

---

## Data Tracking & Persistence

The app uses a local **SQLite** database with three tables:

### Users
Stores the user's name, chosen guide persona, and creation timestamp.

### Speech Logs
Records every chat interaction within learning modes — both user inputs and guide responses — tagged with the mode type (STT/TTS) and mode name.

### Challenge Progress
Tracks challenge attempts for each user per mode, including the challenge type (DRAG_DROP), status (IN_PROGRESS / SUCCESS), number of attempts, and completion timestamp.

---

## Admin Dashboard

Accessible at `/admin`, a server-rendered dashboard provides a real-time view of all game activity:

### Statistics Overview
Four stat cards displayed in a row:
- **Total Users** — number of registered users
- **Speech Logs** — total chat interactions across all users
- **Challenges** — total challenge attempts
- **Success Rate** — percentage of challenges completed successfully

### Guide Distribution Chart
A horizontal bar chart showing how many users chose each voice guide (Echo, Spark, Dr. Bunsen, Human Guide), with persona-specific color coding.

### Mode Activity Chart
A horizontal bar chart showing which learning modes have the most interactions, using a purple-to-cyan gradient.

### Recent Speech Logs
A chronological table of the latest 30 speech interactions showing: timestamp, user name, mode name, type (STT/TTS badge), and content preview.

### Active Users Table
A comprehensive table listing all registered users with: name, guide persona (color-coded badge), join date, total interactions count, and challenge success ratio.

---

## Visual Design

The app features a **dark glassmorphism** aesthetic:

- **Dark navy background** (`#020617`) with floating ambient **gradient blobs** (purple, cyan, emerald) that slowly animate for a living, atmospheric feel
- **Glass-card components** with frosted glass effects (backdrop blur), subtle borders, and layered shadows
- **Gradient accents** throughout — buttons, headings, and highlights use purple-to-cyan gradients
- **Micro-animations** including slide-ups, fade-ins, pulsing indicators, wave bars, and confetti celebrations
- **Typography** uses the Geist font family (sans and mono variants)
- **Responsive design** adapting from mobile to desktop layouts

---

## Voice & Audio System Summary

The app uses three core browser APIs for its audio features:

1. **SpeechRecognition (Web Speech API)** — for listening to the user's voice during onboarding and in learning mode chat. Handles wake word detection, name extraction, and conversational input. Includes robust error handling for microphone permission issues, network errors, and browser compatibility.

2. **SpeechSynthesis (Web Speech API)** — for the guide's spoken voice output. Each guide has tailored pitch, rate, and voice matching. Includes workarounds for Chrome/Safari garbage collection of utterances and audio context suspension issues.

3. **Web Audio API (AudioContext, AnalyserNode)** — powers the real-time waveform visualizer and the onboarding "bloop" sound effect. Used in the Sound Filter and Phonetic Builder code challenges to teach audio processing concepts.

---

## App Flow Summary

```
Landing Page (Onboarding)
  ├── Voice intro: "Hey Craft" wake word → name capture → confirmation
  ├── Text intro: type name → Continue
  │
  ├── Choose Voice Guide (Echo / Spark / Dr. Bunsen / Human Guide)
  │     └── Preview each guide's voice before selecting
  │
  └── Welcome transition → Auto-navigate to Hub

Hub Page
  ├── STT Modes (1–5): Keyword Spotter, Streaming Scribe, Multilingual Translator, Sound Filter, Phonetic Builder
  └── TTS Modes (6–10): Robot Voice, Neural Expresser, Vocoder Synthesizer, Voice Cloner, Style Controller

Learning Page (per mode)
  ├── Left: Chat with Guide (voice or text) ←→ Challenge Panel (drag-and-drop)
  └── Right: Pipeline Map | Code Sandbox (fill-in-the-blank) | Audio Waveform

Admin Dashboard (/admin)
  ├── Stats overview (users, logs, challenges, success rate)
  ├── Guide & mode distribution charts
  ├── Recent speech logs table
  └── Active users table
```
