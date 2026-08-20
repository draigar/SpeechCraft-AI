/**
 * Global Test Setup for AI-Learning-Game Test Suite
 * Initializes DOM, registers Web Speech & Audio API test doubles,
 * and configures Next.js navigation mocks.
 */

import { initializeDOMEnvironment, cleanup, beforeEach, afterEach } from "./utils/testing-harness";
import { setupAudioMocks, AudioMockController } from "./mocks/audio-mock";
import { setupWebSpeechMocks, resetAllSpeechMocks } from "./mocks/web-speech-mock";

// 1. Initialize DOM environment globally
initializeDOMEnvironment();

// 2. Setup audio and speech API mocks
setupAudioMocks();
setupWebSpeechMocks();

// 3. Reset state between tests
beforeEach(() => {
  AudioMockController.reset();
  resetAllSpeechMocks();
  cleanup();
});

afterEach(() => {
  cleanup();
});