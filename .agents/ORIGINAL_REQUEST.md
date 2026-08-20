# Original User Request

## Initial Request — 2026-08-18T20:19:25Z

# Teamwork Project Prompt — Draft

> Status: Step 2 — Defining requirements and acceptance criteria
> Goal: Craft prompt → get user approval → delegate to teamwork_preview
> Requested team: [none — teamwork routes from the description]

Fix the speech‑recognition flow on the main screen of the AI‑Learning‑Game so that:
- The microphone turns on and captures spoken voice.
- No errors are shown and the recognition remains stable.
- After the wake word "Hey Craft" the guide prompts the user for their name.

Working directory: ~/teamwork_projects/speech_recognition_fix

## Requirements

### R1. Speech recognition must work
The application should request microphone permission, start the Web Speech API recognizer, and continuously capture live transcripts when the mic is active.

### R2. Stable error handling
All possible errors (permission denied, no‑speech, network, etc.) must be caught and displayed to the user via the `speechError` UI element, and the voice state must reset to `idle` without crashing.

### R3. Wake‑word interaction
When the recognizer detects the phrase "Hey Craft" (or close variations), the guide must respond with a spoken prompt asking for the user's name and transition to the name‑collection flow.

## Acceptance Criteria

- **AC1**: Clicking the mic button turns the icon red, the permission prompt appears (if needed), and spoken words appear in the live transcript area.
- **AC2**: If microphone permission is blocked, a clear error message is shown and the mic state returns to idle.
- **AC3**: Saying "Hey Craft" (or "a craft", "hey kraft") triggers the guide to speak "Let's have your name" and shows the name‑prompt UI.
- **AC4**: The system does not throw uncaught exceptions in the console during any of the above interactions.
- **AC5**: Manual verification steps are provided (open the app in a browser, enable mic, say the wake word) and all criteria pass.

---
*Next: when approved → delegate via invoke_subagent (see Delegation Protocol)*
