// ── Voice Guide Personas ──────────────────────────────────────────────
export const APP_NAME = "GC SpeechCraft AI";
export type GuidePersona = "ECHO" | "SPARK" | "BUNSEN" | "HUMAN";

export interface GuideConfig {
  id: GuidePersona;
  name: string;
  subtitle: string;
  icon: string; // Lucide icon name
  pitch: number;
  rate: number;
  color: string; // HSL accent
  gradient: string;
}

export const GUIDES: GuideConfig[] = [
  {
    id: "ECHO",
    name: "Echo",
    subtitle: "Female Robot",
    icon: "AudioWaveform",
    pitch: 1.4,
    rate: 1.2,
    color: "hsl(280, 80%, 65%)",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: "SPARK",
    name: "Spark",
    subtitle: "Male Robot",
    icon: "Monitor",
    pitch: 0.6,
    rate: 0.9,
    color: "hsl(200, 90%, 60%)",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    id: "BUNSEN",
    name: "Dr. Bunsen",
    subtitle: "Eccentric Scientist",
    icon: "FlaskConical",
    pitch: 1.2,
    rate: 1.1,
    color: "hsl(140, 70%, 55%)",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    id: "HUMAN",
    name: "Human Guide",
    subtitle: "Arthur / Ada",
    icon: "User",
    pitch: 1.0,
    rate: 1.0,
    color: "hsl(35, 90%, 60%)",
    gradient: "from-amber-500 to-orange-500",
  },
];

// ── Learning Modes ───────────────────────────────────────────────────
export type ModeType = "STT" | "TTS";

export interface LearningMode {
  id: number;
  name: string;
  type: ModeType;
  description: string;
  icon: string;
  color: string;
  pipelineSteps: string[];
  codeChallenge: {
    template: string;
    blanks: { placeholder: string; answer: string; hint: string }[];
  };
}

