## 2026-08-18T20:20:40Z

You are Explorer 2 investigating the UI, wake-word detection, and guide interaction flow in the codebase.

Read the original request at:
/Users/francisbenjamin/sisco/gc projects/ai-learning-game/.agents/ORIGINAL_REQUEST.md

Your tasks:
1. Explore the codebase at /Users/francisbenjamin/sisco/gc projects/ai-learning-game to find all UI components on the main screen, including the mic button, live transcript display, speechError display element, and guide avatar/dialogue.
2. Analyze how wake-word detection ("Hey Craft", "a craft", "hey kraft", etc.) is implemented (or where it should be integrated).
3. Analyze the guide speech response ("Let's have your name" via SpeechSynthesis / audio) and the transition to the name-collection flow.
4. Check voice state management (idle, listening, processing, speaking, error) and ensure all transitions reset cleanly to idle without crashing or leaving bad state.
5. Map out the full UI state machine and component hierarchy for R3, AC1, AC3, AC4.
6. Provide a detailed report of findings, affected files, line numbers, and recommended implementation strategy.
7. Deliver your complete report in your completion message and write handoff.md in your working directory.
