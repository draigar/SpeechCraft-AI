const pptxgen = require("pptxgenjs");
const path = require("path");

async function generateMasterclassPPTX() {
  const pptx = new pptxgen();

  // 16:9 Widescreen
  pptx.layout = "LAYOUT_16x9";
  pptx.author = "GC SpeechCraft AI";
  pptx.company = "GC Projects";
  pptx.subject = "Speech AI Masterclass for Creators & Coders (Ages 13-19)";
  pptx.title = "GC SpeechCraft AI — Masterclass Presentation";

  // Color Palette Constants
  const BG_COLOR = "090D1A";       // Deep Navy
  const CARD_BG = "141C33";        // Elevated Glass Card
  const CARD_BORDER = "283556";    // Subtle Border
  const TEXT_WHITE = "FFFFFF";
  const TEXT_MUTED = "94A3B8";     // Slate 400
  const TEXT_ACCENT = "E2E8F0";
  const PURPLE = "A855F7";
  const CYAN = "38BDF8";
  const EMERALD = "10B981";
  const PINK = "F43F5E";
  const AMBER = "F59E0B";
  const BLUE = "3B82F6";

  // Helper: Slide Master / Background
  function applySlideBase(slide, tag, title, subtitle) {
    slide.background = { color: BG_COLOR };

    // Ambient glow top accent bar
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: "100%",
      h: 0.08,
      fill: { color: PURPLE },
    });

    // Tag Pill
    if (tag) {
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.8,
        y: 0.35,
        w: 3.2,
        h: 0.32,
        rectRadius: 0.15,
        fill: { color: "1E1B4B" },
        line: { color: PURPLE, width: 1 },
      });
      slide.addText(tag, {
        x: 0.8,
        y: 0.35,
        w: 3.2,
        h: 0.32,
        color: "C084FC",
        fontSize: 10,
        bold: true,
        align: "center",
        valign: "middle",
      });
    }

    // Title
    if (title) {
      slide.addText(title, {
        x: 0.8,
        y: 0.75,
        w: 11.5,
        h: 0.6,
        color: TEXT_WHITE,
        fontSize: 24,
        bold: true,
      });
    }

    // Subtitle
    if (subtitle) {
      slide.addText(subtitle, {
        x: 0.8,
        y: 1.3,
        w: 11.5,
        h: 0.4,
        color: TEXT_MUTED,
        fontSize: 13,
      });
    }

    // Footer Branding
    slide.addText("GC SpeechCraft AI • Masterclass Series (Ages 13–19)", {
      x: 0.8,
      y: 7.0,
      w: 8.0,
      h: 0.3,
      color: "475569",
      fontSize: 9,
    });
  }

  // ─────────────────────────────────────────────────────────────────────────
  // SLIDE 1: Title Slide
  // ─────────────────────────────────────────────────────────────────────────
  {
    const slide = pptx.addSlide();
    slide.background = { color: BG_COLOR };

    slide.addShape(pptx.ShapeType.roundRect, {
      x: 3.8,
      y: 1.2,
      w: 5.7,
      h: 0.4,
      rectRadius: 0.2,
      fill: { color: "1E1B4B" },
      line: { color: PURPLE, width: 1 },
    });
    slide.addText("✨ INTERACTIVE WORKSHOP FOR CREATORS & CODERS", {
      x: 3.8,
      y: 1.2,
      w: 5.7,
      h: 0.4,
      color: "C084FC",
      fontSize: 10,
      bold: true,
      align: "center",
      valign: "middle",
    });

    slide.addText("How Machines\nHear & Speak", {
      x: 1.5,
      y: 1.8,
      w: 10.3,
      h: 1.8,
      color: TEXT_WHITE,
      fontSize: 48,
      bold: true,
      align: "center",
    });

    slide.addText("The Secret Code, Science, and Pipelines Behind Speech AI", {
      x: 1.5,
      y: 3.8,
      w: 10.3,
      h: 0.5,
      color: CYAN,
      fontSize: 18,
      bold: true,
      align: "center",
    });

    slide.addText(
      "From raw sound waves to neural voice cloning — discover the exact algorithms powering GC SpeechCraft AI.",
      {
        x: 2.5,
        y: 4.4,
        w: 8.3,
        h: 0.6,
        color: TEXT_MUTED,
        fontSize: 13,
        align: "center",
      }
    );

    // 4 feature cards
    const features = [
      { t: "10 AI Modes", d: "STT & TTS Pipelines", c: PURPLE },
      { t: "4 Voice Guides", d: "Unique AI Personas", c: CYAN },
      { t: "Native Web APIs", d: "100% Free Browser Code", c: EMERALD },
      { t: "Build What's Next", d: "NPCs, Bots & Clones", c: PINK },
    ];

    features.forEach((f, i) => {
      const xPos = 1.0 + i * 2.85;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: 5.3,
        w: 2.65,
        h: 1.3,
        rectRadius: 0.15,
        fill: { color: CARD_BG },
        line: { color: CARD_BORDER, width: 1 },
      });
      slide.addText(f.t, {
        x: xPos + 0.15,
        y: 5.45,
        w: 2.35,
        h: 0.35,
        color: f.c,
        fontSize: 13,
        bold: true,
      });
      slide.addText(f.d, {
        x: xPos + 0.15,
        y: 5.85,
        w: 2.35,
        h: 0.5,
        color: TEXT_MUTED,
        fontSize: 11,
      });
    });

    slide.addNotes(
      "Welcome everyone! Today we are exploring the secret science of Speech AI: how voice assistants wake up when you speak, how game characters talk with emotion, and how we built this entire gamified web app using JavaScript and modern AI principles."
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // SLIDE 2: What is AI Demystified
  // ─────────────────────────────────────────────────────────────────────────
  {
    const slide = pptx.addSlide();
    applySlideBase(
      slide,
      "THE FOUNDATION",
      "What is AI (Demystified)?",
      "It's Not Magic — It's Math, Patterns, and Code"
    );

    // Left: Traditional Programming
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 1.9,
      w: 5.6,
      h: 4.8,
      rectRadius: 0.15,
      fill: { color: CARD_BG },
      line: { color: CARD_BORDER, width: 1 },
    });
    slide.addText("Traditional Programming", {
      x: 1.1,
      y: 2.1,
      w: 5.0,
      h: 0.4,
      color: TEXT_WHITE,
      fontSize: 18,
      bold: true,
    });
    slide.addText("Explicit IF / THEN Rules Written by Humans", {
      x: 1.1,
      y: 2.5,
      w: 5.0,
      h: 0.3,
      color: AMBER,
      fontSize: 11,
    });
    slide.addText(
      "• Programmer writes every single case manually.\n• Cannot handle infinite human accents, background noise, or voice variations.\n• Crashes or fails on unexpected slang or phrases.",
      {
        x: 1.1,
        y: 2.9,
        w: 5.0,
        h: 1.5,
        color: TEXT_ACCENT,
        fontSize: 12,
        lineSpacing: 18,
      }
    );

    // Code block container
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 1.1,
      y: 4.6,
      w: 5.0,
      h: 1.8,
      rectRadius: 0.1,
      fill: { color: "060A14" },
      line: { color: "1E293B", width: 1 },
    });
    slide.addText(
      "function isGreeting(word) {\n  if (word === 'hello' || word === 'hi') {\n    return true;\n  }\n  return false; // Fails on 'yo', 'sup'!\n}",
      {
        x: 1.25,
        y: 4.7,
        w: 4.7,
        h: 1.6,
        color: "93C5FD",
        fontFace: "Courier New",
        fontSize: 10,
      }
    );

    // Right: Machine Learning / AI
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 6.8,
      y: 1.9,
      w: 5.6,
      h: 4.8,
      rectRadius: 0.15,
      fill: { color: "0F1E36" },
      line: { color: CYAN, width: 1.5 },
    });
    slide.addText("Artificial Intelligence & ML", {
      x: 7.1,
      y: 2.1,
      w: 5.0,
      h: 0.4,
      color: CYAN,
      fontSize: 18,
      bold: true,
    });
    slide.addText("Statistical Neural Pattern Recognition", {
      x: 7.1,
      y: 2.5,
      w: 5.0,
      h: 0.3,
      color: EMERALD,
      fontSize: 11,
    });
    slide.addText(
      "• Trained on 50,000+ hours of human speech data.\n• Learns mathematical probabilities rather than rigid rules.\n• Adaptive: Understands whispers, fast talkers, accents, and noisy rooms.",
      {
        x: 7.1,
        y: 2.9,
        w: 5.0,
        h: 1.5,
        color: TEXT_ACCENT,
        fontSize: 12,
        lineSpacing: 18,
      }
    );

    // Probability block container
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 7.1,
      y: 4.6,
      w: 5.0,
      h: 1.8,
      rectRadius: 0.1,
      fill: { color: "060A14" },
      line: { color: "1E293B", width: 1 },
    });
    slide.addText(
      "Input: [Sound Wave Spectrogram]\n➔ Neural Classifier Probabilities:\n   • 'Hello'  ➔ 96.4% Confidence (WINNER)\n   • 'Yellow' ➔ 3.1%\n   • 'Jello'  ➔ 0.5%",
      {
        x: 7.25,
        y: 4.7,
        w: 4.7,
        h: 1.6,
        color: "6EE7B7",
        fontFace: "Courier New",
        fontSize: 10,
      }
    );

    slide.addNotes(
      "A lot of movies make AI look like a magical sentient brain. In reality, AI is just pattern recognition at superhuman scale. Traditional programming is telling a computer step-by-step rules. AI is feeding millions of examples to an algorithm so it learns the rules itself!"
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // SLIDE 3: How We Built This Game (Tech Stack)
  // ─────────────────────────────────────────────────────────────────────────
  {
    const slide = pptx.addSlide();
    applySlideBase(
      slide,
      "THE TECH STACK",
      "How We Built This Game",
      "Full-Stack Web Architecture of GC SpeechCraft AI"
    );

    const techGrid = [
      { t: "Next.js & React", d: "High-speed UI transitions, server routing, and reactive state management.", c: PURPLE },
      { t: "TypeScript", d: "Strict type safety for audio pipelines, code blanks, and user personas.", c: BLUE },
      { t: "Tailwind CSS & Glass", d: "Cyberpunk aesthetic, backdrop blurs, glow effects, and responsive layout.", c: CYAN },
      { t: "Web Speech API", d: "Native browser engines for SpeechRecognition (STT) and SpeechSynthesis (TTS).", c: EMERALD },
      { t: "Web Audio API", d: "Real-time FFT audio visualizer canvas, biquad filters, and DSP pipelines.", c: AMBER },
      { t: "SQLite & Prisma", d: "Lightweight local persistence for user profiles, speech logs, and challenge scores.", c: PINK },
    ];

    techGrid.forEach((item, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const xPos = 0.8 + col * 3.9;
      const yPos = 1.9 + row * 2.3;

      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: yPos,
        w: 3.65,
        h: 2.05,
        rectRadius: 0.15,
        fill: { color: CARD_BG },
        line: { color: CARD_BORDER, width: 1 },
      });
      slide.addText(item.t, {
        x: xPos + 0.2,
        y: yPos + 0.2,
        w: 3.25,
        h: 0.35,
        color: item.c,
        fontSize: 14,
        bold: true,
      });
      slide.addText(item.d, {
        x: xPos + 0.2,
        y: yPos + 0.65,
        w: 3.25,
        h: 1.2,
        color: TEXT_ACCENT,
        fontSize: 11,
      });
    });

    slide.addNotes(
      "Here is the blueprint of GC SpeechCraft AI. We built this using modern industry tech: Next.js and React for the frontend, Tailwind CSS for the cyberpunk glassmorphism UI, TypeScript for rock-solid code, and the native Web Speech and Web Audio APIs built right into web browsers!"
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // SLIDE 4: Two Superpowers (STT vs TTS)
  // ─────────────────────────────────────────────────────────────────────────
  {
    const slide = pptx.addSlide();
    applySlideBase(
      slide,
      "THE DUAL ENGINE",
      "The Two Superpowers of Speech AI",
      "Speech-to-Text (Hearing) vs Text-to-Speech (Speaking)"
    );

    // STT Card
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 1.9,
      w: 5.6,
      h: 4.8,
      rectRadius: 0.15,
      fill: { color: "1E1B4B" },
      line: { color: PURPLE, width: 1.5 },
    });
    slide.addText("STT: Speech-to-Text 👂", {
      x: 1.1,
      y: 2.1,
      w: 5.0,
      h: 0.4,
      color: PURPLE,
      fontSize: 20,
      bold: true,
    });
    slide.addText("THE MACHINE'S EARS • Modes 1 to 5", {
      x: 1.1,
      y: 2.5,
      w: 5.0,
      h: 0.3,
      color: "D8B4FE",
      fontSize: 11,
      bold: true,
    });
    slide.addText(
      "• Converts continuous analog sound pressure into digital text.\n• Slices audio into 16,000 samples/sec (16kHz).\n• Extracts spectral features (MFCC) to identify phonemes.\n• Uses language models to infer proper grammar & spelling.\n\nExamples: Wake words, voice typing, live subtitles.",
      {
        x: 1.1,
        y: 2.9,
        w: 5.0,
        h: 3.5,
        color: TEXT_WHITE,
        fontSize: 12,
        lineSpacing: 18,
      }
    );

    // TTS Card
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 6.8,
      y: 1.9,
      w: 5.6,
      h: 4.8,
      rectRadius: 0.15,
      fill: { color: "0F1E36" },
      line: { color: CYAN, width: 1.5 },
    });
    slide.addText("TTS: Text-to-Speech 🗣️", {
      x: 7.1,
      y: 2.1,
      w: 5.0,
      h: 0.4,
      color: CYAN,
      fontSize: 20,
      bold: true,
    });
    slide.addText("THE MACHINE'S VOCAL CORDS • Modes 6 to 10", {
      x: 7.1,
      y: 2.5,
      w: 5.0,
      h: 0.3,
      color: "7DD3FC",
      fontSize: 11,
      bold: true,
    });
    slide.addText(
      "• Converts digital text strings into audible sound waves.\n• Normalizes numbers, abbreviations & dates ($5 ➔ five dollars).\n• Predicts prosody (pitch modulation, rhythm, stress).\n• Synthesizes waveforms using neural vocoders (HiFi-GAN).\n\nExamples: GPS navigation, video game NPCs, audiobooks.",
      {
        x: 7.1,
        y: 2.9,
        w: 5.0,
        h: 3.5,
        color: TEXT_WHITE,
        fontSize: 12,
        lineSpacing: 18,
      }
    );

    slide.addNotes(
      "Every speech system has two fundamental superpowers. First is STT: Speech-to-Text, which acts like the machine's ears. Second is TTS: Text-to-Speech, which acts like the machine's vocal cords. Let's see how they work together."
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // SLIDE 5: The 4 AI Voice Guides
  // ─────────────────────────────────────────────────────────────────────────
  {
    const slide = pptx.addSlide();
    applySlideBase(
      slide,
      "VOICE PERSONAS",
      "Meet the 4 AI Voice Guides",
      "Modulating Personality via Pitch, Speed Rate, and Voice Profiles"
    );

    const guides = [
      { name: "Echo", role: "Female Robot", pitch: "1.4x (High)", rate: "1.2x (Fast)", color: PURPLE, bg: "1E1B4B" },
      { name: "Spark", role: "Male Robot", pitch: "0.6x (Deep)", rate: "0.9x (Slow)", color: CYAN, bg: "0F1E36" },
      { name: "Dr. Bunsen", role: "Eccentric Scientist", pitch: "1.2x (High)", rate: "1.1x (Quick)", color: EMERALD, bg: "062C1E" },
      { name: "Human Guide", role: "Arthur / Ada", pitch: "1.0x (Natural)", rate: "1.0x (Natural)", color: AMBER, bg: "382305" },
    ];

    guides.forEach((g, i) => {
      const xPos = 0.8 + i * 2.9;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: 1.9,
        w: 2.7,
        h: 4.8,
        rectRadius: 0.15,
        fill: { color: g.bg },
        line: { color: g.color, width: 1.5 },
      });
      slide.addText(g.name, {
        x: xPos + 0.15,
        y: 2.1,
        w: 2.4,
        h: 0.4,
        color: g.color,
        fontSize: 20,
        bold: true,
      });
      slide.addText(g.role, {
        x: xPos + 0.15,
        y: 2.5,
        w: 2.4,
        h: 0.3,
        color: TEXT_WHITE,
        fontSize: 12,
      });

      slide.addText(
        `\n\nPitch Parameter:\n${g.pitch}\n\nSpeed Rate:\n${g.rate}\n\nAcoustic Profile:\nCustom browser voice synthesis targeting distinct vocal formants.`,
        {
          x: xPos + 0.15,
          y: 2.9,
          w: 2.4,
          h: 3.5,
          color: TEXT_ACCENT,
          fontSize: 11,
          lineSpacing: 16,
        }
      );
    });

    slide.addNotes(
      "In our app, users can pick one of four distinct AI guides. Each persona has custom pitch, speed rate, and voice characteristics. Pitch controls fundamental vocal frequency, while rate controls syllable speed!"
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // SLIDE 6: STT Architecture Deep Dive
  // ─────────────────────────────────────────────────────────────────────────
  {
    const slide = pptx.addSlide();
    applySlideBase(
      slide,
      "STT ARCHITECTURE",
      "Speech-to-Text (STT) Deep Dive",
      "How Physical Sound Waves in Air Become Digital Letters on Screen"
    );

    const stages = [
      { step: "1. Analog Wave", desc: "Vocal cords vibrate air molecules into continuous pressure waves.", c: PURPLE },
      { step: "2. ADC Sampling", desc: "Microphone samples electrical voltage 16,000 times/sec (16kHz).", c: CYAN },
      { step: "3. Spectrogram (FFT)", desc: "Fast Fourier Transform turns raw waves into 2D frequency heatmaps.", c: EMERALD },
      { step: "4. Neural Decoding", desc: "Acoustic + Language models predict phonemes and assemble words.", c: PINK },
    ];

    stages.forEach((s, i) => {
      const xPos = 0.8 + i * 2.9;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: 1.9,
        w: 2.7,
        h: 2.6,
        rectRadius: 0.15,
        fill: { color: CARD_BG },
        line: { color: s.c, width: 1.5 },
      });
      slide.addText(s.step, {
        x: xPos + 0.15,
        y: 2.1,
        w: 2.4,
        h: 0.35,
        color: s.c,
        fontSize: 13,
        bold: true,
      });
      slide.addText(s.desc, {
        x: xPos + 0.15,
        y: 2.55,
        w: 2.4,
        h: 1.8,
        color: TEXT_ACCENT,
        fontSize: 11,
      });
    });

    // Summary box for the 5 modes
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 4.8,
      w: 11.6,
      h: 1.9,
      rectRadius: 0.15,
      fill: { color: "141C33" },
      line: { color: CARD_BORDER, width: 1 },
    });
    slide.addText("The 5 Hands-On STT Modes in GC SpeechCraft AI:", {
      x: 1.1,
      y: 5.0,
      w: 11.0,
      h: 0.35,
      color: PURPLE,
      fontSize: 13,
      bold: true,
    });
    slide.addText(
      "Mode 1: Keyword Spotter (Wake words)  •  Mode 2: Streaming Scribe (Real-time interim vs final)\nMode 3: Multilingual Translator (Global accents)  •  Mode 4: Sound Filter (DSP noise gate & biquad)\nMode 5: Phonetic Builder (44 phonemes & FFT spectrogram analysis)",
      {
        x: 1.1,
        y: 5.4,
        w: 11.0,
        h: 1.1,
        color: TEXT_WHITE,
        fontSize: 11,
        lineSpacing: 18,
      }
    );

    slide.addNotes(
      "Let's enter the Speech-to-Text realm! Human speech travels as continuous analog air pressure waves. A computer slices sound into 16,000 samples every second, converts frequencies to spectrograms, and matches them with neural acoustic models."
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // SLIDES 7–11: STT Modes 1 to 5
  // ─────────────────────────────────────────────────────────────────────────
  const sttModesData = [
    {
      num: 1,
      name: "Keyword Spotter",
      subtitle: "Wake Words ('Hey Craft') & Low-Power Feature Extraction",
      color: PURPLE,
      nodes: [
        { title: "1. Microphone Capture", desc: "Samples live hardware audio buffer continuously at 16kHz." },
        { title: "2. Feature Extraction (MFCC)", desc: "Extracts Mel-Frequency Cepstral Coefficients every 10ms." },
        { title: "3. Keyword Model Matching", desc: "Convolutional Neural Network outputs wake word probability." },
        { title: "4. Command Trigger", desc: "Fires wake-word event listener when score exceeds 0.85 threshold." },
      ],
      code: "const recognition = new webkitSpeechRecognition();\nrecognition.continuous = true;\nrecognition.onresult = (event) => {\n  const text = event.results[0][0].transcript.toLowerCase();\n  if (text.includes('hey craft')) {\n    console.log('⚡ Wake Word Triggered!');\n  }\n};\nrecognition.start();",
    },
    {
      num: 2,
      name: "Streaming Scribe",
      subtitle: "Real-Time Voice Typing: Interim Guesses vs Finalized Output",
      color: CYAN,
      nodes: [
        { title: "1. Audio Stream Input", desc: "Streams audio chunks into circular memory buffer." },
        { title: "2. Voice Activity Detection", desc: "Differentiates voice from silence to optimize compute." },
        { title: "3. Acoustic Model", desc: "Outputs fast interim guesses while the speaker is talking." },
        { title: "4. Language Model & Output", desc: "Settles punctuation & homophones ('there' vs 'their') on pause." },
      ],
      code: "const recognition = new webkitSpeechRecognition();\nrecognition.interimResults = true; // Stream instant guesses\nrecognition.onresult = (event) => {\n  for (let i = event.resultIndex; i < event.results.length; i++) {\n    if (event.results[i].isFinal) {\n      console.log('✅ Final Text:', event.results[i][0].transcript);\n    } else {\n      console.log('⏳ Interim:', event.results[i][0].transcript);\n    }\n  }\n};",
    },
    {
      num: 3,
      name: "Multilingual Translator",
      subtitle: "Adapting Across International Languages, Dialects & Accents",
      color: PINK,
      nodes: [
        { title: "1. Multilingual Audio Input", desc: "Captures international speech patterns and accents." },
        { title: "2. Language Detection", desc: "Classifies language acoustic signature (e.g. Spanish vs French)." },
        { title: "3. Language Acoustic Model", desc: "Swaps in phonemic inventory for target language." },
        { title: "4. Cross-Language Mapping", desc: "Maps phonemes to localized vocabulary & orthography." },
      ],
      code: "const recognition = new webkitSpeechRecognition();\nrecognition.lang = 'es-ES'; // Spanish (Spain)\n// Can be 'fr-FR', 'ja-JP', 'yo-NG', etc.\nrecognition.onresult = (event) => {\n  const text = event.results[0][0].transcript;\n  console.log('Detected Spanish Speech:', text);\n};",
    },
    {
      num: 4,
      name: "Sound Filter",
      subtitle: "Cleaning Dirty Audio: Noise Gates, Gain Normalization & DSP",
      color: AMBER,
      nodes: [
        { title: "1. Raw Audio Signal", desc: "Unfiltered microphone stream with background AC & room hum." },
        { title: "2. Noise Gate / Filter", desc: "Mutes sound below threshold dB to eliminate room hiss." },
        { title: "3. Gain Normalization", desc: "Auto-boosts quiet voices and dampens loud shouts." },
        { title: "4. Band-Pass Biquad Filter", desc: "Isolates human vocal frequencies (300Hz–3400Hz) cleanly." },
      ],
      code: "const audioCtx = new AudioContext();\nconst source = audioCtx.createMediaStreamSource(stream);\nconst filter = audioCtx.createBiquadFilter();\nfilter.type = 'lowpass'; // Cut high hiss\nfilter.frequency.value = 3000;\nsource.connect(filter);\nfilter.connect(audioCtx.destination);",
    },
    {
      num: 5,
      name: "Phonetic Builder",
      subtitle: "Deconstructing Words into Phonemes: The 44 Atoms of Speech",
      color: EMERALD,
      nodes: [
        { title: "1. Speech Waveform", desc: "Raw time-domain amplitude vibration curve." },
        { title: "2. Spectrogram (FFT)", desc: "2048-point FFT converts sound wave into frequency heatmaps." },
        { title: "3. Phoneme Segmentation", desc: "Slices audio at acoustic boundaries." },
        { title: "4. Word Assembly", desc: "Matches /k/, /æ/, /t/ to construct the spelled word 'cat'." },
      ],
      code: "const analyser = audioCtx.createAnalyser();\nanalyser.fftSize = 2048; // 1024 frequency bins\nconst frequencyData = new Uint8Array(analyser.frequencyBinCount);\nanalyser.getByteFrequencyData(frequencyData);\n// Formant frequency spikes reveal individual vowel phonemes!",
    },
  ];

  sttModesData.forEach((m) => {
    const slide = pptx.addSlide();
    applySlideBase(slide, `STT MODE ${m.num} / 10`, `STT Mode ${m.num}: ${m.name}`, m.subtitle);

    // Left 4 Nodes
    m.nodes.forEach((node, i) => {
      const yPos = 1.9 + i * 1.2;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.8,
        y: yPos,
        w: 5.6,
        h: 1.05,
        rectRadius: 0.1,
        fill: { color: CARD_BG },
        line: { color: m.color, width: 1 },
      });
      slide.addText(node.title, {
        x: 0.95,
        y: yPos + 0.1,
        w: 5.3,
        h: 0.3,
        color: m.color,
        fontSize: 12,
        bold: true,
      });
      slide.addText(node.desc, {
        x: 0.95,
        y: yPos + 0.4,
        w: 5.3,
        h: 0.55,
        color: TEXT_ACCENT,
        fontSize: 10.5,
      });
    });

    // Right: Code Block
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 6.8,
      y: 1.9,
      w: 5.6,
      h: 4.8,
      rectRadius: 0.15,
      fill: { color: "060A14" },
      line: { color: m.color, width: 1.5 },
    });
    slide.addText("💻 Real JavaScript Implementation", {
      x: 7.1,
      y: 2.1,
      w: 5.0,
      h: 0.35,
      color: m.color,
      fontSize: 14,
      bold: true,
    });
    slide.addText(m.code, {
      x: 7.1,
      y: 2.6,
      w: 5.0,
      h: 3.9,
      color: "93C5FD",
      fontFace: "Courier New",
      fontSize: 10,
    });

    slide.addNotes(
      `In Mode ${m.num} (${m.name}), students learn ${m.subtitle}. Notice how each node in the pipeline takes raw data, applies signal processing, and passes it forward!`
    );
  });

  // ─────────────────────────────────────────────────────────────────────────
  // SLIDE 12: TTS Architecture Deep Dive
  // ─────────────────────────────────────────────────────────────────────────
  {
    const slide = pptx.addSlide();
    applySlideBase(
      slide,
      "TTS ARCHITECTURE",
      "Text-to-Speech (TTS) Deep Dive",
      "How Computers Generate Natural Human Emotion & Voice"
    );

    const stages = [
      { step: "1. Text Normalization", desc: "Converts symbols & numbers ('Oct 24 at 3pm') into spoken words.", c: CYAN },
      { step: "2. Prosody Prediction", desc: "Predicts pitch contours, stress accents, rhythm, and pauses.", c: PURPLE },
      { step: "3. Mel Spectrogram", desc: "Generates 2D mathematical image representing frequency energy.", c: EMERALD },
      { step: "4. Neural Vocoder", desc: "Reconstructs phase data to create 24,000 sound samples/sec.", c: AMBER },
    ];

    stages.forEach((s, i) => {
      const xPos = 0.8 + i * 2.9;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: 1.9,
        w: 2.7,
        h: 2.6,
        rectRadius: 0.15,
        fill: { color: CARD_BG },
        line: { color: s.c, width: 1.5 },
      });
      slide.addText(s.step, {
        x: xPos + 0.15,
        y: 2.1,
        w: 2.4,
        h: 0.35,
        color: s.c,
        fontSize: 13,
        bold: true,
      });
      slide.addText(s.desc, {
        x: xPos + 0.15,
        y: 2.55,
        w: 2.4,
        h: 1.8,
        color: TEXT_ACCENT,
        fontSize: 11,
      });
    });

    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 4.8,
      w: 11.6,
      h: 1.9,
      rectRadius: 0.15,
      fill: { color: "141C33" },
      line: { color: CARD_BORDER, width: 1 },
    });
    slide.addText("The 5 Hands-On TTS Modes in GC SpeechCraft AI:", {
      x: 1.1,
      y: 5.0,
      w: 11.0,
      h: 0.35,
      color: CYAN,
      fontSize: 13,
      bold: true,
    });
    slide.addText(
      "Mode 6: Robot Voice (Monotone prosody & rate)  •  Mode 7: Neural Expresser (Emotional prosody)\nMode 8: Vocoder Synthesizer (Phase reconstruction)  •  Mode 9: Voice Cloner (Speaker embeddings)\nMode 10: Style Controller (Dynamic whispering, shouting & questioning styles)",
      {
        x: 1.1,
        y: 5.4,
        w: 11.0,
        h: 1.1,
        color: TEXT_WHITE,
        fontSize: 11,
        lineSpacing: 18,
      }
    );

    slide.addNotes(
      "Now let's flip to Text-to-Speech! Generating speech isn't just stringing pre-recorded robotic syllables together. Modern TTS uses neural models to understand grammar, emotion, prosody, and synthesizes continuous waveforms using neural vocoders."
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // SLIDES 13–17: TTS Modes 6 to 10
  // ─────────────────────────────────────────────────────────────────────────
  const ttsModesData = [
    {
      num: 6,
      name: "Robot Voice",
      subtitle: "Manipulating Monotone Prosody, Pitch & Mechanical Speed",
      color: BLUE,
      nodes: [
        { title: "1. Text Input", desc: "Raw text sentence provided by the user or script." },
        { title: "2. Text Normalization", desc: "Expands digits and acronyms into phonetic words." },
        { title: "3. Prosody Generation", desc: "Locks pitch to flat 0.5 monotone with rigid syllable timing." },
        { title: "4. Waveform Synthesis", desc: "Synthesizes square harmonic waves for robotic timbre." },
      ],
      code: "const utterance = new SpeechSynthesisUtterance('I am Spark.');\nutterance.pitch = 0.5; // Low flat pitch\nutterance.rate = 0.8;  // Deliberate mechanical cadence\nutterance.volume = 1.0;\nwindow.speechSynthesis.speak(utterance);",
    },
    {
      num: 7,
      name: "Neural Expresser",
      subtitle: "Injecting Emotion, Excitement & Empathy into AI Voices",
      color: PINK,
      nodes: [
        { title: "1. Text & Sentiment Analysis", desc: "Scans exclamation marks, emojis, and emotional context." },
        { title: "2. Emotion Detection", desc: "Predicts mood state: joyful, suspenseful, empathetic, or urgent." },
        { title: "3. Neural Prosody Model", desc: "Deep net predicts dynamic pitch curves across syllables." },
        { title: "4. Expressive Audio Output", desc: "Synthesizes rich, emotional human voice." },
      ],
      code: "const utterance = new SpeechSynthesisUtterance('We did it!');\nutterance.pitch = 1.6; // High pitch for excitement!\nutterance.rate = 1.3;  // Fast adrenaline tempo\nwindow.speechSynthesis.speak(utterance);",
    },
    {
      num: 8,
      name: "Vocoder Synthesizer",
      subtitle: "Phase Reconstruction: Turning Spectrogram Pictures into Sound",
      color: CYAN,
      nodes: [
        { title: "1. Mel Spectrogram Input", desc: "2D frequency heatmap matrix generated by neural network." },
        { title: "2. Vocoder Processing", desc: "Neural vocoder (HiFi-GAN) predicts acoustic phase alignment." },
        { title: "3. Phase Reconstruction", desc: "Solves missing phase coordinates mathematically." },
        { title: "4. Speaker Output", desc: "Vibrates physical speaker cone at 24,000 samples/sec." },
      ],
      code: "const audioCtx = new AudioContext();\nconst osc = audioCtx.createOscillator();\nosc.type = 'square'; // Rich harmonic spectra\nosc.frequency.setValueAtTime(440, audioCtx.currentTime); // 440Hz\nosc.connect(audioCtx.destination);\nosc.start();",
    },
    {
      num: 9,
      name: "Voice Cloner",
      subtitle: "Speaker Embeddings: How AI Clones a Voice in 3 Seconds",
      color: AMBER,
      nodes: [
        { title: "1. Voice Sample Recording", desc: "Records 3 seconds of speaker audio via microphone." },
        { title: "2. Speaker Embedding (512-D)", desc: "Deep neural net condenses unique timbre into vector." },
        { title: "3. Voice Feature Mapping", desc: "Maps vocal tract resonance, nasal tone, and accent." },
        { title: "4. Cloned Voice Output", desc: "Speaks arbitrary text matching the target cloned voice." },
      ],
      code: "const stream = await navigator.mediaDevices.getUserMedia({ audio: true });\nconst recorder = new MediaRecorder(stream);\nconst chunks = [];\nrecorder.ondataavailable = (e) => chunks.push(e.data);\nrecorder.start();\n// Audio blob is processed into a 512-D speaker vector!",
    },
    {
      num: 10,
      name: "Style Controller",
      subtitle: "Dynamic Vocal Delivery: Whispering, Shouting, Questioning",
      color: EMERALD,
      nodes: [
        { title: "1. Style Selection", desc: "User chooses between whisper, shout, or questioning style." },
        { title: "2. Parameter Adjustment", desc: "Sets volume (0.2 vs 1.0), rate (0.7 vs 1.4), and pitch." },
        { title: "3. Text Processing", desc: "Applies syllable stress curves matching target acting style." },
        { title: "4. Expressive Output", desc: "Speaks dialogue with dynamic theatrical range." },
      ],
      code: "function speakWithStyle(text, style) {\n  const u = new SpeechSynthesisUtterance(text);\n  if (style === 'whisper') {\n    u.volume = 0.2; u.rate = 0.7;\n  } else if (style === 'shout') {\n    u.volume = 1.0; u.rate = 1.4; u.pitch = 1.4;\n  } else if (style === 'question') {\n    u.pitch = 1.8; // Upward inflection\n  }\n  window.speechSynthesis.speak(u);\n}",
    },
  ];

  ttsModesData.forEach((m) => {
    const slide = pptx.addSlide();
    applySlideBase(slide, `TTS MODE ${m.num} / 10`, `TTS Mode ${m.num}: ${m.name}`, m.subtitle);

    m.nodes.forEach((node, i) => {
      const yPos = 1.9 + i * 1.2;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.8,
        y: yPos,
        w: 5.6,
        h: 1.05,
        rectRadius: 0.1,
        fill: { color: CARD_BG },
        line: { color: m.color, width: 1 },
      });
      slide.addText(node.title, {
        x: 0.95,
        y: yPos + 0.1,
        w: 5.3,
        h: 0.3,
        color: m.color,
        fontSize: 12,
        bold: true,
      });
      slide.addText(node.desc, {
        x: 0.95,
        y: yPos + 0.4,
        w: 5.3,
        h: 0.55,
        color: TEXT_ACCENT,
        fontSize: 10.5,
      });
    });

    // Right: Code Block
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 6.8,
      y: 1.9,
      w: 5.6,
      h: 4.8,
      rectRadius: 0.15,
      fill: { color: "060A14" },
      line: { color: m.color, width: 1.5 },
    });
    slide.addText("💻 Real JavaScript Implementation", {
      x: 7.1,
      y: 2.1,
      w: 5.0,
      h: 0.35,
      color: m.color,
      fontSize: 14,
      bold: true,
    });
    slide.addText(m.code, {
      x: 7.1,
      y: 2.6,
      w: 5.0,
      h: 3.9,
      color: "93C5FD",
      fontFace: "Courier New",
      fontSize: 10,
    });

    slide.addNotes(
      `In Mode ${m.num} (${m.name}), students discover ${m.subtitle}. Notice how modern TTS dynamically modulates volume, speed, and pitch contours to create realistic human expression!`
    );
  });

  // ─────────────────────────────────────────────────────────────────────────
  // SLIDE 18: Inside the Game Experience (Workflow)
  // ─────────────────────────────────────────────────────────────────────────
  {
    const slide = pptx.addSlide();
    applySlideBase(
      slide,
      "GAMEPLAY & UX",
      "Inside GC SpeechCraft AI",
      "The 3-Step Interactive Learning Sandbox Experience"
    );

    const pillars = [
      {
        num: "1",
        title: "Voice Guide Chat",
        desc: "Talk with Echo, Spark, Bunsen, or Human Guide via mic or text. The guide explains concepts and responds in real spoken voice.",
        color: PURPLE,
      },
      {
        num: "2",
        title: "Animated Inspector Tabs",
        desc: "Watch the Pipeline Map glow node-by-node, code real JavaScript in the Code Sandbox, and visualize mic frequencies live on the Waveform.",
        color: CYAN,
      },
      {
        num: "3",
        title: "Drag & Drop Arena",
        desc: "Test your knowledge by dragging shuffled pipeline steps into the exact order. Get instant visual feedback and celebratory confetti explosions!",
        color: EMERALD,
      },
    ];

    pillars.forEach((p, i) => {
      const xPos = 0.8 + i * 3.9;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: 1.9,
        w: 3.65,
        h: 4.8,
        rectRadius: 0.15,
        fill: { color: CARD_BG },
        line: { color: p.color, width: 1.5 },
      });
      slide.addText(`STEP ${p.num}`, {
        x: xPos + 0.2,
        y: 2.1,
        w: 3.25,
        h: 0.3,
        color: p.color,
        fontSize: 12,
        bold: true,
      });
      slide.addText(p.title, {
        x: xPos + 0.2,
        y: 2.45,
        w: 3.25,
        h: 0.5,
        color: TEXT_WHITE,
        fontSize: 18,
        bold: true,
      });
      slide.addText(p.desc, {
        x: xPos + 0.2,
        y: 3.1,
        w: 3.25,
        h: 3.3,
        color: TEXT_ACCENT,
        fontSize: 12,
        lineSpacing: 18,
      });
    });

    slide.addNotes(
      "Let's look at how our game makes learning fun! On the left, you have a Chat Sandbox with your chosen Voice Guide. On the right, you can toggle between the live animated Pipeline Map, the interactive fill-in-the-blank Code Sandbox, the real-time microphone Waveform visualizer, and drag-and-drop Pipeline Challenges with confetti celebrations!"
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // SLIDE 19: The Code Behind the Magic
  // ─────────────────────────────────────────────────────────────────────────
  {
    const slide = pptx.addSlide();
    applySlideBase(
      slide,
      "REAL CODE",
      "The Code Behind the Magic",
      "3 Native Web APIs You Can Open in Your Browser Console Today"
    );

    const apiBoxes = [
      {
        title: "1. SpeechRecognition (STT)",
        desc: "Listens to your microphone, extracts speech tokens, and returns live text transcripts.",
        code: "const sr = new webkitSpeechRecognition();\nsr.onresult = (e) => {\n  console.log(e.results[0][0].transcript);\n};\nsr.start();",
        color: PURPLE,
      },
      {
        title: "2. SpeechSynthesis (TTS)",
        desc: "Speaks any text string with custom pitch, rate speed, volume, and international voices.",
        code: "const u = new SpeechSynthesisUtterance('Hello!');\nu.pitch = 1.4; // Robot pitch\nu.rate = 1.2;\nwindow.speechSynthesis.speak(u);",
        color: CYAN,
      },
      {
        title: "3. Web Audio API (DSP)",
        desc: "Hardware-accelerated audio processing for live FFT frequency analysis & visual waveforms.",
        code: "const ctx = new AudioContext();\nconst analyser = ctx.createAnalyser();\nanalyser.fftSize = 2048;\n// Draw frequency bins to HTML <canvas>",
        color: EMERALD,
      },
    ];

    apiBoxes.forEach((b, i) => {
      const xPos = 0.8 + i * 3.9;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: 1.9,
        w: 3.65,
        h: 4.8,
        rectRadius: 0.15,
        fill: { color: "060A14" },
        line: { color: b.color, width: 1.5 },
      });
      slide.addText(b.title, {
        x: xPos + 0.15,
        y: 2.1,
        w: 3.35,
        h: 0.4,
        color: b.color,
        fontSize: 14,
        bold: true,
      });
      slide.addText(b.desc, {
        x: xPos + 0.15,
        y: 2.55,
        w: 3.35,
        h: 0.8,
        color: TEXT_ACCENT,
        fontSize: 10.5,
      });
      slide.addText(b.code, {
        x: xPos + 0.15,
        y: 3.45,
        w: 3.35,
        h: 3.0,
        color: "93C5FD",
        fontFace: "Courier New",
        fontSize: 9.5,
      });
    });

    slide.addNotes(
      "Here are the exact three browser APIs you can open in Chrome or Safari right now to build voice applications. No API keys or credit cards needed — they are 100% free and built into modern browsers!"
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // SLIDE 20: What YOU Can Build with AI (Teen Creator Projects)
  // ─────────────────────────────────────────────────────────────────────────
  {
    const slide = pptx.addSlide();
    applySlideBase(
      slide,
      "INSPIRING FUTURE",
      "What YOU Can Build with AI",
      "Exciting Project Blueprints You Can Build as a Teen Creator (Ages 13–19)"
    );

    const projects = [
      { t: "🎮 In-Game Talking NPCs", d: "Give Roblox, Minecraft, or Unity characters dynamic voices that talk back to your player mic.", c: PURPLE },
      { t: "🦾 Accessibility Supertools", d: "Build live speech-to-text captions for deaf classmates or hands-free voice controls.", c: CYAN },
      { t: "🎧 AI Music & Beatbox Synth", d: "Convert your beatboxing into digital drum kits or synthesize custom vocal harmonies.", c: PINK },
      { t: "🌍 Real-Time Voice Translator", d: "Talk in English and have your device speak fluent Japanese in your own cloned voice.", c: EMERALD },
      { t: "📚 Custom AI Study Buddy", d: "An interactive tutor that quizzes you on physics or math in your favorite gaming character's voice.", c: AMBER },
      { t: "🤖 Voice-Controlled Robotics", d: "Connect speech wake-word models to Arduino, Raspberry Pi, or LEGO robots.", c: BLUE },
    ];

    projects.forEach((proj, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const xPos = 0.8 + col * 3.9;
      const yPos = 1.9 + row * 2.3;

      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: yPos,
        w: 3.65,
        h: 2.05,
        rectRadius: 0.15,
        fill: { color: CARD_BG },
        line: { color: proj.c, width: 1 },
      });
      slide.addText(proj.t, {
        x: xPos + 0.15,
        y: yPos + 0.15,
        w: 3.35,
        h: 0.35,
        color: proj.c,
        fontSize: 13,
        bold: true,
      });
      slide.addText(proj.d, {
        x: xPos + 0.15,
        y: yPos + 0.55,
        w: 3.35,
        h: 1.3,
        color: TEXT_ACCENT,
        fontSize: 11,
      });
    });

    slide.addNotes(
      "Now the exciting part: what can YOU build with this knowledge? You don't have to wait until college. Teens are building talking game NPCs, live voice translation glasses, AI music synthesizers, and accessibility tools right now."
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // SLIDE 21: 4-Step Roadmap to AI Mastery
  // ─────────────────────────────────────────────────────────────────────────
  {
    const slide = pptx.addSlide();
    applySlideBase(
      slide,
      "ACTION PLAN",
      "Your 4-Step Roadmap to AI Mastery",
      "How to Go From Beginner to Building AI Apps Today"
    );

    const steps = [
      {
        s: "STEP 1",
        t: "Learn Code Fundamentals",
        d: "Pick JavaScript (web/games) or Python (AI/data). Master variables, functions, loops, and async promises.",
        b: "Beginner",
        c: PURPLE,
      },
      {
        s: "STEP 2",
        t: "Tinker with Web APIs",
        d: "Build mini-projects in your browser console using SpeechRecognition, SpeechSynthesis & AudioContext.",
        b: "Hands-on",
        c: CYAN,
      },
      {
        s: "STEP 3",
        t: "Explore Open Source",
        d: "Check out Hugging Face, OpenAI Whisper (STT), and Piper/Kokoro (TTS) to see neural models in action.",
        b: "Intermediate",
        c: EMERALD,
      },
      {
        s: "STEP 4",
        t: "Ship Your Dream Project",
        d: "Build a game, an accessibility tool, or a voice bot. Push code to GitHub and share it with the world!",
        b: "Creator",
        c: PINK,
      },
    ];

    steps.forEach((st, i) => {
      const xPos = 0.8 + i * 2.9;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: 1.9,
        w: 2.7,
        h: 4.8,
        rectRadius: 0.15,
        fill: { color: CARD_BG },
        line: { color: st.c, width: 1.5 },
      });
      slide.addText(st.s, {
        x: xPos + 0.15,
        y: 2.1,
        w: 2.4,
        h: 0.3,
        color: st.c,
        fontSize: 12,
        bold: true,
      });
      slide.addText(st.t, {
        x: xPos + 0.15,
        y: 2.45,
        w: 2.4,
        h: 0.6,
        color: TEXT_WHITE,
        fontSize: 16,
        bold: true,
      });
      slide.addText(st.d, {
        x: xPos + 0.15,
        y: 3.15,
        w: 2.4,
        h: 3.3,
        color: TEXT_ACCENT,
        fontSize: 11,
        lineSpacing: 16,
      });
    });

    slide.addNotes(
      "Here is your exact 4-step roadmap to start your AI and coding journey. Step 1: master basic JavaScript or Python. Step 2: experiment with Web APIs in your browser. Step 3: explore open-source models on Hugging Face like Whisper. Step 4: build your first project and share it with the world!"
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // SLIDE 22: Workshop Finale & Interactive Quiz
  // ─────────────────────────────────────────────────────────────────────────
  {
    const slide = pptx.addSlide();
    applySlideBase(
      slide,
      "WORKSHOP CHALLENGE",
      "Interactive Masterclass Challenge",
      "Test Your Knowledge & Win the Speech AI Badge!"
    );

    // Quiz container
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 1.5,
      y: 1.9,
      w: 10.3,
      h: 4.8,
      rectRadius: 0.15,
      fill: { color: "141C33" },
      line: { color: PURPLE, width: 2 },
    });

    slide.addText("Live Audience Knowledge Check:", {
      x: 1.8,
      y: 2.15,
      w: 9.7,
      h: 0.35,
      color: "C084FC",
      fontSize: 13,
      bold: true,
    });

    slide.addText(
      "Which technology is responsible for transforming a 2D Mel-Spectrogram image back into an audible audio waveform in modern TTS?",
      {
        x: 1.8,
        y: 2.55,
        w: 9.7,
        h: 0.8,
        color: TEXT_WHITE,
        fontSize: 16,
        bold: true,
      }
    );

    const options = [
      { opt: "A) Voice Activity Detector (VAD)", correct: false },
      { opt: "B) Neural Vocoder (HiFi-GAN)  ➔  [CORRECT!]", correct: true },
      { opt: "C) Noise Gate Filter", correct: false },
      { opt: "D) BCP-47 Language Tag", correct: false },
    ];

    options.forEach((op, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const xPos = 1.8 + col * 4.9;
      const yPos = 3.5 + row * 1.3;

      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: yPos,
        w: 4.7,
        h: 1.05,
        rectRadius: 0.1,
        fill: { color: op.correct ? "064E3B" : "060A14" },
        line: { color: op.correct ? EMERALD : "334155", width: op.correct ? 2 : 1 },
      });
      slide.addText(op.opt, {
        x: xPos + 0.2,
        y: yPos + 0.25,
        w: 4.3,
        h: 0.55,
        color: op.correct ? "6EE7B7" : TEXT_WHITE,
        fontSize: 12,
        bold: op.correct,
      });
    });

    slide.addText("🎉 Keep exploring, coding, and building with GC SpeechCraft AI!", {
      x: 1.8,
      y: 6.1,
      w: 9.7,
      h: 0.4,
      color: CYAN,
      fontSize: 13,
      bold: true,
      align: "center",
    });

    slide.addNotes(
      "Congratulations on completing the Speech AI Masterclass! Remember: Neural Vocoders (like HiFi-GAN and WaveNet) reconstruct phase data and turn 2D frequency spectrogram pictures back into real physical sound waves!"
    );
  }

  // Write file
  const outputPath = path.join(__dirname, "../public/GC_SpeechCraft_AI_Masterclass.pptx");
  await pptx.writeFile({ fileName: outputPath });
  console.log("Successfully generated PowerPoint presentation at:", outputPath);
}

generateMasterclassPPTX().catch(console.error);