export const LEARNING_MODES: LearningMode[] = [
  {
    id: 1,
    name: "Keyword Spotter",
    type: "STT",
    description:
      "Learn how AI detects specific wake words and commands from continuous audio streams.",
    icon: "Search",
    color: "hsl(280, 80%, 65%)",
    pipelineSteps: [
      "Microphone Capture",
      "Feature Extraction (MFCC)",
      "Keyword Model Matching",
      "Command Trigger",
    ],
    codeChallenge: {
      template: `const recognition = new webkitSpeechRecognition();
recognition.________ = true; // Keep mic active
recognition.________ = 'en-US'; // Set language
recognition.onresult = (event) => {
  const transcript = event.results[0][0].________;
  if (transcript.includes('hello')) {
    console.log('Keyword detected!');
  }
};
recognition.start();`,
      blanks: [
        {
          placeholder: "________",
          answer: "continuous",
          hint: "Property to keep the mic active continuously",
        },
        {
          placeholder: "________",
          answer: "lang",
          hint: "Property to set recognition language",
        },
        {
          placeholder: "________",
          answer: "transcript",
          hint: "Property that holds the recognized text",
        },
      ],
    },
  },
  {
    id: 2,
    name: "Streaming Scribe",
    type: "STT",
    description:
      "Watch real-time transcription unfold as you speak, learning how interim and final results differ.",
    icon: "FileText",
    color: "hsl(200, 90%, 60%)",
    pipelineSteps: [
      "Audio Stream Input",
      "Voice Activity Detection",
      "Acoustic Model",
      "Language Model",
      "Text Output",
    ],
    codeChallenge: {
      template: `const recognition = new webkitSpeechRecognition();
recognition.________ = true; // Enable real-time results
recognition.continuous = true;
recognition.onresult = (event) => {
  let interim = '';
  for (let i = event.________; i < event.results.length; i++) {
    if (event.results[i].________) {
      console.log('Final:', event.results[i][0].transcript);
    } else {
      interim += event.results[i][0].transcript;
    }
  }
};`,
      blanks: [
        {
          placeholder: "________",
          answer: "interimResults",
          hint: "Property to enable partial/interim results",
        },
        {
          placeholder: "________",
          answer: "resultIndex",
          hint: "Index of the first new result in this event",
        },
        {
          placeholder: "________",
          answer: "isFinal",
          hint: "Boolean property indicating if result is final",
        },
      ],
    },
  },
  {
    id: 3,
    name: "Multilingual Translator",
    type: "STT",
    description:
      "Speak in one language and see how the recognition engine adapts to different languages and accents.",
    icon: "Languages",
    color: "hsl(340, 80%, 60%)",
    pipelineSteps: [
      "Multilingual Audio Input",
      "Language Detection",
      "Language-Specific Acoustic Model",
      "Cross-Language Mapping",
      "Translated Text",
    ],
    codeChallenge: {
      template: `const recognition = new webkitSpeechRecognition();
recognition.lang = '________'; // Spanish
recognition.________ = 1; // Max alternatives
recognition.onresult = (event) => {
  const result = event.results[0];
  console.log('Detected:', result[0].________);
  console.log('Confidence:', result[0].confidence);
};`,
      blanks: [
        {
          placeholder: "________",
          answer: "es-ES",
          hint: "BCP 47 language code for Spanish (Spain)",
        },
        {
          placeholder: "________",
          answer: "maxAlternatives",
          hint: "Property to set maximum number of recognition alternatives",
        },
        {
          placeholder: "________",
          answer: "transcript",
          hint: "The recognized text string",
        },
      ],
    },
  },
  {
    id: 4,
    name: "Sound Filter",
    type: "STT",
    description:
      "Explore how noise filters, gain controls, and audio preprocessing prepare raw sound for recognition.",
    icon: "SlidersHorizontal",
    color: "hsl(40, 90%, 55%)",
    pipelineSteps: [
      "Raw Audio Signal",
      "Noise Gate / Filter",
      "Gain Normalization",
      "Band-Pass Filter",
      "Clean Audio Output",
    ],
    codeChallenge: {
      template: `const audioCtx = new ________();
const source = audioCtx.createMediaStreamSource(stream);
const filter = audioCtx.________(\'biquad\');
filter.type = '________';
filter.frequency.value = 3000;
source.connect(filter);
filter.connect(audioCtx.destination);`,
      blanks: [
        {
          placeholder: "________",
          answer: "AudioContext",
          hint: "The Web Audio API context constructor",
        },
        {
          placeholder: "________",
          answer: "createBiquadFilter",
          hint: "Method to create a biquad filter node",
        },
        {
          placeholder: "________",
          answer: "lowpass",
          hint: "Filter type that allows frequencies below a threshold",
        },
      ],
    },
  },
  {
    id: 5,
    name: "Phonetic Builder",
    type: "STT",
    description:
      "Understand how speech is broken into phonemes — the smallest units of sound that carry meaning.",
    icon: "Puzzle",
    color: "hsl(160, 70%, 50%)",
    pipelineSteps: [
      "Speech Waveform",
      "Spectrogram Generation",
      "Phoneme Segmentation",
      "Phoneme Classification",
      "Word Assembly",
    ],
    codeChallenge: {
      template: `// Phoneme analysis pipeline
const analyser = audioCtx.________();
analyser.________ = 2048; // FFT size
const dataArray = new ________(analyser.frequencyBinCount);
analyser.getByteFrequencyData(dataArray);
// Peak frequency corresponds to dominant phoneme`,
      blanks: [
        {
          placeholder: "________",
          answer: "createAnalyser",
          hint: "Method to create an analyser node for frequency data",
        },
        {
          placeholder: "________",
          answer: "fftSize",
          hint: "Property setting the FFT (Fast Fourier Transform) size",
        },
        {
          placeholder: "________",
          answer: "Uint8Array",
          hint: "Typed array for unsigned 8-bit integers",
        },
      ],
    },
  },
  {
    id: 6,
    name: "Robot Voice",
    type: "TTS",
    description:
      "Create robotic speech patterns by adjusting pitch, rate, and volume to sound like a machine.",
    icon: "Bot",
    color: "hsl(220, 80%, 60%)",
    pipelineSteps: [
      "Text Input",
      "Text Normalization",
      "Prosody Generation",
      "Waveform Synthesis",
      "Audio Output",
    ],
    codeChallenge: {
      template: `const utterance = new ________('Hello, I am a robot');
utterance.________ = 0.5; // Low pitch for robotic sound
utterance.________ = 0.8; // Slower rate
utterance.volume = 1.0;
window.speechSynthesis.speak(utterance);`,
      blanks: [
        {
          placeholder: "________",
          answer: "SpeechSynthesisUtterance",
          hint: "Constructor for creating a speech utterance",
        },
        {
          placeholder: "________",
          answer: "pitch",
          hint: "Property controlling how high or low the voice sounds",
        },
        {
          placeholder: "________",
          answer: "rate",
          hint: "Property controlling the speed of speech",
        },
      ],
    },
  },
  {
    id: 7,
    name: "Neural Expresser",
    type: "TTS",
    description:
      "Learn how neural TTS adds emotion and expressiveness through advanced prosody controls.",
    icon: "Brain",
    color: "hsl(300, 70%, 60%)",
    pipelineSteps: [
      "Text Analysis",
      "Emotion Detection",
      "Neural Prosody Model",
      "Mel Spectrogram",
      "Expressive Audio",
    ],
    codeChallenge: {
      template: `const utterance = new SpeechSynthesisUtterance();
utterance.________ = 'I am so excited!'; // Set the text
utterance.pitch = ________; // High pitch for excitement
utterance.rate = 1.3; // Faster for energy
const voices = speechSynthesis.________();
utterance.voice = voices[0];
speechSynthesis.speak(utterance);`,
      blanks: [
        {
          placeholder: "________",
          answer: "text",
          hint: "Property to set the text content to be spoken",
        },
        {
          placeholder: "________",
          answer: "1.5",
          hint: "Numeric value for high pitch (above 1.0)",
        },
        {
          placeholder: "________",
          answer: "getVoices",
          hint: "Method to retrieve available synthesis voices",
        },
      ],
    },
  },
  {
    id: 8,
    name: "Vocoder Synthesizer",
    type: "TTS",
    description:
      "Explore how vocoders transform spectrograms back into audible waveforms for speech playback.",
    icon: "Activity",
    color: "hsl(180, 70%, 50%)",
    pipelineSteps: [
      "Mel Spectrogram Input",
      "Vocoder Processing",
      "Phase Reconstruction",
      "Waveform Generation",
      "Speaker Output",
    ],
    codeChallenge: {
      template: `const oscillator = audioCtx.________();
oscillator.type = '________'; // Square wave for vocoder effect
oscillator.________.value = 440; // A4 note frequency
oscillator.connect(audioCtx.destination);
oscillator.start();`,
      blanks: [
        {
          placeholder: "________",
          answer: "createOscillator",
          hint: "Method to create an oscillator node",
        },
        {
          placeholder: "________",
          answer: "square",
          hint: "Oscillator type that produces a square waveform",
        },
        {
          placeholder: "________",
          answer: "frequency",
          hint: "AudioParam controlling the oscillator frequency",
        },
      ],
    },
  },
  {
    id: 9,
    name: "Voice Cloner",
    type: "TTS",
    description:
      "Understand the concept of voice cloning — how AI learns to replicate a specific speaker's voice characteristics.",
    icon: "Copy",
    color: "hsl(25, 90%, 55%)",
    pipelineSteps: [
      "Voice Sample Recording",
      "Speaker Embedding Extraction",
      "Voice Feature Mapping",
      "Synthesis with Cloned Profile",
      "Cloned Voice Output",
    ],
    codeChallenge: {
      template: `// Record a voice sample for cloning
const stream = await navigator.________.getUserMedia({ audio: true });
const recorder = new ________(stream);
const chunks = [];
recorder.________ = (e) => chunks.push(e.data);
recorder.start();
// After recording, the sample would be processed for speaker embedding`,
      blanks: [
        {
          placeholder: "________",
          answer: "mediaDevices",
          hint: "Navigator property for accessing media devices",
        },
        {
          placeholder: "________",
          answer: "MediaRecorder",
          hint: "API constructor for recording media streams",
        },
        {
          placeholder: "________",
          answer: "ondataavailable",
          hint: "Event handler called when recorded data is available",
        },
      ],
    },
  },
  {
    id: 10,
    name: "Style Controller",
    type: "TTS",
    description:
      "Master speech styles — whisper, shout, question — by controlling synthesis parameters dynamically.",
    icon: "Palette",
    color: "hsl(60, 80%, 50%)",
    pipelineSteps: [
      "Style Selection",
      "Parameter Adjustment",
      "Text Processing",
      "Styled Synthesis",
      "Expressive Output",
    ],
    codeChallenge: {
      template: `function speakWithStyle(text, style) {
  const utterance = new SpeechSynthesisUtterance(text);
  switch(style) {
    case 'whisper':
      utterance.________ = 0.2; // Very quiet
      utterance.rate = 0.7;
      break;
    case 'shout':
      utterance.volume = 1.0;
      utterance.________ = 1.5; // Faster and louder
      break;
    case 'question':
      utterance.________ = 1.8; // High pitch at the end
      break;
  }
  speechSynthesis.speak(utterance);
}`,
      blanks: [
        {
          placeholder: "________",
          answer: "volume",
          hint: "Property controlling the loudness of speech (0 to 1)",
        },
        {
          placeholder: "________",
          answer: "rate",
          hint: "Property controlling the speed of speech",
        },
        {
          placeholder: "________",
          answer: "pitch",
          hint: "Property controlling the vocal pitch",
        },
      ],
    },
  },
];
