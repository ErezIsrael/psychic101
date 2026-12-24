// ─── Psychic101 Shared Utilities ──────────────────────────

// ─── Version (update here on each release) ────────────────
const APP_VERSION = '1.11.0';

// ─── i18n ─────────────────────────────────────────────────
// Detect once which storage mechanism actually works, then use it exclusively
let _storageType = null; // 'local' | 'session' | 'cookie'
function detectStorage() {
  if (_storageType) return _storageType;
  try {
    localStorage.setItem('__p101_test__', '1');
    if (localStorage.getItem('__p101_test__') === '1') {
      localStorage.removeItem('__p101_test__');
      _storageType = 'local'; return 'local';
    }
  } catch(e) {}
  try {
    sessionStorage.setItem('__p101_test__', '1');
    if (sessionStorage.getItem('__p101_test__') === '1') {
      sessionStorage.removeItem('__p101_test__');
      _storageType = 'session'; return 'session';
    }
  } catch(e) {}
  _storageType = 'cookie'; return 'cookie';
}

function getStoredLang() {
  // 1. Explicit ?lang= URL param WINS — it "forces" the language (shared links,
  //    goHome). Persisted on init so later pages without the param still match.
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  if (urlLang && TRANSLATIONS[urlLang]) return urlLang;
  // 2. Stored preference (set when the user explicitly picks EN/HE)
  const st = detectStorage();
  if (st === 'local') { try { const v = localStorage.getItem('p101_lang'); if (v) return v; } catch(e) {} }
  if (st === 'session') { try { const v = sessionStorage.getItem('p101_lang'); if (v) return v; } catch(e) {} }
  if (st === 'cookie') { const m = document.cookie.match(/p101_lang=([^;]+)/); if (m) return m[1]; }
  // 3. Auto-detect from browser language (he → Hebrew, ar → Arabic, otherwise English)
  const browser = navigator.language.slice(0, 2);
  if (browser === 'he') return 'he';
  if (browser === 'ar') return 'ar';
  return 'en';
}
function setStoredLang(lang) {
  const st = detectStorage();
  if (st === 'local') { try { localStorage.setItem('p101_lang', lang); return; } catch(e) {} }
  if (st === 'session') { try { sessionStorage.setItem('p101_lang', lang); return; } catch(e) {} }
  document.cookie = 'p101_lang=' + lang + ';path=/;max-age=31536000';
}
// NOTE: currentLang is initialized AFTER TRANSLATIONS (getStoredLang
// validates ?lang= against TRANSLATIONS and would hit a TDZ error otherwise)

const TRANSLATIONS = {
  en: {
    // Missing-key fixes (v1.9.6): footer links + form placeholders
    'footer-home': 'Home',
    'footer-about': 'About',
    'footer-privacy': 'Privacy',
    'card-notes-placeholder': 'What did you feel? Colors, temperatures, shapes...',
    'card-result-placeholder': 'How did the session feel? Any patterns?',
    'zener-notes-placeholder': 'How did the session feel? Any patterns?',
    'dream-title-ph': 'e.g., Flying over a city',
    'dream-desc-ph': 'Describe the dream in detail...',
    'dream-precog-ph': 'What event did the dream predict?',
    'dream-search-ph': 'Search dreams...',
    'senses-ph': 'Type what you observe...',
    'rooting-ph': 'Describe the sensations...',
    'entry-title-ph': 'e.g., Premonition about phone call',
    'entry-impression-ph': 'What did you see, feel, hear, or sense?',
    'entry-context-ph': 'What were you doing? Where were you?',
    'entry-outcome-ph': 'Did anything happen to confirm or deny this?',
    'search-entries': 'Search entries...',
    'holder-target-ph': 'e.g., The Eiffel Tower at sunset',
    'holder-details-ph': 'Key features, colors, context...',
    'holder-viewer-ph': "Paste the viewer's impressions here...",
    'viewer-code-ph': 'e.g., RV-4A7B',
    'viewer-impressions-ph': 'Colors, shapes, textures, emotions, locations...',
    'viewer-sensory-ph': 'Visual, auditory, tactile, olfactory...',
    'viewer-emotions-ph': 'Feelings, moods, abstract concepts...',
    'comp-notes-ph': 'What matched? What was off?',
    'rv-impressions-ph': 'Colors, shapes, textures, emotions, locations...',
    'rv-reflection-ph': 'What matched? What was off?',
    // Shared UI
    'lang-label': 'Language',
    // Hub nav chips, streak CTA, app-card status (v1.11.0)
    'chip-quick': '🚀 Start',
    'chip-rv': '🎯 RV',
    'chip-esp': '🃏 ESP',
    'chip-play': '🎮 Play',
    'chip-journal': '📖 Journal',
    'chip-prep': '🧘 Prep',
    'streak-cta-today': '🔥 {n}-day streak — you practiced today. Come back tomorrow!',
    'streak-cta-keep': '🔥 {n}-day streak — keep it going!',
    'streak-cta-start': '🔥 Start your daily practice streak!',
    'streak-cta-btn': 'Practice now',
    'status-today': 'Today',
    'status-yesterday': 'Yesterday',
    'status-days-ago': '{n} days ago',
    'back-home': '← Back to Home',
    'back': '← Back',
    'quit': '← Quit',
    'save': '💾 Save',
    'next': 'Next →',
    'previous': '← Previous',
    'finish': '📊 Finish',
    'start': 'Start',
    'continue': '▶ Continue',
    'reveal': '🔍 Reveal',
    'submit': '🔍 Submit',
    'history': '📋 History',
    'training': '🏋 Training',
    'close': 'Close',
    'skip-to-content': 'Skip to content',
    'loading-tip': 'Loading tip...',
    'no-data': 'No data yet.',
    'date': 'Date',
    'notes': 'Notes',
    'rating': 'Rating',
    'duration': 'Duration',
    'accuracy': 'Accuracy',
    'score': 'Score',
    'session-score': 'Session Score',
    'total-score': 'Total Score',
    'points': 'Points',
    'excellent': 'Excellent',
    'great': 'Great',
    'good': 'Good',
    'fair': 'Fair',
    'needs-practice': 'Needs Practice',
    'sessions': 'Sessions',
    'total': 'Total',
    'correct': 'Correct',
    'chance': 'Chance',
    'over-chance': 'Over Chance',
    'trials': 'Trials',
    'exact': 'Exact',
    'same-suit': 'Same Suit',
    'same-color': 'Same Color',
    'miss': 'Miss',
    'all-miss': 'All misses',
    'day-streak': 'Day Streak',
    'avg-rating': 'Avg Rating',
    'total-trials': 'Total Trials',
    'total-rounds': 'Total Rounds',
    'exact-matches': 'Exact Matches',
    'exact-pct': 'Exact %',
    'per-symbol-accuracy': 'Per-Symbol Accuracy',
    'chi-square': 'Chi-Square Analysis',
    'session-notes': 'Session Notes',
    'reflection': 'Reflection',
    'impression-notes': 'Impression Notes',
    'feedback-notes': 'What matched? What didn\'t?',
    'self-assessment': 'Self-Assessment',
    'accuracy-rating': 'Accuracy Rating',
    'your-impressions': 'Your Impressions',
    'target-revealed': '🎯 Target Revealed',
    'session-history': '📊 Session History',
    'card-history': '📊 Card Guessing History',
    'zener-history': '📊 Zener History',
    'daily-exercises': 'Daily Training Exercises',
    'training-log': 'Training Log',
    'score-breakdown': 'Score Breakdown',
    'recommended-training': 'Recommended Training',
    'clair-profile': 'Your Clair Sense Profile',
    'next-trial': '▶ Next Trial',
    'save-session': '💾 Save Session',
    'save-next': '💾 Save & Next Round',
    'start-round': '🃏 Start New Round',
    'start-session': '⭕ Start New Session',
    'start-assessment': '🔮 Start Assessment',
    'view-results': '📊 View Results',
    'go-training': '🏋 Go to Training',
    'start-new-session': '✨ Start New Session',
    'continue-session': '▶ Continue Session',
    'continue-sensory': 'Continue to Sensory Data →',
    'continue-dimensions': 'Continue to Dimensions →',
    'continue-emotions': 'Continue to Emotions →',
    'reveal-target': '🔍 Reveal Target',
    'log-complete': '✓ Log Complete',
    'no-sessions': 'No sessions yet. Start your first session!',
    'no-rounds': 'No rounds yet. Start guessing!',
    'no-exercises': 'No exercises logged yet.',
    'complete-assessment': 'Complete the assessment first to see personalized exercises.',
    'no-assessment': 'No assessment data found. Complete the assessment first.',
    'select-symbol': 'Please select a symbol before submitting.',
    'select-suit-rank': 'Please select both a suit and a rank before revealing.',
    'need-10-trials': 'Need at least 10 trials for chi-square analysis.',
    'chi-sig': '✅ Statistically significant! χ² = {chi2} (critical: {critical})',
    'chi-ns': '⚠ Approaching significance. χ² = {chi2} (critical: {critical})',
    'chi-low': 'Not significant. χ² = {chi2} (critical: {critical})',
    // Zener
    'zener-title': '⭕ Zener Symbols',
    'zener-subtitle': '— ESP Trainer',
    'zener-desc': 'Classic ESP research using 5 symbols. Random chance is 20% — sustained scores above 25% are noteworthy.',
    'zener-symbols-title': 'The 5 Zener Symbols',
    'circle': 'Circle',
    'cross': 'Cross',
    'waves': 'Waves',
    'square': 'Square',
    'star': 'Star',
    'trials-per-session': 'Trials per Session',
    'what-symbol': 'What symbol do you sense?',
    'focus-hidden': 'Focus on the hidden symbol. Select what your intuition tells you.',
    'correct': '🎯 Correct!',
    'incorrect': '❌ Incorrect — Target was {sym}',
    'you-guessed': 'You guessed: {guess}  |  Target: {target}',
    'excellent': '🌟 Excellent — Well above chance!',
    'above-chance': '👍 Above chance — Good work!',
    'near-chance': '👁 Near chance — Keep practicing!',
    'below-chance': '📉 Below chance — Don\'t be discouraged.',
    'zener-correct': 'Correct',
    'zener-total': 'Total',
    'zener-all-miss': 'No correct guesses',
    // Card
    'card-title': '🃏 Card Guessing',
    'card-subtitle': '— ESP Trainer',
    'card-desc': 'Focus on the card back, then record your psychic impression of the hidden card. Test your clairvoyance!',
    'how-to-play': 'How to Play',
    'deck-type': 'Deck Type',
    'full-deck': 'Full Deck (52 cards)',
    'simplified': 'Simplified (4 suits × 10)',
    'what-card': 'What card do you sense?',
    'focus-card': 'Focus on the card back. Select the suit and rank your impression points to.',
    'suit': 'Suit',
    'rank': 'Rank',
    'spades': 'Spades',
    'hearts': 'Hearts',
    'diamonds': 'Diamonds',
    'clubs': 'Clubs',
    'exact-match': '🎯 Exact Match!',
    'same-suit-badge': '👍 Same Suit!',
    'same-color-badge': '👁 Same Color',
    'miss-badge': '❌ Miss',
    // RV Trainer
    'rv-title': '🔮 Psychic101',
    'rv-subtitle': '— RV Trainer',
    'rv-desc': 'Practice Controlled Remote Viewing (CRV) with randomized targets. Each session gives you a target code — record your impressions, then reveal the target to compare.',
    // RV blind-target protocol + practice insights (v1.9.3)
    'rv-source-title': '🎯 Target Source',
    'rv-source-random': '🎲 Random target',
    'rv-source-community': '🌐 Community code',
    'rv-community-label': 'External target code',
    'rv-community-placeholder': 'Paste the target code from your source (e.g. an r/remoteviewing weekly target)',
    'rv-community-hint': 'The app runs the same blind protocol. After the session, compare your impressions with the real target from your source.',
    'rv-community-required': 'Please enter the external target code (or switch to a random target).',
    'rv-community-reveal': '🌐 This session used an external target code — the app can\'t reveal it. Compare your impressions with the real target from your source, then rate the session below.',
    'rv-tcat-label': 'What kind of target was it?',
    'rv-tcat-person': 'Person',
    'rv-tcat-place': 'Place',
    'rv-tcat-object': 'Object',
    'rv-tcat-nature': 'Nature',
    'rv-tcat-structure': 'Structure',
    'rv-tcat-abstract': 'Abstract',
    'rv-tcat-unknown': 'Unknown',
    'rv-tcat-unspecified': 'Unspecified',
    'analyzer-insights-title': '📈 Practice Insights',
    'analyzer-insights-rv-cats': 'Remote viewing — average rating by target type',
    'analyzer-insights-rv-source': 'Remote viewing — by target source',
    'analyzer-insights-zener': 'Zener — hit rate by symbol',
    'analyzer-insights-trend-up': 'Improving',
    'analyzer-insights-trend-down': 'Declining',
    'analyzer-insights-trend-flat': 'Steady',
    'analyzer-insights-empty': 'No RV ratings or Zener sessions yet — insights appear once you have practice data.',
    // Community & targets page (v1.9.5)
    'community-hero-title': '🌐 Practice with the Community',
    'community-hero-desc': 'Blind targets make practice real. Grab a target code from one of these community sources, run it through the Remote Viewing Trainer, and see what you pick up.',
    'community-how-title': 'How to use community targets',
    'community-how-1': '<strong>Pick a source</strong> below and copy its target code or ID.',
    'community-how-2': '<strong>Open the <a href="rv-trainer.html">Remote Viewing Trainer</a></strong> and choose "🌐 Community code".',
    'community-how-3': '<strong>Paste the code</strong> and run the full blind protocol — ideogram, sensory data, dimensions, emotions.',
    'community-how-4': '<strong>Compare</strong> your impressions with the real target from the source, then rate the session.',
    'community-how-5': '<strong>Track</strong> your hits by target type in the Signal Line Analyzer.',
    'community-resources-title': 'Where to find targets',
    'community-r-rv-name': 'r/remoteviewing',
    'community-r-rv-desc': 'The main remote-viewing subreddit — community, weekly practice, and discussion.',
    'community-r-pythia-name': 'Pythia',
    'community-r-pythia-desc': 'A free target bot from the r/remoteviewing mod team. Targets come with an image for feedback.',
    'community-r-rvlink-name': 'RVLink target pools',
    'community-r-rvlink-desc': 'An aggregator of large practice-target pools — Distant Viewing alone has 9,600+ targets.',
    'community-r-wiki-name': 'r/remoteviewing wiki — target practice',
    'community-r-wiki-desc': 'A curated list of practice targets and resources from the subreddit wiki.',
    'community-r-rvpo-name': 'RemoteViewers.org',
    'community-r-rvpo-desc': 'A general remote-viewing resource — history, methods, training tools, and session evaluation.',
    'community-note-title': 'A note before you go',
    'community-note': 'These are independent, community-run sites — Psychic101 doesn\'t run or endorse them, and their scientific credibility varies (see <a href="about.html#science">The Science, Honestly</a>). Links open in a new tab; clicking one shares no data with us. Practice playfully — a "miss" is just data, not failure.',
    'community-callout-title': 'Practice with community targets',
    'community-callout-desc': 'Blind target codes from r/remoteviewing, Pythia, and target pools — paste them into the RV Trainer.',
    'rv-community-where': 'Need a target code? Browse community sources →',
    'how-it-works': 'How It Works',
    'crv-step1': 'Get a target code — a random 8-digit number linked to a hidden image',
    'crv-step2': 'Draw your ideogram — let your hand move freely to capture the gestalt',
    'crv-step3': 'Record impressions — sensory data, dimensions, colors, emotions',
    'crv-step4': 'Reveal & compare — see the target and rate your accuracy',
    'crv-step5': 'Review & improve — track your progress over time',
    'quick-tips': 'Quick Tips',
    'rv-tip1': 'Relax before starting — take 3 deep breaths',
    'rv-tip2': 'Repete the target code silently: "the target is a key, not a puzzle"',
    'rv-tip3': 'Record everything — even if it seems silly',
    'rv-tip4': 'Don\'t force or guess — let impressions come naturally',
    'rv-tip5': 'Watch for AOL (analytical overlays) — label them and move on',
    'step1-ideogram': 'Step 1 — Ideogram',
    'ideogram-desc': 'Repete the target code silently. Let your hand move freely on the canvas below. The resulting mark is your <strong>ideogram</strong> — the gestalt of the target.',
    'ideogram-category': 'Ideogram Category',
    'ideogram-notes': 'Ideogram Notes',
    'ideogram-placeholder': 'What does the ideogram suggest? Describe the shape, feel, and initial impressions...',
    'step2-sensory': 'Step 2 — Sensory Data (A/B)',
    'sensory-desc': 'Record raw sensory impressions. What do you <strong>see, hear, feel, smell, taste</strong>? Keep it factual — no interpretation yet.',
    'visual': '👁 Visual',
    'auditory': '👂 Auditory',
    'tactile': '✋ Tactile / Kinesthetic',
    'olfactory': '👃 Olfactory',
    'gustatory': '👅 Gustatory',
    'aol': '⚠️ Analytical Overlays (AOL)',
    'step3-dimensions': 'Step 3 — Dimensions & Colors',
    'dimensions-desc': 'Estimate the size, shape, and color palette of the target. Think in terms of relative scale.',
    'size-scale': 'Size / Scale',
    'shape-form': 'Shape / Form',
    'colors': 'Colors',
    'motion-energy': 'Motion / Energy',
    'step4-emotions': 'Step 4 — Emotions & Conceptualization',
    'emotions-desc': 'What feelings does the target evoke? What is the overall "vibe"? Now you may begin to form a conceptual understanding.',
    'emotional-tone': 'Emotional Tone',
    'overall-vibe': 'Overall Vibe / Atmosphere',
    'conceptualization': 'Conceptualization',
    'session-duration': 'Session Duration',
    'compare-impressions': 'Compare your impressions with the actual target. Be honest in your self-assessment.',
    // Clair
    'clair-title': '👁 Clair Sense ID',
    'clair-subtitle': '— Assessment',
    'clair-desc': 'Discover your dominant Clair sense through a 16-question assessment. Each sense gets 2 questions rated on a 1–5 scale.',
    'clair-senses-title': 'The 8 Clair Senses',
    'clairvoyance': 'Clairvoyance',
    'clairvoyance-desc': 'Clear seeing, visual impressions',
    'clairaudience': 'Clairaudience',
    'clairaudience-desc': 'Clear hearing, auditory impressions',
    'clairsentience': 'Clairsentience',
    'clairsentience-desc': 'Clear feeling, tactile/emotional sensations',
    'claircognizance': 'Claircognizance',
    'claircognizance-desc': 'Clear knowing, information without source',
    'clairalience': 'Clairalience',
    'clairalience-desc': 'Clear smelling, scent impressions',
    'clairgustance': 'Clairgustance',
    'clairgustance-desc': 'Clear tasting, flavor impressions',
    'clairempathy': 'Clairempathy',
    'clairempathy-desc': 'Clear empathy, absorbing others\' emotions',
    'clairambience': 'Clairambience',
    'clairambience-desc': 'Clear ambience, sensing energy of places',
    'dominant-sense': 'Your dominant Clair sense is: {icon} {name} ({desc}).<br>This is your strongest channel for psychic perception. Focus training here first.',
    'focus-dominant': 'Focus on strengthening your dominant sense first, then cross-train the others.',
    'rating-never': 'Never',
    'rating-rarely': 'Rarely',
    'rating-sometimes': 'Sometimes',
    'rating-often': 'Often',
    'rating-always': 'Always',
    'never': 'Never',
    'rarely': 'Rarely',
    'sometimes': 'Sometimes',
    'often': 'Often',
    'always': 'Always',
    'dominant-desc': 'This is your strongest channel for psychic perception. Focus training here first.',
    'training-focus': 'Focus on strengthening your dominant sense first, then cross-train the others.',
    'training-exercises-below': 'Here are your personalized exercises below.',
    'complete-assessment-first': 'Complete the assessment first to see personalized exercises.',
    'no-exercises-logged': 'No exercises logged yet.',
    'no-assessment-data': 'No assessment data found. Complete the assessment first.',
    // Hub
    'hub-title': '🔮 Psychic101',
    'hub-subtitle': '— Suite',
    'hero-title': 'Psychic Development Suite',
    'hero-desc': 'Explore and develop your psychic abilities through structured practice, journaling, and analysis.',
    'section-rv': '🎯 Remote Viewing',
    'quick-start-title': '🚀 Quick Start',
    'section-esp': '🃏 ESP Training',
    'section-play': '🎮 Play & Explore',
    'section-journal': '📖 Journaling & Tracking',
    'section-prep': '🧘 Preparation & Analysis',
    // ── Intuition Dice ──
    'dice-title': 'Intuition Dice',
    'dice-desc': 'A quick psychic check-in. Focus on a number, roll the dice, and see if your intuition can influence the outcome.',
    'dice-desc-hub': 'Focus on a number, roll the dice, see if your intuition influenced the outcome.',
    'dice-how-title': 'How It Works',
    'dice-step1': 'Pick a number from 1 to 6 in your mind',
    'dice-step2': 'Tap the dice to roll — focus on your number',
    'dice-step3': 'See if your intuition influenced the result',
    'dice-step4': 'Track your streak and accuracy over time',
    'dice-tip1': 'Relax and let your intuition guide you. Don\'t force it — just feel.',
    'dice-total-rolls': 'Total Rolls',
    'dice-hits': 'Hits',
    'dice-accuracy': 'Accuracy',
    'dice-best-streak': 'Best Streak',
    'dice-roll-btn': '🎲 Roll the Dice',
    'dice-focus-title': 'Focus on Your Number',
    'dice-focus-desc': 'Think of a number from 1 to 6. Then tap the dice to roll.',
    'dice-tap-roll': 'Tap the dice to roll',
    'dice-hit-title': '🎯 Connection!',
    'dice-miss-title': '🎲 No Match',
    'dice-your-number': 'Your number was:',
    'dice-dice-showed': 'The dice showed:',
    'dice-roll-again': '🎲 Roll Again',
    'dice-history-title': '📊 Roll History',
    'dice-hit-message': '🎯 Hit!',
    'dice-miss-message': '🎲 Miss',
    'dice-correct-bonus': '+10 points',
    'dice-miss-penalty': '+1 point',
    // ── Color Sense ──
    'color-title': 'Color Sense',
    'color-desc': 'A color flashes briefly — can your inner eye see it?',
    'color-desc-hub': 'A color flashes briefly — can your inner eye see it?',
    'color-how-title': 'How It Works',
    'color-step1': 'A color fills the screen briefly',
    'color-step2': 'It disappears — close your eyes and sense it',
    'color-step3': 'Pick the color you sensed from the palette',
    'color-step4': 'Track your clairvoyance accuracy',
    'color-tip1': 'Don\'t try to remember — try to sense it from within.',
    'color-total-rounds': 'Rounds',
    'color-hits': 'Hits',
    'color-accuracy': 'Accuracy',
    'color-level': 'Level',
    'color-start-btn': '🎨 Start',
    'color-waiting': 'Getting ready...',
    'color-guess-title': 'What color did you sense?',
    'color-guess-desc': 'Close your eyes, sense it, then tap your answer.',
    'color-actual': 'Actual',
    'color-sensed': 'You Sensed',
    'color-hit-title': '🎯 Perfect Vision!',
    'color-miss-title': '🎨 Close, Keep Going!',
    'color-next-btn': '🎨 Next Round',
    // ── Mind Reader ──
    'mind-title': 'Mind Reader',
    'mind-desc': 'A solo telepathy challenge. Think of a symbol, then try to read your own mind a moment later.',
    'mind-desc-hub': 'Think of a symbol, then try to read your own mind a moment later.',
    'mind-how-title': 'How It Works',
    'mind-step1': 'Pick a symbol and focus on it intensely',
    'mind-step2': 'The screen clears — send the image to your subconscious',
    'mind-step3': 'Try to "read" what symbol you chose',
    'mind-step4': 'See if your mind can transmit to itself',
    'mind-tip1': 'Focus on the feeling of the symbol, not its name.',
    'mind-total-rounds': 'Rounds',
    'mind-hits': 'Hits',
    'mind-accuracy': 'Accuracy',
    'mind-best-streak': 'Best Streak',
    'mind-start-btn': '🧠 Start Round',
    'mind-pick-title': 'Choose a Symbol',
    'mind-pick-desc': 'Tap one — then focus on it with all your mind.',
    'mind-focus-text': 'Focus on this symbol...',
    'mind-focus-sub': 'Send it deep into your mind',
    'mind-ready-btn': 'I\'m Ready to Read',
    'mind-read-title': 'What symbol do you sense?',
    'mind-read-desc': 'Don\'t think — just tap what comes to mind.',
    'mind-sent': 'Sent',
    'mind-received': 'Received',
    'mind-hit-title': '🧠 Mind Connected!',
    'mind-miss-title': '🧠 Signal Faded',
    'mind-next-btn': '🧠 Next Round',
    // ── Focus Orb ──
    'orb-title': 'Focus Orb',
    'orb-desc': 'A concentration exercise. Keep your focus on the orb — how long can you maintain it?',
    'orb-desc-hub': 'A concentration exercise — how long can you maintain focus?',
    'orb-how-title': 'How It Works',
    'orb-step1': 'Stare at the glowing orb without blinking',
    'orb-step2': 'The orb will drift — follow it with your eyes',
    'orb-step3': 'When you lose focus, tap to reset',
    'orb-step4': 'Beat your best focus time',
    'orb-tip1': 'Sustained focus is the foundation of all psychic abilities.',
    'orb-sessions': 'Sessions',
    'orb-best': 'Best Time',
    'orb-avg': 'Average',
    'orb-total': 'Total Focus',
    'orb-start-btn': '🔮 Begin Focus',
    'orb-focus-label': 'Focus Time',
    'orb-tap-lose': 'Tap if you lose focus',
    'orb-end-btn': 'End Session',
    'orb-focus-duration': 'Focus Duration',
    'orb-again-btn': '🔮 Try Again',
    // ── Energy Pulse ──
    'pulse-title': 'Energy Pulse',
    'pulse-desc': 'Can you sense the rhythm? A subtle energy pulses — try to feel when it peaks.',
    'pulse-desc-hub': 'Can you sense the rhythm? Feel when the energy peaks.',
    'catcher-desc-hub': 'Capture your dreams with tags, voice input, and mood tracking.',
    'tele-desc-hub': 'Two players, same room. Can you sense your partner\'s emoji?',
    'pulse-how-title': 'How It Works',
    'pulse-step1': 'A visual pulse begins — close your eyes and sense it',
    'pulse-step2': 'When you feel the energy peak, tap the screen',
    'pulse-step3': 'See how close your sense was to the actual peak',
    'pulse-step4': 'Train your sensitivity to subtle energy shifts',
    'pulse-tip1': 'Don\'t watch for the pulse — feel it in your body.',
    'pulse-rounds': 'Rounds',
    'pulse-perfect': 'Perfect',
    'pulse-avg-offset': 'Avg Offset',
    'pulse-level': 'Level',
    'pulse-start-btn': '⚡ Start Pulse',
    'pulse-instruction': 'Close your eyes. Feel the pulse. Tap when it peaks.',
    'pulse-tap-btn': '⚡ I Feel It!',
    'pulse-offset': 'Offset from peak',
    'pulse-next-btn': '⚡ Next Pulse',
    'hub-activity-title': '📋 Recent Activity',
    'hub-entries': 'entries',
    'hub-sessions': 'sessions',
    'hub-no-activity': 'No activity yet. Start a session!',
    'hub-no-activity-title': 'No activity yet',
    'hub-no-activity-desc': 'Start your first session to see progress here.',
    'hub-no-activity-cta': 'Start Intuition Dice →',
    'launch': 'Launch →',
    'rv-trainer-title': 'Remote Viewing Trainer',
    'rv-trainer-desc': 'Full CRV protocol: ideogram → sensory data → dimensions → emotions → reveal.',
    'random-viewer-title': 'Random Object Viewer',
    'random-viewer-desc': 'Blind targets from Wikipedia and random images. Practice with unpredictable subjects.',
    'partner-title': 'Partner Platform',
    'partner-desc': 'Coordinate sessions with a partner. One holds, one views. Compare results.',
    'card-guess-title': 'Card Guessing Trainer',
    'card-guess-desc': 'Guess playing cards from a shuffled deck. Track accuracy by suit and rank.',
    // Card Guessing extra
    'card-history-title': '📊 Session History',
    'card-start': '▶ Start Session',
    'card-step1': 'Choose your deck type',
    'card-step2': 'Focus on the card back',
    'card-step3': 'Record your impression',
    'card-step4': 'Reveal the card',
    'card-step5': 'Finish the session and review your score',
    'card-session-size': 'Guesses per Session',
    'card-guess-of': 'Guess',
    'card-next': '⏭ Next Card',
    'card-session-notes': 'Session Notes',
    'share-score': '📣 Share Score',
    'share-card-text': 'I scored {score}/{total} on Card Guessing in Psychic101 — can you beat me? 🔮',
    'share-zener-text': 'I scored {score}/{total} on Zener Symbols in Psychic101 — can you beat me? 🔮',
    'share-profile-text': 'I reached level {level} ({rank}) in Psychic101 — can you keep up? 🔮',
    'challenge-beat': '🔥 Beat them!',
    'catcher-voice-note': '🎤 Voice input is processed by your browser\'s speech-recognition service (e.g., Google) and is not stored on this site.',
    'catcher-empty': 'No dreams logged yet. Sweet dreams! 🌙',
    'profile-week-xp': 'XP This Week',
    'profile-week-sessions-lbl': 'Sessions This Week',
    'profile-best-streak': 'Best Streak',
    // Backup, recap & streak freezes (v1.9.0)
    'backup-title': '💾 Your Data & Backup',
    'backup-desc': 'Everything lives in this browser only. If you clear site data it is gone for good — download a backup file now and then to keep your journal and progress safe.',
    'backup-export': '⬇️ Export Backup',
    'backup-import': '⬆️ Import Backup',
    'backup-exported': '✅ Backup file downloaded. Store it somewhere safe!',
    'backup-imported': '✅ Backup imported ({n} items). Reloading…',
    'backup-invalid': '❌ That file is not a valid Psychic101 backup.',
    'backup-confirm': 'Importing will replace your current Psychic101 data with the backup. Continue?',
    'recap-title': '🌟 Your Week in Psychic101',
    'recap-days': 'days practiced',
    'recap-xp': 'XP earned',
    'recap-sessions': 'sessions',
    'recap-top': 'Top focus',
    'recap-streak-alive': '🔥 {n}-day streak — keep it going!',
    'recap-streak-broken': 'Streak paused — every new day is a fresh start 🌱',
    'recap-freezes': '🛡️ {n}/2 streak freezes',
    'recap-share': '📣 Share my week',
    'recap-share-text': 'My week on Psychic101: {days} practice days, {xp} XP, {sessions} sessions. Top focus: {top} 🔮',
    'freezes-title': '🛡️ Streak Freezes',
    'freezes-desc': 'Earn one freeze for every 7-day streak (up to 2). A freeze automatically covers a missed day, so your streak survives.',
    'comeback-title': '💪 Comeback Challenge',
    'comeback-active': 'Your {n}-day streak ended. {remaining} more practice day(s) to earn a bonus streak freeze + 30 XP!',
    'comeback-done': '🎉 Comeback complete! Bonus streak freeze earned.',
    'reveal-card': '🔍 Reveal Card',
    'simplified-deck': 'Simplified Deck',
    'zener-title-hub': 'Zener Symbol Trainer',
    'zener-desc-hub': 'Classic ESP research with 5 Zener symbols. 25-trial sessions with chi-square analysis.',
    // Zener extra
    'chi-analysis': 'Chi-Square Analysis',
    'submit-guess': 'Submit Guess',
    'sym-circle': '○ Circle',
    'sym-cross': '✚ Cross',
    'sym-square': '□ Square',
    'sym-star': '★ Star',
    'sym-waves': '≋ Waves',
    'zener-guess-desc': 'Focus on the hidden symbol. What do you perceive?',
    'zener-guess-title': 'Guess the Symbol',
    'zener-history-title': '📊 Session History',
    'zener-start': '▶ Start Session',
    'clair-id-title': 'Clair Sense Identifier',
    'clair-id-desc': 'Discover your dominant Clair sense through guided exercises.',
    'journal-title': 'Psychic Journal',
    'journal-desc': 'Record impressions, experiences, and synchronicities. Tag and search entries.',
    'dream-title': 'Dream Tracker',
    'dream-desc': 'Log dreams, tag symbols, identify precognitive hits. Review patterns over time.',
    'dream-log-btn': '📋 Dream Log',
    'grounding-title': 'Grounding Coach',
    'grounding-desc': 'Guided grounding: 5-4-3-2-1 technique, rooting visualization, breath work.',
    'analyzer-title': 'Signal Line Analyzer',
    'analyzer-desc': 'Analyze data across all apps. Track accuracy trends, AOL frequency, peak times.',
    // Analyzer extra
    'analyzer-overview': 'Overview',
    'analyzer-overview-desc': 'This dashboard aggregates data from all your psychic training apps to reveal patterns and trends.',
    'analyzer-data-sources': 'Data Sources',
    'analyzer-accuracy': 'Accuracy by App',
    'analyzer-peak-times': 'Peak Activity Times',
    'analyzer-aol': 'AOL Frequency',
    'analyzer-refresh': '🔄 Refresh',
    'analyzer-refresh-btn': '🔄 Refresh Analysis',
    'analyzer-loading': 'Loading data...',
    'analyzer-aol-high': 'Strong signal — keep it up!',
    'analyzer-aol-med': 'Moderate signal — keep practicing',
    'analyzer-aol-low': 'Weak signal — try grounding before sessions',
    'analyzer-no-data': 'No data yet. Start some sessions first!',
    'analyzer-no-journal-data': 'No journal entries yet. Log some experiences first.',
    'analyzer-records': 'records',
    'analyzer-rv': 'RV Trainer',
    'analyzer-card': 'Card Guessing',
    'analyzer-zener': 'Zener Symbols',
    'analyzer-random': 'Random Viewer',
    'analyzer-partner': 'Partner Platform',
    'analyzer-dial': 'Dial Trainer',
    'os-total-sessions': 'Total Sessions',
    'os-avg-rating': 'Avg Rating',
    'os-journal-entries': 'Journal Entries',
    'os-dream-entries': 'Dream Entries',
    // Journal
    'journal-title': 'Psychic Journal',
    'journal-desc': 'Record impressions, experiences, and synchronicities. Track verification over time.',
    'journal-new': 'New Entry',
    'journal-new-btn': '✨ New Entry',
    'journal-new-desc': 'Record a psychic impression, experience, or synchronicity.',
    'journal-new-entry': 'New Entry',
    'journal-entries': '📋 Entries',
    'journal-view-entries': '📋 View Entries',
    'journal-confirmed': 'Confirmed',
    'journal-partial': 'Partial',
    'journal-unverified': 'Unverified',
    'entry-title': 'Title',
    'entry-date': 'Date',
    'entry-category': 'Category',
    'entry-impression': 'Impression / Experience',
    'entry-context': 'Context',
    'entry-outcome': 'Outcome / Result',
    'entry-verification': 'Verification',
    'save-entry': '💾 Save Entry',
    'cat-premonition': 'Premonition',
    'cat-clairvoyance': 'Clairvoyance',
    'cat-clairsentience': 'Clairsentience',
    'cat-clairaudience': 'Clairaudience',
    'cat-synchronicity': 'Synchronicity',
    'cat-remote-viewing': 'Remote Viewing',
    'cat-dream': 'Dream',
    'cat-other': 'Other',
    'ver-confirmed': 'Confirmed',
    'ver-partial': 'Partial',
    'ver-incorrect': 'Incorrect',
    'ver-unverified': 'Unverified',
    'filter-all': 'All',
    // Grounding
    'grounding-title': 'Grounding Coach',
    'grounding-desc': 'Grounding techniques to stabilize your energy before and after psychic work.',
    'grounding-why': 'Why Ground?',
    'grounding-why-desc': 'Grounding helps you stay centered, prevents energy drain, and improves signal clarity.',
    'grounding-techniques': 'Techniques',
    'grounding-history': '📊 Session History',
    'gh-sessions': 'Sessions',
    'tech-54321': '5-4-3-2-1 Sensory',
    'tech-54321-desc': 'Name 5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you taste.',
    'tech-rooting': 'Rooting Visualization',
    'tech-rooting-desc': 'Visualize roots growing from your feet into the earth.',
    'tech-breath': '4-7-8 Breath Work',
    'tech-breath-desc': 'Breathe in 4s, hold 7s, exhale 8s. Repeat 4 cycles.',
    'tech-body-scan': 'Body Scan',
    'tech-body-scan-desc': 'Progressively relax each body part from head to toe.',
    'senses-label': 'Name 5 things you SEE:',
    'senses-label-see': 'Name 5 things you SEE:',
    'senses-label-feel': 'Name 4 things you FEEL:',
    'senses-label-hear': 'Name 3 things you HEAR:',
    'senses-label-smell': 'Name 2 things you SMELL:',
    'senses-label-taste': 'Name 1 thing you TASTE:',
    'senses-step-see': 'Notice 5 things you can SEE around you',
    'senses-step-see-desc': 'Look around and identify 5 distinct visual details — colors, shapes, objects, or patterns.',
    'senses-step-feel': 'Notice 4 things you can FEEL',
    'senses-step-feel-desc': 'Pay attention to physical sensations — the chair against your back, air on your skin, your feet on the floor.',
    'senses-step-hear': 'Notice 3 things you can HEAR',
    'senses-step-hear-desc': 'Listen for sounds near and far — traffic, birds, the hum of electronics, your own breathing.',
    'senses-step-smell': 'Notice 2 things you can SMELL',
    'senses-step-smell-desc': 'Identify scents in your environment. If none are present, recall 2 favorite smells.',
    'senses-step-taste': 'Notice 1 thing you can TASTE',
    'senses-step-taste-desc': 'Notice the taste in your mouth. If nothing, take a sip of water and focus on its flavor.',
    'senses-next': 'Next →',
    'rooting-step1': 'Close your eyes. Feel your feet on the ground.',
    'rooting-step1-desc': 'Stand or sit comfortably. Press your feet firmly into the floor and notice the contact.',
    'rooting-step2': 'Visualize roots growing from your feet deep into the earth.',
    'rooting-step2-desc': 'Imagine thick roots extending downward, anchoring you to the solid ground beneath.',
    'rooting-step3': 'Feel the earth\'s stability supporting you.',
    'rooting-step3-desc': 'Sense the weight and steadiness of the planet holding you. You are grounded and secure.',
    'rooting-step4': 'Breathe deeply. With each inhale, draw stability up through the roots.',
    'rooting-step4-desc': 'Imagine calm, steady energy rising from the earth through your roots into your body.',
    'rooting-step5': 'You are grounded, centered, and ready.',
    'rooting-step5-desc': 'Take a final deep breath. When ready, slowly open your eyes, carrying this grounded feeling with you.',
    'rooting-next': 'Next →',
    'rooting-notes-label': 'How do you feel after grounding?',
    'breath-desc': 'Breathe in for 4 seconds, hold for 7, exhale for 8.',
    'breath-ready': 'Ready? Press Start to begin.',
    'breath-inhale': 'Breathe In...',
    'breath-hold': 'Hold...',
    'breath-exhale': 'Breathe Out...',
    'breath-start': '▶ Start',
    'scan-step-head': 'Focus on your head. Release tension.',
    'scan-step-head-desc': 'Notice any tightness in your scalp, forehead, or jaw. Breathe into these areas and let go.',
    'scan-step-face': 'Move to your face. Soften your expression.',
    'scan-step-face-desc': 'Relax your eyes, cheeks, nose, and lips. Let your face become smooth and calm.',
    'scan-step-neck': 'Relax your neck and throat.',
    'scan-step-neck-desc': 'Release any tension in your neck muscles. Let your head rest lightly.',
    'scan-step-shoulders': 'Drop your shoulders. Let go of any weight.',
    'scan-step-shoulders-desc': 'We often carry stress in our shoulders. Consciously lower them and breathe into the area.',
    'scan-step-arms': 'Relax your arms, wrists, and hands.',
    'scan-step-arms-desc': 'Feel your arms become heavy and loose. Unclench your fingers.',
    'scan-step-chest': 'Breathe into your chest. Feel it expand.',
    'scan-step-chest-desc': 'Notice your breath filling your chest. Let each exhale release any held emotion.',
    'scan-step-stomach': 'Softening your stomach and abdomen.',
    'scan-step-stomach-desc': 'Let your belly be soft and relaxed. Breathe deeply into your core.',
    'scan-step-legs': 'Relax your legs, knees, and calves.',
    'scan-step-legs-desc': 'Feel your legs become heavy and still. Release any tension in your thighs and knees.',
    'scan-step-feet': 'Finally, relax your feet and toes.',
    'scan-step-feet-desc': 'Notice the warmth in your feet. Unclench your toes. You are fully relaxed.',
    'scan-next': 'Next →',
    // Dream Tracker
    'dream-title': 'Dream Tracker',
    'dream-desc': 'Log dreams, tag symbols, identify precognitive hits.',
    'dream-new': 'New Dream',
    'dream-new-btn': '✨ Log Dream',
    'dream-new-desc': 'Record a dream you remember. Include symbols, emotions, and any precognitive elements.',
    'dream-new-entry': 'New Dream Entry',
    'dream-entries': '📋 Dream Log',
    'dream-view-btn': '📋 View Dreams',
    'dream-entry-title': 'Dream Entry',
    'dream-date': 'Date',
    'dream-description': 'Description',
    'dream-mood': 'Mood',
    'dream-symbols': 'Symbols',
    'dream-type': 'Dream Type',
    'dream-precog': 'Precognitive',
    'dream-precog-status': 'Precognitive Status',
    'dream-precog-event': 'Event That Confirmed/Disproved',
    'save-dream': '💾 Save Dream',
    'dream-total': 'Total',
    'dream-precog': 'Precognitive',
    'dream-hits': 'Hits',
    'dream-lucid': 'Lucid',
    'mood-happy': '😊 Happy',
    'mood-fear': '😨 Fear',
    'mood-neutral': '😐 Neutral',
    'mood-sad': '😢 Sad',
    'mood-amazed': '😲 Amazed',
    'mood-peaceful': '😌 Peaceful',
    'sym-water': '💧 Water',
    'sym-flying': '🕊 Flying',
    'sym-falling': '📉 Falling',
    'sym-teeth': '🦷 Teeth',
    'sym-naked': '👤 Naked',
    'sym-chase': '🏃 Being Chased',
    'sym-house': '🏠 House',
    'sym-animals': '🐾 Animals',
    'sym-death': '💀 Death',
    'sym-birth': '👶 Birth',
    'sym-deceased': '👻 Deceased Person',
    'sym-journey': '🗺 Journey',
    'type-normal': 'Normal',
    'type-lucid': 'Lucid',
    'type-precog': 'Precognitive',
    'type-prophetic': 'Prophetic',
    'type-nightmare': 'Nightmare',
    'type-recurring': 'Recurring',
    'precog-pending': 'Pending',
    'precog-hit': 'Hit',
    'precog-miss': 'Miss',
    // Random Viewer
    'random-viewer-title': 'Random Object Viewer',
    'random-viewer-desc': 'Blind targets from Wikipedia and random images. Practice with unpredictable subjects.',
    'rv-how-to': 'How It Works',
    'rv-step1': 'Generate a target code',
    'rv-step2': 'Choose target type (image or article)',
    'rv-step3': 'Focus and record impressions',
    'rv-step4': 'Reveal the target',
    'rv-step5': 'Rate your accuracy',
    'rv-target-code': 'Target Code',
    'rv-target-type': 'Target Type',
    'tt-image': '🖼 Random Image',
    'tt-wikipedia': '📖 Wikipedia Article',
    'rv-generate': '🎲 Generate Target',
    'rv-focus-instruction': 'Focus on the target code. Record your impressions below.',
    'rv-impressions': 'Impressions',
    'rv-reflection': 'Reflection',
    'rv-reveal': '🔍 Reveal Target',
    'rv-click-reveal': 'Click to reveal the target',
    'rv-rate': 'Rate Accuracy',
    'rv-no-rating': 'No rating given',
    'rv-save-next': '💾 Save & Next',
    'rv-sessions': 'Sessions',
    'rv-avg-rating': 'Avg Rating',
    'rv-best-rating': 'Best Rating',
    'rv-history-title': '📊 Session History',
    // Partner
    'partner-title': 'Partner Platform',
    'partner-desc': 'Coordinate sessions with a partner. One holds, one views. Compare results.',
    'partner-how': 'How It Works',
    'partner-step1': 'Choose your role (Holder or Viewer)',
    'partner-step2': 'Holder sets a target and generates a code',
    'partner-step3': 'Viewer enters code and records impressions',
    'partner-step4': 'Compare results and rate accuracy',
    'partner-choose-role': 'Choose Your Role',
    'partner-emoji-mode': '🎭 Emoji Mode (pick from 8 emojis)',
    'partner-select-emoji': 'Please select an emoji target',
    'role-holder': '🎯 Holder',
    'role-holder-desc': 'You set the target and compare results',
    'role-viewer': '👁 Viewer',
    'role-viewer-desc': 'You receive the code and record impressions',
    'holder-set-target': 'Set Your Target',
    'holder-set-desc': 'Think of a specific object, place, or person. Be specific.',
    'holder-target-name': 'Target Description',
    'holder-target-details': 'Details (optional)',
    'holder-generate': '🎲 Generate Code',
    'holder-share-code': 'Share This Code',
    'holder-share-desc': 'Share this code with your viewer. Wait for them to send their impressions.',
    'holder-viewer-notes': 'Viewer\'s Impressions',
    'holder-wait': 'Waiting for viewer to send impressions...',
    'holder-compare': '🔍 Compare Results',
    'viewer-enter-code': 'Enter Session Code',
    'viewer-enter-desc': 'Enter the code your holder gave you.',
    'viewer-code-label': 'Session Code',
    'viewer-start': '▶ Start Viewing',
    'viewer-target-code': 'Target Code',
    'viewer-focus': 'Focus on the target code. Record your impressions.',
    'viewer-impressions': 'Impressions',
    'viewer-sensory': 'Sensory Data',
    'viewer-emotions': 'Emotions / Feelings',
    'viewer-your-impressions': 'Your Impressions',
    'viewer-share-impressions': 'Share Your Impressions',
    'viewer-share-desc': 'Copy these impressions and send them to your holder.',
    'viewer-done': '✅ Done — Send to Holder',
    'viewer-finish': '🔍 Finish',
    'comparison-title': '🔍 Comparison Results',
    'comparison-holder': 'Holder\'s Target',
    'comparison-viewer': 'Viewer\'s Impressions',
    'comp-rating': 'Accuracy Rating',
    'comp-rate-1': 'No match',
    'comp-rate-2': 'Slight connection',
    'comp-rate-3': 'Partial match',
    'comp-rate-4': 'Good match',
    'comp-rate-5': 'Excellent match!',
    'comp-notes': 'Notes on the match',
    'comp-save': '💾 Save Session',
    'partner-history': '📊 Session History',
    'partner-sessions': 'Sessions',
    'partner-avg-rating': 'Avg Rating',
    'partner-best': 'Best Rating',
    // Dial Trainer
    'dial-title': 'Dial Trainer',
    'dial-desc': 'Influence a random pointer on a -10 to +10 scale with your mind.',
    'dial-welcome': 'Welcome to Dial Trainer',
    'dial-instruction': 'A pointer starts at 0 and moves randomly every half-second. Choose a target (+10 or -10), then focus your mind to influence the pointer toward it.',
    'dial-choose-target': 'Choose Your Target',
    'dial-duration-label': 'Duration (seconds)',
    'dial-focus-title': 'Focus on the Dial',
    'dial-focus-desc': 'Try to influence the pointer toward',
    'dial-current': 'Current',
    'dial-elapsed': 'Elapsed',
    'dial-moves': 'Moves',
    'dial-toward': 'Toward',
    'dial-away': 'Away',
    'dial-neutral': 'Neutral',
    'dial-stop': '⏹ Stop Session',
    'dial-result': 'Session Results',
    'dial-target': 'Target',
    'dial-final': 'Final Position',
    'dial-difference': 'Difference',
    'dial-ratio': 'Toward Ratio',
    'dial-peak': 'Peak Position',
    'dial-strong': '🔥 Strong influence!',
    'dial-promising': '✨ Promising signal',
    'dial-slight': '👀 Slight influence',
    'dial-weak': '😐 No clear signal',
    'dial-history': '📊 History',
    'dial-sessions': 'Sessions',
    'dial-avg-ratio': 'Avg Toward %',
    'dial-best': 'Best Difference',
    'dial-start': '▶ Start Session',
    'dial-save': '💾 Save Session',
    'about-page': 'ℹ️ About',
    'about-hero-title': 'Your Psychic Development Toolkit',
    'about-hero-desc': 'A free, open-source suite of 18 apps designed to help you explore and develop psychic abilities through structured practice, journaling, and analysis.',
    'about-what-title': 'What is Psychic101?',
    'about-what-desc': 'Psychic101 is a collection of browser-based training tools for exploring extrasensory perception (ESP), remote viewing, and related psychic phenomena. Each app targets a specific skill or practice area, from classic Zener card exercises to full Controlled Remote Viewing (CRV) protocol sessions.',
    'about-what-philosophy': 'The project is built on a simple idea: attention and intuition are skills that grow with consistent, structured practice — much like any other skill. Whether psi phenomena are real is an open scientific question; the practice itself sharpens awareness and is enjoyable either way. The apps provide the framework; you provide the focus.',
    'about-privacy': 'This site does not track your data. Everything you see is stored locally in your browser. Released as open source for testing and educational purposes.',
    'about-apps-title': 'The Apps',
    'about-research-title': 'Research Foundation',
    'about-research-desc': 'The training methods in Psychic101 are grounded in decades of research, including:',
    'about-research-note': 'For detailed research, see <a href="https://github.com/ErezIsrael/psychic101/blob/main/research.md" target="_blank" rel="noopener">research.md</a> and <a href="https://github.com/ErezIsrael/psychic101/blob/main/TRAINING_TECHNIQUES.md" target="_blank" rel="noopener">TRAINING_TECHNIQUES.md</a> in the project repository.',
    // Honesty panel (v1.9.2)
    'science-title': '🔬 The Science, Honestly',
    'science-intro': 'You deserve the real picture — the interesting parts and the caveats both.',
    'science-solid-title': 'What has solid evidence',
    'science-solid-1': '<strong>Attention & body awareness:</strong> a 2025 pre-registered meta-analysis (29 RCTs, ~2,200 participants) found that mindfulness practice produces small-to-medium gains in interoception and attention. <a href="https://www.nature.com/articles/s41598-025-22661-4" target="_blank" rel="noopener">Treves et al., Scientific Reports</a>',
    'science-solid-2': '<strong>Dream recall:</strong> keeping a dream journal reliably improves dream recall — one of the most replicated findings in sleep research. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6378621/" target="_blank" rel="noopener">Study</a>',
    'science-contested-title': 'What is contested',
    'science-contested-1': '<strong>Psi & remote viewing:</strong> a 2024 registered-report meta-analysis of Ganzfeld studies reported effects that survived publication-bias checks <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11134153/" target="_blank" rel="noopener">(Tressoldi & Storm)</a>, but published critiques argue statistical errors inflated those effects <a href="https://doi.org/10.31156/jaex.26222" target="_blank" rel="noopener">(JAEX)</a>, and a 2025 review asks what psi research can and cannot claim <a href="https://doi.org/10.1080/09540261.2025.2466485" target="_blank" rel="noopener">(2025 review)</a>. Honest summary: small, contested effects — treat this as exploration, not evidence.',
    'science-scores-title': 'What our scores mean',
    'science-scores': 'Accuracy, streaks and levels are practice feedback — they help you notice patterns and stay curious. They are not proof that anyone has psychic powers, and we never present them that way.',
    'science-care': 'This is play, not therapy: Psychic101 makes no medical or mental-health claims. If any practice leaves you anxious or disoriented, take a break — a grounding exercise, some fresh air, or a conversation with someone you trust can help.',
    'science-hub-summary': '🔬 About the science — what\'s proven, what\'s play',
    'science-hub-1': 'Psychic101 is a practice playground. Some of what we train has solid science behind it — attention, body awareness, dream recall. Psi (ESP) and remote-viewing effects are genuine research subjects, but the results are small and contested.',
    'science-hub-2': 'Scores and stats here are practice feedback, not proof of powers. Explore, learn, have fun — believe what you like.',
    'science-hub-more': 'Read the full picture on the About page →',
    'about-how-title': 'How to Use',
    'about-how-1': '<strong>Start with Grounding</strong> — Use the Grounding Coach before each session to center yourself and reduce analytical overlay (AOL).',
    'about-how-2': '<strong>Practice daily</strong> — Consistency matters more than duration. Even 10 minutes a day builds skill over time.',
    'about-how-3': '<strong>Journal everything</strong> — Record impressions in the Psychic Journal, even if they seem silly. Patterns emerge over time.',
    'about-how-4': '<strong>Track your progress</strong> — Use the Signal Line Analyzer to see accuracy trends, identify peak activity times, and manage AOL.',
    'about-how-5': '<strong>Practice with partners</strong> — The Partner Platform lets you coordinate sessions with a friend for structured feedback.',
    'about-roadmap-title': 'Training Roadmap',
    'about-tech-title': 'Technical Details',
    'about-tech-1': '100% client-side — no server, no database, no tracking. Your data stays in your browser.',
    'about-tech-2': 'Built with vanilla HTML, CSS, and JavaScript — no frameworks, no dependencies.',
    'about-tech-3': 'Mobile-first responsive design — works on phones, tablets, and desktops.',
    'about-tech-4': 'Multilingual support — English, Hebrew, and Arabic (RTL).',
    'about-tech-5': 'Open source — available on <a href="https://github.com/ErezIsrael/psychic101" target="_blank">GitHub</a>.',
    // Legal pages
    'legal-privacy-title': 'Privacy Policy',
    'legal-terms-title': 'Terms of Service',
    'legal-accessibility-title': 'Accessibility Statement',
    'legal-last-updated': 'Last updated',
    'legal-privacy-heading': 'Privacy Policy',
    'legal-terms-heading': 'Terms of Service',
    'legal-accessibility-heading': 'Accessibility Statement',
    'legal-privacy-h1': '1. Data We Store',
    'legal-privacy-p1': 'Psychic101 stores data <strong>exclusively in your browser</strong> using <code>localStorage</code> or <code>sessionStorage</code>. No data is ever transmitted to a server, sent to any third party, or stored in a database.',
    'legal-privacy-p2': 'The types of data stored include:',
    'legal-privacy-li1': '<strong>Training data:</strong> Session results, accuracy scores, ratings from the Remote Viewing Trainer, Zener Symbol Trainer, Card Guessing Trainer, Dial Trainer, and Partner Platform.',
    'legal-privacy-li2': '<strong>Journal entries:</strong> Text you write in the Psychic Journal and Dream Tracker.',
    'legal-privacy-li3': '<strong>Assessment results:</strong> Your Clair Sense profile from the Clair Sense Identifier.',
    'legal-privacy-li4': '<strong>Grounding session logs:</strong> Records of grounding exercises completed.',
    'legal-privacy-li5': '<strong>Language preference:</strong> Your chosen language (English or Hebrew).',
    'legal-privacy-h2': '2. No Cookies',
    'legal-privacy-p3': 'Psychic101 does <strong>not</strong> use cookies. All persistent data is stored via <code>localStorage</code> or <code>sessionStorage</code>, which are browser-based storage mechanisms that keep data on your device only.',
    'legal-privacy-h3': '3. No Third-Party Services',
    'legal-privacy-p4': 'Psychic101 does not load any external scripts, analytics, advertising, or tracking services. Two features fetch random training targets over the network when you use them: the <strong>Random Object Viewer</strong> requests random article summaries from the Wikipedia API and random images from picsum.photos, and the <strong>Remote Viewing Trainer</strong> displays random images from picsum.photos. These requests carry no personal data — your practice data never leaves your device.',
    'legal-privacy-p4b': 'Note on voice input: the Dream Catcher\'s voice button uses your browser\'s built-in speech-recognition service (e.g., Google in Chrome). Audio is processed by that service and is not transmitted to or stored by Psychic101.',
    'legal-privacy-h4': '4. Data Deletion',
    'legal-privacy-p5': 'You can delete all stored data at any time by:',
    'legal-privacy-li6': 'Clearing your browser\'s site data for this domain',
    'legal-privacy-li7': 'Using your browser\'s "Clear browsing data" feature',
    'legal-privacy-li8': 'Deleting individual entries within the app',
    'legal-privacy-p6': 'Instructions vary by browser. In most browsers, go to Settings → Privacy → Clear browsing data, and select "Cookies and other site data" or "Local storage data".',
    'legal-privacy-h5': '5. Legal Basis',
    'legal-privacy-p7': 'This policy complies with the <strong>Israeli Privacy Protection Law (PPL), Amendment 13</strong>. Since data is stored only on your device and never transmitted, the risk to your privacy is minimal. However, we believe in full transparency about what data is stored and why.',
    'legal-privacy-h6': '6. Contact',
    'legal-privacy-p8': 'For questions about this privacy policy or data requests, please contact us via the project repository at <a href="https://github.com/ErezIsrael/psychic101" target="_blank">GitHub</a>.',
    'legal-terms-h1': '1. Nature of the Service',
    'legal-terms-p1': 'Psychic101 is a collection of browser-based training tools designed for <strong>educational and entertainment purposes only</strong>. The apps provide structured exercises inspired by historical parapsychological research methods.',
    'legal-terms-h2': '2. No Medical or Scientific Claims',
    'legal-terms-p2': 'Psychic101 does <strong>not</strong> make medical, scientific, or psychological claims. Psychic abilities, ESP, and remote viewing are <strong>not scientifically proven</strong> and should not be relied upon for any practical decision-making, medical diagnosis, or professional advice.',
    'legal-terms-h3': '3. No Guarantees',
    'legal-terms-p3': 'Results from the training exercises are <strong>not guaranteed</strong>. Individual experiences vary widely. The accuracy metrics provided by the apps are for self-tracking purposes only and should not be interpreted as evidence of psychic ability.',
    'legal-terms-h4': '4. User Data',
    'legal-terms-p4': 'All data generated by your use of Psychic101 is stored <strong>locally in your browser</strong>. We do not collect, transmit, or store any personal data on servers. See our <a href="privacy.html">Privacy Policy</a> for details.',
    'legal-terms-h5': '5. Intellectual Property',
    'legal-terms-p5': 'The code, design, and original content of Psychic101 are the property of the project author. The project is available under an open-source license on <a href="https://github.com/ErezIsrael/psychic101" target="_blank">GitHub</a>. Training methods described are based on publicly available parapsychological research.',
    'legal-terms-h6': '6. Limitation of Liability',
    'legal-terms-p6': 'Psychic101 is provided "as is" without warranty of any kind. The authors are not liable for any damages, losses, or adverse effects arising from the use of this software. You use Psychic101 at your own discretion.',
    'legal-terms-h7': '7. Governing Law',
    'legal-terms-p7': 'These terms are governed by the laws of the State of Israel. Any disputes shall be resolved in the courts of Israel.',
    'legal-terms-h8': '8. Changes to These Terms',
    'legal-terms-p8': 'These terms may be updated from time to time. Changes will be reflected in the project repository and on this page.',
    'legal-access-h1': 'Our Commitment',
    'legal-access-p1': 'Psychic101 is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and strive to conform to the <strong>Web Content Accessibility Guidelines (WCAG) 2.1 Level AA</strong> and the Israeli standard <strong>IS 5568</strong>.',
    'legal-access-h2': 'Current Accessibility Features',
    'legal-access-li1': '<strong>Semantic HTML:</strong> Pages use proper heading hierarchy, <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>, and <code>&lt;footer&gt;</code> landmarks.',
    'legal-access-li2': '<strong>Skip Navigation:</strong> A "Skip to content" link is provided on all pages for keyboard and screen reader users.',
    'legal-access-li3': '<strong>Keyboard Accessibility:</strong> All interactive elements are operable via keyboard navigation.',
    'legal-access-li4': '<strong>Focus Indicators:</strong> Visible focus outlines are provided for all interactive elements.',
    'legal-access-li5': '<strong>Color Contrast:</strong> Text and background colors meet WCAG AA contrast ratio requirements (minimum 4.5:1 for normal text).',
    'legal-access-li6': '<strong>Responsive Design:</strong> The site works on phones, tablets, and desktops with appropriate touch targets (minimum 48×48px).',
    'legal-access-li7': '<strong>Language Declaration:</strong> The <code>lang</code> attribute is set correctly on all pages and updates dynamically when switching between English, Hebrew, and Arabic.',
    'legal-access-li8': '<strong>RTL Support:</strong> Full right-to-left layout support for Hebrew, including proper text direction and mirrored UI elements.',
    'legal-access-li9': '<strong>Screen Reader Compatibility:</strong> ARIA attributes and semantic markup assist screen reader users.',
    'legal-access-h3': 'Known Limitations',
    'legal-access-li10': 'Some interactive canvas elements (ideogram drawing, dial trainer) may present challenges for screen reader users. We are working on providing alternative text descriptions.',
    'legal-access-li11': 'Complex data visualizations in the Signal Line Analyzer may not be fully accessible to all assistive technologies.',
    'legal-access-h4': 'Feedback',
    'legal-access-p2': 'We welcome your feedback on the accessibility of Psychic101. If you encounter accessibility barriers, please let us know:',
    'legal-access-li12': 'Open an issue on our <a href="https://github.com/ErezIsrael/psychic101" target="_blank">GitHub repository</a>',
    'legal-access-h5': 'Evaluation',
    'legal-access-p3': 'The Psychic101 accessibility evaluation process includes:',
    'legal-access-li13': 'Self-review against WCAG 2.1 AA and IS 5568 criteria',
    'legal-access-li14': 'Automated accessibility testing tools',
    'legal-access-li15': 'Manual testing with keyboard navigation and screen readers',
    'legal-copyright': '© 2026 Psychic101. All rights reserved.',
    'legal-disclaimer': 'Psychic101 is provided for educational and entertainment purposes only. No medical, scientific, or psychological claims are made.',
    'legal-bug-link': '🐛 Report a Bug',
    'legal-game-link': '🚀 Hidden Game',
    'legal-profile-link': '🔮 Profile',
    'version-tag': 'v{v}',
    'legal-privacy-link': 'Privacy Policy',
    'legal-terms-link': 'Terms of Service',
    'legal-access-link': 'Accessibility',
    // Phase 1 — Gamification
    'streak-start': 'Start practicing to build a streak!',
    'streak-days': 'day streak',
    'challenge-title': "Today's Challenge",
    'fact-title': 'Did you know?',
    // Phase 3 — Profile & Retention
    'badges-title': '🏆 Badges',
    'profile-title': '🔮 Your Psychic Profile',
    'profile-total-sessions': 'Total Sessions',
    'profile-week-sessions': 'This Week',
    'profile-streak': 'Current Streak',
    'profile-level': 'Level',
    'profile-xp': 'Total XP',
    'profile-badges': 'Badges Earned',
    'onboard-title': '🔮 Welcome to Psychic101',
    'onboard-close': 'Close onboarding',
    'onboard-desc': 'Your journey into psychic exploration starts here. Here\'s how to get the most out of this experience:',
    'onboard-step1': 'Start with the apps that interest you most',
    'onboard-step2': 'Practice a little every day — consistency is key',
    'onboard-step3': 'Journal your experiences to track your growth',
    'onboard-step4': 'Earn badges and XP as you explore',
    'onboard-start': 'Let\'s Begin!',
    'weekly-report-title': '📊 Weekly Report',
    // Phase 4 — New Apps
    'catcher-title': 'Dream Catcher',
    'catcher-greeting': 'Did you dream last night?',
    'catcher-desc': 'Capture your dreams while they\'re fresh. Tag them, describe them, and look for patterns over time.',
    'catcher-log': '🌟 Quick Dream Log',
    'catcher-tags': 'What was your dream about?',
    'catcher-note-placeholder': 'Describe your dream... (optional)',
    'catcher-voice': 'Tap to speak your dream',
    'catcher-mood': 'How did it feel?',
    'catcher-save': '💫 Save Dream',
    'tele-title': 'Telepathy Game',
    'tele-rounds': 'Rounds',
    'tele-connections': 'Connections',
    'tele-rate': 'Rate',
    'tele-sender': '🧠 Player A — Sender',
    'tele-sender-instr': 'Pick an emoji and focus on it. Don\'t let Player B see!',
    'tele-sender-done': 'I\'m Focused — Pass to Player B',
    'tele-receiver': '👁 Player B — Receiver',
    'tele-receiver-instr': 'Sense which emoji Player A is thinking of...',
    'tele-hit': 'You both sensed the same emoji!',
    'tele-miss': 'Not this time...',
    'tele-miss-msg': 'Keep trying — the connection grows with practice!',
    'tele-next': 'Next Round →',
    'tele-reset': 'Reset Score',
    // Phase 4 — Shareable Results
    'share-title': '📋 Share Your Results',
    'share-copy': 'Copy to Clipboard',
    'share-copied': '✅ Copied!',
    'beat-challenge': 'Challenge! Someone scored',
    'beat-them': '— can you beat them?',
    'theme-toggle': 'Toggle dark mode',
    // Phase 4 — Sound Effects
    'sound-toggle': '🔊 Sound Effects',
    // Phase 4 — Visual Enhancements
    'visual-card-flip': 'Card Flip',
    'visual-progress': 'Progress',
    'visual-streak-flame': '🔥 Streak',
  },
  he: {
    // Missing-key fixes (v1.9.6): footer links + form placeholders
    'footer-home': 'בית',
    'footer-about': 'אודות',
    'footer-privacy': 'פרטיות',
    'card-notes-placeholder': 'מה הרגשת? צבעים, טמפרטורות, צורות...',
    'card-result-placeholder': 'איך הרגשת במהלך הסשן? יש דפוסים?',
    'zener-notes-placeholder': 'איך הרגשת במהלך הסשן? יש דפוסים?',
    'dream-title-ph': 'לדוגמה: מעופף מעל עיר',
    'dream-desc-ph': 'תאר את החלום בפירוט...',
    'dream-precog-ph': 'איזה אירוע החלום חיזה?',
    'dream-search-ph': 'חיפוש חלומות...',
    'senses-ph': 'כתוב מה שאתה מבחין...',
    'rooting-ph': 'תאר את התחושות...',
    'entry-title-ph': 'לדוגמה: תחושה מוקדמת לפני שיחה',
    'entry-impression-ph': 'מה ראית, הרגשת, שמעת או חשת?',
    'entry-context-ph': 'מה עשית? איפה היית?',
    'entry-outcome-ph': 'האם משהו קרה שאישר או הפריך את זה?',
    'search-entries': 'חיפוש רשומות...',
    'holder-target-ph': 'לדוגמה: מגדל אייפל בשקיעה',
    'holder-details-ph': 'מאפיינים מרכזיים, צבעים, הקשר...',
    'holder-viewer-ph': 'הדבק כאן את הרושמים של הצופה...',
    'viewer-code-ph': 'לדוגמה: RV-4A7B',
    'viewer-impressions-ph': 'צבעים, צורות, מרקמים, רגשות, מיקומים...',
    'viewer-sensory-ph': 'ויזואלי, שמיעתי, מגע, ריח...',
    'viewer-emotions-ph': 'רגשות, מצבי רוח, מושגים מופשטים...',
    'comp-notes-ph': 'מה התאים? מה לא?',
    'rv-impressions-ph': 'צבעים, צורות, מרקמים, רגשות, מיקומים...',
    'rv-reflection-ph': 'מה התאים? מה לא?',
    // Shared UI
    'lang-label': 'שפה',
    // Hub nav chips, streak CTA, app-card status (v1.11.0)
    'chip-quick': '🚀 התחלה',
    'chip-rv': '🎯 ראייה',
    'chip-esp': '🃏 ESP',
    'chip-play': '🎮 משחקים',
    'chip-journal': '📖 יומן',
    'chip-prep': '🧘 הכנה',
    'streak-cta-today': '🔥 רצף של {n} ימים — תרגלת היום. חזור מחר!',
    'streak-cta-keep': '🔥 רצף של {n} ימים — להמשיך כך!',
    'streak-cta-start': '🔥 התחל רצף אימון יומי!',
    'streak-cta-btn': 'תרגל עכשיו',
    'status-today': 'היום',
    'status-yesterday': 'אתמול',
    'status-days-ago': 'לפני {n} ימים',
    'back-home': '← חזרה לבית',
    'back': '← חזרה',
    'quit': '← יציאה',
    'save': '💾 שמירה',
    'next': 'הבא →',
    'previous': '← הקודם',
    'finish': '📊 סיום',
    'start': 'התחלה',
    'continue': '▶ המשך',
    'reveal': '🔍 חשיפה',
    'submit': '🔍 שליחה',
    'history': '📋 היסטוריה',
    'training': '🏋 אימון',
    'close': 'סגירה',
    'skip-to-content': 'דלג לתוכן',
    'loading-tip': 'טוען טיפ...',
    'no-data': 'אין נתונים עדיין.',
    'date': 'תאריך',
    'notes': 'הערות',
    'rating': 'דירוג',
    'duration': 'משך',
    'accuracy': 'דיוק',
    'score': 'ציון',
    'session-score': 'ציון פגישה',
    'total-score': 'ציון כולל',
    'points': 'נקודות',
    'excellent': 'מצוין',
    'great': 'נהדר',
    'good': 'טוב',
    'fair': 'סביר',
    'needs-practice': 'דרוש תרגול',
    'sessions': 'סשנים',
    'total': 'סה״כ',
    'correct': 'נכון',
    'chance': 'הזדמנות',
    'over-chance': 'מעל הזדמנות',
    'trials': 'ניסיונות',
    'exact': 'מדויק',
    'same-suit': 'אותו סמל',
    'same-color': 'אותו צבע',
    'miss': 'פספס',
    'all-miss': 'כל הפיסח',
    'day-streak': 'רצף ימים',
    'avg-rating': 'דירוג ממוצע',
    'total-trials': 'סה״כ ניסיונות',
    'total-rounds': 'סה״כ סיבובים',
    'exact-matches': 'התאמות מדויקות',
    'exact-pct': 'אחוז מדויק',
    'per-symbol-accuracy': 'דיוק לפי סמל',
    'chi-square': 'ניתוח כ״י-ריבוע',
    'session-notes': 'הערות סשן',
    'reflection': 'הרהור',
    'impression-notes': 'הערות רושם',
    'feedback-notes': 'מה התאים? מה לא?',
    'self-assessment': 'הערכה עצמית',
    'accuracy-rating': 'דירוג דיוק',
    'your-impressions': 'הרושמים שלך',
    'target-revealed': '🎯 היעד חושף',
    'session-history': '📊 היסטוריית סשנים',
    'card-history': '📊 היסטוריית ניחוש קלפים',
    'zener-history': '📊 היסטוריית זנר',
    'zener-correct': 'נכון',
    'zener-total': 'סה״כ',
    'zener-all-miss': 'אין ניחושים נכונים',
    'dice-hit-message': '🎯 פגע!',
    'dice-miss-message': '🎲 פספס',
    'dice-correct-bonus': '+10 נקודות',
    'dice-miss-penalty': '+1 נקודה',
    'all-miss': 'כל הפיסח',
    'daily-exercises': 'תרגילים יומיים',
    'training-log': 'יומן אימון',
    'score-breakdown': 'פירוט ציונים',
    'recommended-training': 'אימון מומלץ',
    'clair-profile': 'פרופיל קליר שלך',
    'next-trial': '▶ ניסיון הבא',
    'save-session': '💾 שמירת סשן',
    'save-next': '💾 שמירה וסיבוב הבא',
    'start-round': '🃏 התחל סיבוב חדש',
    'start-session': '⭕ התחל סשן חדש',
    'start-assessment': '🔮 התחל הערכה',
    'view-results': '📊 צפה בתוצאות',
    'go-training': '🏋 עבור לאימון',
    'start-new-session': '✨ התחל סשן חדש',
    'continue-session': '▶ המשך סשן',
    'continue-sensory': 'המשך לנתונים חושיים →',
    'continue-dimensions': 'המשך למידות →',
    'continue-emotions': 'המשך לרגשות →',
    'reveal-target': '🔍 חשוף יעד',
    'log-complete': '✓ רשום כהושלם',
    'no-sessions': 'אין סשנים עדיין. התחל את הסשן הראשון!',
    'no-rounds': 'אין סיבובים עדיין. התחל לנחש!',
    'no-exercises': 'אין תרגילים רשומים עדיין.',
    'complete-assessment': 'השלם את ההערכה קודם כדי לראות תרגילים מותאמים.',
    'no-assessment': 'לא נמצאו נתוני הערכה. השלם את ההערכה קודם.',
    'select-symbol': 'אנא בחר סמל לפני שליחה.',
    'select-suit-rank': 'אנא בחר סמל ודרגה לפני חשיפה.',
    'need-10-trials': 'נדרשים לפחות 10 ניסיונות לניתוח כ״י-ריבוע.',
    'chi-sig': '✅ משמעותי סטטיסטית! χ² = {chi2} (קריטי: {critical})',
    'chi-ns': '⚠ מתקרב למשמעותיות. χ² = {chi2} (קריטי: {critical})',
    'chi-low': 'לא משמעותי. χ² = {chi2} (קריטי: {critical})',
    // Zener
    'zener-title': '⭕ סמלי זנר',
    'zener-subtitle': '— מאמן ESP',
    'zener-desc': 'מחקר ESP קלאסי עם 5 סמלים. סיכוי אקראי הוא 20% — ציונים מתמשכים מעל 25% ראויים לציון.',
    'zener-symbols-title': '5 סמלי זנר',
    'circle': 'עיגול',
    'cross': 'צלב',
    'waves': 'גלים',
    'square': 'ריבוע',
    'star': 'כוכב',
    'trials-per-session': 'ניסיונות לסשן',
    'what-symbol': 'איזה סמל אתה מרגיש?',
    'focus-hidden': 'התמקד בסמל הסמוי. בחר מה האינטואיציה שלך אומרת.',
    'correct': '🎯 נכון!',
    'incorrect': '❌ לא נכון — היעד היה {sym}',
    'you-guessed': 'נחשת: {guess}  |  יעד: {target}',
    'excellent': '🌟 מצוין — הרבה מעל סיכוי!',
    'above-chance': '👍 מעל סיכוי — עבודה טובה!',
    'near-chance': '👁 ליד סיכוי — המשך להתאמן!',
    'below-chance': '📉 מתחת לסיכוי — אל תתייאש.',
    // Card
    'card-title': '🃏 ניחוש קלפים',
    'card-subtitle': '— מאמן ESP',
    'card-desc': 'התמקד בגב הקלף, ואז רשום את הרושם שלך על הקלף הסמוי. בדוק את הקלרויאנס שלך!',
    'how-to-play': 'איך משחקים',
    'deck-type': 'סוג חפיסה',
    'full-deck': 'חפיסה מלאה (52 קלפים)',
    'simplified': 'מופשט (4 סמלים × 10)',
    'what-card': 'איזה קלף אתה מרגיש?',
    'focus-card': 'התמקד בגב הקלף. בחר סמל ודרגה שהרושם שלך מצביע עליהם.',
    'suit': 'סמל',
    'rank': 'דרג',
    'spades': 'מקלות',
    'hearts': 'לבבות',
    'diamonds': 'יהלומים',
    'clubs': 'עלים',
    'exact-match': '🎯 התאמה מדויקת!',
    'same-suit-badge': '👍 אותו סמל!',
    'same-color-badge': '👁 אותו צבע',
    'miss-badge': '❌ פספס',
    // RV Trainer
    'rv-title': '🔮 Psychic101',
    'rv-subtitle': '— מאמן RV',
    'rv-desc': 'תרגל ראייה מרחוק מבוקרת (CRV) עם יעדים אקראיים. כל סשן נותן לך קוד יעד — רשום את הרושמים שלך, ואז חשוף את היעד להשוואה.',
    // RV blind-target protocol + practice insights (v1.9.3)
    'rv-source-title': '🎯 מקור היעד',
    'rv-source-random': '🎲 יעד אקראי',
    'rv-source-community': '🌐 קוד קהילתי',
    'rv-community-label': 'קוד יעד חיצוני',
    'rv-community-placeholder': 'הדבק את קוד היעד מהמקור שלך (למשל יעד שבועי מ-r/remoteviewing)',
    'rv-community-hint': 'האפליקציה מריצה את אותו פרוטוקול עיוור. אחרי הסשן, השוו את הרושמים שלכם ליעד האמיתי מהמקור.',
    'rv-community-required': 'נא הזן את קוד היעד החיצוני (או עבור ליעד אקראי).',
    'rv-community-reveal': '🌐 הסשן השתמש בקוד יעד חיצוני — האפליקציה לא יכולה לחשוף אותו. השוו את הרושמים שלכם ליעד האמיתי מהמקור, ודרגו את הסשן למטה.',
    'rv-tcat-label': 'איזה סוג יעד זה היה?',
    'rv-tcat-person': 'אדם',
    'rv-tcat-place': 'מקום',
    'rv-tcat-object': 'חפץ',
    'rv-tcat-nature': 'טבע',
    'rv-tcat-structure': 'מבנה',
    'rv-tcat-abstract': 'מופשט',
    'rv-tcat-unknown': 'לא ידוע',
    'rv-tcat-unspecified': 'לא צוין',
    'analyzer-insights-title': '📈 תובנות אימון',
    'analyzer-insights-rv-cats': 'ראייה מרחוק — דירוג ממוצע לפי סוג יעד',
    'analyzer-insights-rv-source': 'ראייה מרחוק — לפי מקור יעד',
    'analyzer-insights-zener': 'זנר — שיעור פגיעה לפי סמל',
    'analyzer-insights-trend-up': 'משפר',
    'analyzer-insights-trend-down': 'יורד',
    'analyzer-insights-trend-flat': 'יציב',
    'analyzer-insights-empty': 'עוד אין דירוגי ראייה מרחוק או סשני זנר — התובנות יופיעו ברגע שיש נתוני אימון.',
    // Community & targets page (v1.9.5)
    'community-hero-title': '🌐 תרגלו עם הקהילה',
    'community-hero-desc': 'יעדים עיוורים הופכים את התרגול לממשי. קחו קוד יעד ממקור קהילתי אחד מאלה, הריצו אותו דרך מאמן הראייה מרחוק, וראו מה אתם קולטים.',
    'community-how-title': 'איך להשתמש ביעדים קהילתיים',
    'community-how-1': '<strong>בחרו מקור</strong> למטה והעתיקו את קוד היעד או המזהה שלו.',
    'community-how-2': '<strong>פתחו את <a href="rv-trainer.html">מאמן הראייה מרחוק</a></strong> ובחרו "🌐 קוד קהילתי".',
    'community-how-3': '<strong>הדביקו את הקוד</strong> והריצו את כל הפרוטוקול העיוור — איאוגרם, נתונים חושיים, מימדים, רגשות.',
    'community-how-4': '<strong>השוו</strong> את הרושמים שלכם ליעד האמיתי מהמקור, ודרגו את הסשן.',
    'community-how-5': '<strong>עקבו</strong> אחר הפגיעות לפי סוג יעד במנתח קו אות.',
    'community-resources-title': 'איפה מוצאים יעדים',
    'community-r-rv-name': 'r/remoteviewing',
    'community-r-rv-desc': 'התת-קהילה הראשית לראייה מרחוק — קהילה, תרגול שבועי ודיונים.',
    'community-r-pythia-name': 'Pythia',
    'community-r-pythia-desc': 'בוט יעדים חינמי של צוות המודרטורים של <bdi>r/remoteviewing</bdi>. כל יעד מגיע בתמונה למשוב.',
    'community-r-rvlink-name': 'מאגרי יעדים של <bdi>RVLink</bdi>',
    'community-r-rvlink-desc': 'אגרגטור של מאגרי יעדים גדולים — ל-<bdi>Distant Viewing</bdi> לבדו יש יותר מ-<bdi>9,600</bdi> יעדים.',
    'community-r-wiki-name': 'וויקי <bdi>r/remoteviewing</bdi> — תרגול יעדים',
    'community-r-wiki-desc': 'רשימה מוקפדת של יעדי תרגול ומשאבים מהוויקי של התת-קהילה.',
    'community-r-rvpo-name': 'RemoteViewers.org',
    'community-r-rvpo-desc': 'משאב כללי לראייה מרחוק — היסטוריה, שיטות, כלי אימון והערכת סשנים.',
    'community-note-title': 'הערה לפני שנוסעים',
    'community-note': 'אלה אתרים בלתי תלויים שנוהלו על ידי קהילות — <bdi>Psychic101</bdi> אינו מפעיל או ממליץ עליהם, ואמינותם המדעית משתנה (ראו <a href="about.html#science">המדע, ביושר</a>). הקישורים נפתחים בלשונית חדשה; לחיצה עליהם איננה חולקת נתונים איתנו. תרגלו במשחק — "פסילה" הוא רק נתון, לא כישלון.',
    'community-callout-title': 'תרגלו עם יעדים קהילתיים',
    'community-callout-desc': 'קודי יעד עיוורים מ-r/remoteviewing, Pythia ומאגרי יעדים — הדביקו אותם למאמן הראייה מרחוק.',
    'rv-community-where': 'צריכים קוד יעד? עיינו במקורות קהילתיים ←',
    'how-it-works': 'איך זה עובד',
    'crv-step1': 'קבל קוד יעד — מספר אקראי של 8 ספרות מקושר לתמונה סמויה',
    'crv-step2': 'צייר את האיידיוגרמה שלך — תן לידיך לזוז בחופשיות כדי לתפוס את הגסטלט',
    'crv-step3': 'רשום רושמים — נתונים חושיים, מידות, צבעים, רגשות',
    'crv-step4': 'חשוף והשווה — ראה את היעד ודרג את הדיוק שלך',
    'crv-step5': 'סקור ושיפר — עקוב אחר ההתקדמות שלך לאורך זמן',
    'quick-tips': 'טיפים מהירים',
    'rv-tip1': 'הירגע לפני ההתחלה — קח 3 נשימות עמוקות',
    'rv-tip2': 'חזור על קוד היעד בשקט: "היעד הוא המפתח, לא הפאזל"',
    'rv-tip3': 'רשום הכל — גם אם זה נראה טיפש',
    'rv-tip4': 'אל תכריח או תנחש — תן לרושמים לבוא באופן טבעי',
    'rv-tip5': 'שים לב ל-AOL (כיסויים אנליטיים) — סמן אותם והמשך',
    'step1-ideogram': 'שלב 1 — איידיוגרמה',
    'ideogram-desc': 'חזור על קוד היעד בשקט. תן לידיך לזוז בחופשיות על הקנבס למטה. הסימן המתקבל הוא <strong>האיידיוגרמה</strong> שלך — הגסטלט של היעד.',
    'ideogram-category': 'קטגוריית איידיוגרמה',
    'ideogram-notes': 'הערות איידיוגרמה',
    'ideogram-placeholder': 'מה האיידיוגרמה מצביעה? תאר את הצורה, התחושה והרושמים הראשוניים...',
    'step2-sensory': 'שלב 2 — נתונים חושיים (A/B)',
    'sensory-desc': 'רשום רושמים חושיים גולמיים. מה אתה <strong>רואה, שומע, מרגיש, מריח, טועם</strong>? שמור על עובדות — עדיין ללא פרשנות.',
    'visual': '👁 ויזואלי',
    'auditory': '👂 שמיעה',
    'tactile': '✋ מגע / קינסטטי',
    'olfactory': '👃 ריח',
    'gustatory': '👅 טעם',
    'aol': '⚠️ כיסויים אנליטיים (AOL)',
    'step3-dimensions': 'שלב 3 — מידות וצבעים',
    'dimensions-desc': 'העריך את הגודל, הצורה ופלטת הצבעים של היעד. חשב במונחים של סקלה יחסית.',
    'size-scale': 'גודל / סקלה',
    'shape-form': 'צורה / תבנית',
    'colors': 'צבעים',
    'motion-energy': 'תנועה / אנרגיה',
    'step4-emotions': 'שלב 4 — רגשות וקונספטואליזציה',
    'emotions-desc': 'איזה רגשות היעד מעורר? מה ה-"וייב" הכללי? עכשיו אתה יכול להתחיל ליצור הבנה קונספטואלית.',
    'emotional-tone': 'גוון רגשי',
    'overall-vibe': 'וייב כללי / אווירה',
    'conceptualization': 'קונספטואליזציה',
    'session-duration': 'משך סשן',
    'compare-impressions': 'השווה את הרושמים שלך עם היעד האמיתי. היה כן בהערכה העצמית שלך.',
    // Clair
    'clair-title': '👁 זיהוי קליר',
    'clair-subtitle': '— הערכה',
    'clair-desc': 'גלה את חוש הקליר הדומיננטי שלך דרך הערכה של 16 שאלות. כל חוש מקבל 2 שאלות מדורגות בסולם 1–5.',
    'clair-senses-title': '8 חושי הקליר',
    'clairvoyance': 'קלרויאנס',
    'clairvoyance-desc': 'ראייה ברורה, רושמים ויזואליים',
    'clairaudience': 'קלאיראודיאנס',
    'clairaudience-desc': 'שמיעה ברורה, רושמים שמיעתיים',
    'clairsentience': 'קלאירסנטיאנס',
    'clairsentience-desc': 'תחושה ברורה, תחושות מגע/רגש',
    'claircognizance': 'קלאירקוגניזנס',
    'claircognizance-desc': 'ידע ברור, מידע ללא מקור',
    'clairalience': 'קלאיראליאנס',
    'clairalience-desc': 'ריח ברור, רושמי ריח',
    'clairgustance': 'קלאירגוסטנס',
    'clairgustance-desc': 'טעם ברור, רושמי טעם',
    'clairempathy': 'קלאירמפתיה',
    'clairempathy-desc': 'אמפתיה ברורה, ספיגת רגשות אחרים',
    'clairambience': 'קלאיראמביאנס',
    'clairambience-desc': 'אמביאנס ברור, תחושת אנרגיה של מקומות',
    'dominant-sense': 'חוש הקליר הדומיננטי שלך הוא: {icon} {name} ({desc}).<br>זה הערוץ החזק ביותר שלך לקריאת מחשבות. התמקד באימון כאן קודם.',
    'focus-dominant': 'התמקד בחיזוק החוש הדומיננטי קודם, ואז תרגל חושים אחרים.',
    'rating-never': 'לעולם לא',
    'rating-rarely': 'נדיר',
    'rating-sometimes': 'לפעמים',
    'rating-often': 'לרוב',
    'rating-always': 'תמיד',
    'never': 'לעולם לא',
    'rarely': 'נדיר',
    'sometimes': 'לפעמים',
    'often': 'לרוב',
    'always': 'תמיד',
    'dominant-desc': 'זה הערוץ החזק ביותר שלך לקריאת מחשבות. התמקד באימון כאן קודם.',
    'training-focus': 'התמקד בחיזוק החוש הדומיננטי קודם, ואז תרגל חושים אחרים.',
    'training-exercises-below': 'הנה התרגילים המותאמים שלך למטה.',
    'complete-assessment-first': 'השלם את ההערכה קודם כדי לראות תרגילים מותאמים.',
    'no-exercises-logged': 'אין תרגילים רשומים עדיין.',
    'no-assessment-data': 'לא נמצאו נתוני הערכה. השלם את ההערכה קודם.',
    // Hub
    'hub-title': '🔮 Psychic101',
    'hub-subtitle': '— סוויטה',
    'hero-title': 'סוויטה לפיתוח קריאת מחשבות',
    'hero-desc': 'חקור ופתח את יכולות קריאת המחשבות שלך דרך תרגול מסודר, יומן וניתוח.',
    'section-rv': '🎯 ראייה מרחוק',
    'quick-start-title': '🚀 התחלה מהירה',
    'section-esp': '🃏 אימון ESP',
    'section-play': '🎮 משחק וגילוי',
    'section-journal': '📖 יומן ומעקב',
    'section-prep': '🧘 הכנה וניתוח',
    // ── Intuition Dice ──
    'dice-title': 'קוביית אינטואיציה',
    'dice-desc': 'בדיקה פסיכית מהירה. התמקד במספר, הקפץ קוביה, וראה אם האינטואיציה שלך השפיעה.',
    'dice-desc-hub': 'התמקד במספר, הקפץ קוביה, ראה אם האינטואיציה שלך השפיעה.',
    'dice-how-title': 'איך זה עובד',
    'dice-step1': 'בחר מספר בין 1 ל-6 בראש שלך',
    'dice-step2': 'גע בקוביה כדי להקפיץ — התמקד במספר שלך',
    'dice-step3': 'ראה אם האינטואיציה שלך השפיעה על התוצאה',
    'dice-step4': 'עקוב אחר רצף והדיוק לאורך זמן',
    'dice-tip1': 'הירגע ותן לאינטואיציה שלך להוביל.',
    'dice-total-rolls': 'סה"כ הקפצות',
    'dice-hits': 'פגיעות',
    'dice-accuracy': 'דיוק',
    'dice-best-streak': 'רצף הטוב ביותר',
    'dice-roll-btn': '🎲 הקפץ קוביה',
    'dice-focus-title': 'התמקד במספר שלך',
    'dice-focus-desc': 'חשוב על מספר בין 1 ל-6. אחר כך גע בקוביה.',
    'dice-tap-roll': 'גע בקוביה כדי להקפיץ',
    'dice-hit-title': '🎯 חיבור!',
    'dice-miss-title': '🎲 אין התאמה',
    'dice-your-number': 'המספר שלך היה:',
    'dice-dice-showed': 'הקוביה הראתה:',
    'dice-roll-again': '🎲 הקפץ שוב',
    'dice-history-title': '📊 היסטוריית הקפצות',
    // ── Color Sense ──
    'color-title': 'תחושת צבע',
    'color-desc': 'צבע מופיע לרגע — האם העין הפנימית שלך יכולה לראות אותו?',
    'color-desc-hub': 'צבע מופיע לרגע — האם העין הפנימית שלך יכולה לראות אותו?',
    'color-how-title': 'איך זה עובד',
    'color-step1': 'צבע ממלא את המסך לרגע',
    'color-step2': 'הוא נעלם — סגור עיניים והרגש אותו',
    'color-step3': 'בחר את הצבע שהרגשת מהפלטת צבעים',
    'color-step4': 'עקוב אחר דיוק הקליירבוינס שלך',
    'color-tip1': 'אל תנסה לזכור — נסה להרגיש מבפנים.',
    'color-total-rounds': 'סיבובים',
    'color-hits': 'פגיעות',
    'color-accuracy': 'דיוק',
    'color-level': 'רמה',
    'color-start-btn': '🎨 התחל',
    'color-waiting': 'מתכונן...',
    'color-guess-title': 'איזה צבע הרגשת?',
    'color-guess-desc': 'סגור עיניים, הרגש, ואחר כך גע בתשובה.',
    'color-actual': 'ממש',
    'color-sensed': 'הרגשת',
    'color-hit-title': '🎯 ראייה מושלמת!',
    'color-miss-title': '🎨 קרוב, המשך!',
    'color-next-btn': '🎨 סיבוב הבא',
    // ── Mind Reader ──
    'mind-title': 'קורא מחשבות',
    'mind-desc': 'אתגר טלפתיה בודד. חשב על סמל, ואז נסה לקרוא את המחשבה שלך רגע אחר כך.',
    'mind-desc-hub': 'חשב על סמל, ואז נסה לקרוא את המחשבה שלך רגע אחר כך.',
    'mind-how-title': 'איך זה עובד',
    'mind-step1': 'בחר סמל והתמקד בו בעוצמה',
    'mind-step2': 'המסך מתנקה — שלח את התמונה לתת-המודעות',
    'mind-step3': 'נסה "לקרוא" איזה סמל בחרת',
    'mind-step4': 'ראה אם המחשבה שלך יכולה לשדר לעצמה',
    'mind-tip1': 'התמקד בתחושה של הסמל, לא בשמו.',
    'mind-total-rounds': 'סיבובים',
    'mind-hits': 'פגיעות',
    'mind-accuracy': 'דיוק',
    'mind-best-streak': 'רצף הטוב ביותר',
    'mind-start-btn': '🧠 התחל סיבוב',
    'mind-pick-title': 'בחר סמל',
    'mind-pick-desc': 'גע באחד — אחר כך התמקד בו בכל המחשבה שלך.',
    'mind-focus-text': 'התמקד בסמל הזה...',
    'mind-focus-sub': 'שלח אותו עמוק לתוך המחשבה שלך',
    'mind-ready-btn': 'אני מוכן לקרוא',
    'mind-read-title': 'איזה סמל אתה מרגיש?',
    'mind-read-desc': 'אל תחשוב — פשוט גע במה שעולה לראש.',
    'mind-sent': 'נשלח',
    'mind-received': 'התקבל',
    'mind-hit-title': '🧠 מחשבה התחברה!',
    'mind-miss-title': '🧠 האות דעך',
    'mind-next-btn': '🧠 סיבוב הבא',
    // ── Focus Orb ──
    'orb-title': 'כדור ריכוז',
    'orb-desc': 'תרגיל ריכוז. שמור את המיקוד על הכדור — כמה זמן תוכל להחזיק?',
    'orb-desc-hub': 'תרגיל ריכוז — כמה זמן תוכל לשמור מיקוד?',
    'orb-how-title': 'איך זה עובד',
    'orb-step1': 'התבונן בכדור הזוהר בלי להבהב',
    'orb-step2': 'הכדור יתנדנד — עקוב אחריו בעיניים',
    'orb-step3': 'כשאתה מאבד מיקוד, גע לאפס',
    'orb-step4': 'תשבור את שיא הריכוז שלך',
    'orb-tip1': 'ריכוז מתמשך הוא הבסיס לכל היכולות הפסיכיות.',
    'orb-sessions': 'סשנים',
    'orb-best': 'זמן שיא',
    'orb-avg': 'ממוצע',
    'orb-total': 'סה"כ ריכוז',
    'orb-start-btn': '🔮 התחל ריכוז',
    'orb-focus-label': 'זמן ריכוז',
    'orb-tap-lose': 'גע אם אתה מאבד מיקוד',
    'orb-end-btn': 'סיום סשן',
    'orb-focus-duration': 'משך ריכוז',
    'orb-again-btn': '🔮 נסה שוב',
    // ── Energy Pulse ──
    'pulse-title': 'פולס אנרגיה',
    'pulse-desc': 'האם אתה יכול להרגיש את הקצב? אנרגיה עדינה פועמת — נסה להרגיש מתי היא מגיעה לשיא.',
    'pulse-desc-hub': 'האם אתה יכול להרגיש את הקצב? הרגש מתי האנרגיה מגיעה לשיא.',
    'catcher-desc-hub': 'תפוס חלומות עם תגים, קלט קולי, ומעקב מצב רוח.',
    'tele-desc-hub': 'שני שחקנים, אותו חדר. האם אתה יכול לחשוד את האימוג\'י של בן הזוג?',
    'pulse-how-title': 'איך זה עובד',
    'pulse-step1': 'פולס ויזואלי מתחיל — סגור עיניים והרגש',
    'pulse-step2': 'כשאתה מרגיש את שיא האנרגיה, גע במסך',
    'pulse-step3': 'ראה כמה קרוב התחושה שלך לשיא האמיתי',
    'pulse-step4': 'אמן את הרגישות שלך לשינויים עדינים באנרגיה',
    'pulse-tip1': 'אל תחכה לפולס — הרגש אותו בגוף שלך.',
    'pulse-rounds': 'סיבובים',
    'pulse-perfect': 'מושלם',
    'pulse-avg-offset': 'סטייה ממוצעת',
    'pulse-level': 'רמה',
    'pulse-start-btn': '⚡ התחל פולס',
    'pulse-instruction': 'סגור עיניים. הרגש את הפולס. גע כשהוא בשיא.',
    'pulse-tap-btn': '⚡ אני מרגיש!',
    'pulse-offset': 'סטייה מהשיא',
    'pulse-next-btn': '⚡ פולס הבא',
    'hub-activity-title': '📋 פעילות אחרונה',
    'hub-entries': 'רשומות',
    'hub-sessions': 'סשנים',
    'hub-no-activity': 'אין פעילות עדיין. התחל סשן!',
    'hub-no-activity-title': 'אין פעילות עדיין',
    'hub-no-activity-desc': 'התחל את הסשן הראשון שלך כדי לראות התקדמות כאן.',
    'hub-no-activity-cta': 'התחל קוביית אינטואיציה →',
    'launch': 'הפעל →',
    'rv-trainer-title': 'מאמן ראייה מרחוק',
    'rv-trainer-desc': 'פרוטוקול CRV מלא: איידיוגרמה → נתונים חושיים → מידות → רגשות → חשיפה.',
    'random-viewer-title': 'צופה אובייקט אקראי',
    'random-viewer-desc': 'יעדים עיוורים מוויקיפדיה ותמונות אקראיות. תרגל עם נושאים בלתי צפויים.',
    'partner-title': 'פלטפורמת שותפים',
    'partner-desc': 'תאם סשנים עם שותף. אחד מחזיק, אחד צופה. השווה תוצאות.',
    'card-guess-title': 'מאמן ניחוש קלפים',
    'card-guess-desc': 'נחש קלפים מחפיסה מעורבבת. עקוב אחר דיוק לפי סמל ודרגה.',
    // Card Guessing extra
    'card-history-title': '📊 היסטוריית סשנים',
    'card-start': '▶ התחל סשן',
    'card-step1': 'בחר סוג חפיסה',
    'card-step2': 'התמקד בגב הקלף',
    'card-step3': 'רשום את הרושם שלך',
    'card-step4': 'חשוף את הקלף',
    'card-step5': 'סיים את הסשן וסקור את הציון',
    'card-session-size': 'ניחושים לסשן',
    'card-guess-of': 'ניחוש',
    'card-next': '⏭ הקלף הבא',
    'card-session-notes': 'הערות סשן',
    'share-score': '📣 שתף ציון',
    'share-card-text': 'הגעתי ל-{score}/{total} בניחוש קלפים ב־Psychic101 — אפשר לנצח אותי? 🔮',
    'share-zener-text': 'הגעתי ל-{score}/{total} בסמלי זנר ב־Psychic101 — אפשר לנצח אותי? 🔮',
    'share-profile-text': 'הגעתי לדרגה {level} ({rank}) ב־Psychic101 — אפשר להשיג אותי? 🔮',
    'challenge-beat': '🔥 לעבור אותם!',
    'catcher-voice-note': '🎤 קלט הקול מועבר לשירות ההכרה הקולית של הדפדפן (למשל Google) ואינו נשמר באתר.',
    'catcher-empty': 'עוד לא נרשמו חלומות. חלומות מהממים! 🌙',
    'profile-week-xp': 'נקודות השבוע',
    'profile-week-sessions-lbl': 'מפגשים השבוע',
    'profile-best-streak': 'רצף שיא',
    // Backup, recap & streak freezes (v1.9.0)
    'backup-title': '💾 הנתונים והגיבוי שלך',
    'backup-desc': 'הכול חי רק בדפדפן הזה. אם תמחק את נתוני האתר, הכול ייעלמו — הורד קובץ גיבוי מעת לעת כדי לשמור על היומן וההתקדמות.',
    'backup-export': '⬇️ ייצוא גיבוי',
    'backup-import': '⬆️ ייבוא גיבוי',
    'backup-exported': '✅ קובץ הגיבוי הורד. שמור אותו במקום בטוח!',
    'backup-imported': '✅ הגיבוי יובא ({n} פריטים). טוען מחדש…',
    'backup-invalid': '❌ הקובץ אינו גיבוי תקין של Psychic101.',
    'backup-confirm': 'יבוא גיבוי יחליף את נתוני Psychic101 הנוכחיים בגיבוי. להמשיך?',
    'recap-title': '🌟 השבוע שלך ב־Psychic101',
    'recap-days': 'ימי אימון',
    'recap-xp': 'נקודות XP שהרווחת',
    'recap-sessions': 'סשנים',
    'recap-top': 'מיקוד עיקרי',
    'recap-streak-alive': '🔥 רצף של {n} ימים — כך להמשיך!',
    'recap-streak-broken': 'הרצף בהפסקה — כל יום חדש הוא התחלה חדשה 🌱',
    'recap-freezes': '🛡️ {n}/2 קפיצות רצף',
    'recap-share': '📣 שתף את השבוע שלי',
    'recap-share-text': 'השבוע שלי ב־Psychic101: {days} ימי אימון, {xp} נקודות XP, {sessions} סשנים. מיקוד עיקרי: {top} 🔮',
    'freezes-title': '🛡️ קפיצות רצף',
    'freezes-desc': 'צבור קפיצה אחת על כל רצף של 7 ימים (עד 2). קפיצה מסתירה יום שפספסת אוטומטית, כך שהרצף שורד.',
    'comeback-title': '💪 אתגר החזרה',
    'comeback-active': 'הרצף שלך בת {n} ימים נשבר. עוד {remaining} ימי אימון ותקבל קפיצת רצף בונוס + 30 נקודות XP!',
    'comeback-done': '🎉 החזרה הושלמה! קפיצת רצף בונוס נצברה.',
    'reveal-card': '🔍 חשוף קלף',
    'simplified-deck': 'חפיסה מופשטת',
    'zener-title-hub': 'מאמן סמלי זנר',
    'zener-desc-hub': 'מחקר ESP קלאסי עם 5 סמלי זנר. סשנים של 25 ניסיונות עם ניתוח כ״י-ריבוע.',
    // Zener extra
    'chi-analysis': 'ניתוח כ״י-ריבוע',
    'submit-guess': 'הגש ניחוש',
    'sym-circle': '○ עיגול',
    'sym-cross': '✚ צלב',
    'sym-square': '□ ריבוע',
    'sym-star': '★ כוכב',
    'sym-waves': '≋ גלים',
    'zener-guess-desc': 'התמקד בסמל הסמוי. מה אתה מרגיש?',
    'zener-guess-title': 'נחש את הסמל',
    'zener-history-title': '📊 היסטוריית סשנים',
    'zener-start': '▶ התחל סשן',
    'clair-id-title': 'מזהה חוש קליר',
    'clair-id-desc': 'גלה את חוש הקליר הדומיננטי שלך דרך תרגילים מודרכים.',
    'journal-title': 'יומן קריאת מחשבות',
    'journal-desc': 'רשום רושמים, חוויות וסינכרוניות. סמן וחפש רשומות.',
    'dream-title': 'עוקב חלומות',
    'dream-desc': 'רשום חלומות, סמן סמלים, זהה פגיעות קדם-קוגניטיביות. סקור דפוסים לאורך זמן.',
    'dream-log-btn': '📋 יומן חלומות',
    'grounding-title': 'מאמן עיגון',
    'grounding-desc': 'עיגון מודרך: טכניקת 5-4-3-2-1, ויזואליזציה שורשית, עבודת נשימה.',
    'analyzer-title': 'מנתח קו אות',
    'analyzer-desc': 'נתח נתונים בכל האפליקציות. עקוב אחר מגמות דיוק, תדירות AOL, שעות שיא.',
    // Analyzer extra
    'analyzer-overview': 'סקירה כללית',
    'analyzer-overview-desc': 'לוח בקרה זה מרכז נתונים מכל אפליקציות אימון קריאת המחשבות שלך כדי לחשוף דפוסים ומגמות.',
    'analyzer-data-sources': 'מקורות נתונים',
    'analyzer-accuracy': 'דיוק לפי אפליקציה',
    'analyzer-peak-times': 'שעות שיא',
    'analyzer-aol': 'תדירות AOL',
    'analyzer-refresh': '🔄 רענן',
    'analyzer-refresh-btn': '🔄 רענן ניתוח',
    'analyzer-loading': 'טוען נתונים...',
    'analyzer-aol-high': 'אות חזק — המשך כך!',
    'analyzer-aol-med': 'אות בינוני — המשך להתאמן',
    'analyzer-aol-low': 'אות חלש — נסה עיגון לפני סשנים',
    'analyzer-no-data': 'אין נתונים עדיין. התחל כמה סשנים קודם!',
    'analyzer-no-journal-data': 'אין רשומות יומן עדיין. רשום כמה חוויות קודם.',
    'analyzer-records': 'רשומות',
    'analyzer-rv': 'מאמן RV',
    'analyzer-card': 'ניחוש קלפים',
    'analyzer-zener': 'סמלי זנר',
    'analyzer-random': 'צופה אקראי',
    'analyzer-partner': 'פלטפורמת שותפים',
    'analyzer-dial': 'מאמן חץ',
    'os-total-sessions': 'סה״כ סשנים',
    'os-avg-rating': 'דירוג ממוצע',
    'os-journal-entries': 'רשומות יומן',
    'os-dream-entries': 'רשומות חלומות',
    // Journal
    'journal-title': 'יומן קריאת מחשבות',
    'journal-desc': 'רשום רושמים, חוויות וסינכרוניות. עקוב אחר אימות לאורך זמן.',
    'journal-new': 'רשומה חדשה',
    'journal-new-btn': '✨ רשומה חדשה',
    'journal-new-desc': 'רשום רושם קריאת מחשבות, חוויה או סינכרוניות.',
    'journal-new-entry': 'רשומה חדשה',
    'journal-entries': '📋 רשומות',
    'journal-view-entries': '📋 צפה ברשומות',
    'journal-confirmed': 'אומת',
    'journal-partial': 'חלקי',
    'journal-unverified': 'לא מאומת',
    'entry-title': 'כותרת',
    'entry-date': 'תאריך',
    'entry-category': 'קטגוריה',
    'entry-impression': 'רושם / חוויה',
    'entry-context': 'הקשר',
    'entry-outcome': 'תוצאה',
    'entry-verification': 'אימות',
    'save-entry': '💾 שמור רשומה',
    'cat-premonition': 'תחזית',
    'cat-clairvoyance': 'קלרויאנס',
    'cat-clairsentience': 'קלאירסנטיאנס',
    'cat-clairaudience': 'קלאיראודיאנס',
    'cat-synchronicity': 'סינכרוניות',
    'cat-remote-viewing': 'ראייה מרחוק',
    'cat-dream': 'חלום',
    'cat-other': 'אחר',
    'ver-confirmed': 'אומת',
    'ver-partial': 'חלקי',
    'ver-incorrect': 'לא נכון',
    'ver-unverified': 'לא מאומת',
    'filter-all': 'הכל',
    // Grounding
    'grounding-title': 'מאמן עיגון',
    'grounding-desc': 'טכניקות עיגון לייצוב האנרגיה שלך לפני ואחרי עבודה בקריאת מחשבות.',
    'grounding-why': 'למה לעגן?',
    'grounding-why-desc': 'עיגון עוזר לך להישאר ממוקם, מונע נזילת אנרגיה ומשפר את בהירות האות.',
    'grounding-techniques': 'טכניקות',
    'grounding-history': '📊 היסטוריית סשנים',
    'gh-sessions': 'סשנים',
    'tech-54321': '5-4-3-2-1 חושי',
    'tech-54321-desc': 'שם 5 דברים שאתה רואה, 4 שאתה מרגיש, 3 שאתה שומע, 2 שאתה מריח, 1 שאתה טועם.',
    'tech-rooting': 'ויזואליזציה שורשית',
    'tech-rooting-desc': 'הדמיין שורשים צומחים מהרגליך לעומק האדמה.',
    'tech-breath': 'נשימה 4-7-8',
    'tech-breath-desc': 'נשום 4 שניות, החזק 7 שניות, נשוף 8 שניות. חזור 4 מחזורים.',
    'tech-body-scan': 'סריקת גוף',
    'tech-body-scan-desc': 'הרף כל חלק בגוף מהראש ועד הרגליים.',
    'senses-label': 'שם 5 דברים שאתה רואה:',
    'senses-label-see': 'שם 5 דברים שאתה רואה:',
    'senses-label-feel': 'שם 4 דברים שאתה מרגיש:',
    'senses-label-hear': 'שם 3 דברים שאתה שומע:',
    'senses-label-smell': 'שם 2 דברים שאתה מריח:',
    'senses-label-taste': 'שם דבר אחד שאתה טועם:',
    'senses-step-see': 'שים לב ל-5 דברים שאתה יכול לראות סביבך',
    'senses-step-see-desc': 'הבט סביבך וזהה 5 פרטים ויזואליים נפרדים — צבעים, צורות, אובייקטים או דפוסים.',
    'senses-step-feel': 'שים לב ל-4 דברים שאתה יכול להרגיש',
    'senses-step-feel-desc': 'שים לב לתחושות פיזיות — הכיסא מול גבך, האוויר על עורך, הרגליים על הרצפה.',
    'senses-step-hear': 'שים לב ל-3 דברים שאתה יכול לשמוע',
    'senses-step-hear-desc': 'הקשב לצלילים קרובים ורחוקים — תנועה, ציפורים, רעש מכשירים, הנשימה שלך.',
    'senses-step-smell': 'שים לב ל-2 דברים שאתה יכול לריח',
    'senses-step-smell-desc': 'זהה ריחות בסביבה. אם אין, חשב על 2 ריחות אהובים.',
    'senses-step-taste': 'שים לב לדבר אחד שאתה יכול לטעום',
    'senses-step-taste-desc': 'שים לב לטעם בפה. אם אין, שתה כוס מים והתמקד בטעם.',
    'senses-next': 'הבא →',
    'rooting-step1': 'סגור את העיניים. הרגש את הרגליים על הקרקע.',
    'rooting-step1-desc': 'עמוד או ישב בנוחות. לחץ את כפות הרגליים על הרצפה ושים לב למגע.',
    'rooting-step2': 'הדמיין שורשים צומחים מהרגליך לעומק האדמה.',
    'rooting-step2-desc': 'דמיין שורשים עבים הנמתחים כלפי מטה, ומאגרים אותך לקרקע המוצקה.',
    'rooting-step3': 'הרגש את יציבות האדמה תומכת בך.',
    'rooting-step3-desc': 'חש את המשקל והיציבות של כדור הארץ החוזק אותך. אתה עגון ובטוח.',
    'rooting-step4': 'נשום עמוק. עם כל נשימה, שאב יציבות דרך השורשים.',
    'rooting-step4-desc': 'דמיין אנרגיה רגועה ועקבית עולה מהאדמה דרך השורשים לגוף שלך.',
    'rooting-step5': 'אתה עגון, ממוקד ומוכן.',
    'rooting-step5-desc': 'קח נשימה אחרונה ועמוקה. כשאתה מוכן, פתח לאט את העיניים.',
    'rooting-next': 'הבא →',
    'rooting-notes-label': 'איך אתה מרגיש אחרי העיגון?',
    'breath-desc': 'נשום ל-4 שניות, החזק 7 שניות, נשוף 8 שניות.',
    'breath-ready': 'מוכן? לחץ התחלה.',
    'breath-inhale': 'נשום פנימה...',
    'breath-hold': 'החזק...',
    'breath-exhale': 'נשום החוצה...',
    'breath-start': '▶ התחל',
    'scan-step-head': 'התמקד בראש שלך. שחרר מתח.',
    'scan-step-head-desc': 'שים לב ללחץ בקרקפת, במצח או בלסת. נשום לאזורים אלה ושחרר.',
    'scan-step-face': 'עבור לפנים. רכך את הבעה שלך.',
    'scan-step-face-desc': 'הרף את העיניים, הלחיים, האף והשפתיים. תן לפנים להיות חלקות ושקטות.',
    'scan-step-neck': 'הרף את הצוואר והגרון.',
    'scan-step-neck-desc': 'שחרר מתח בשרירי הצוואר. תן לראש לנוח בעדינות.',
    'scan-step-shoulders': 'הורד את הכתפיים. שחרר כל משקל.',
    'scan-step-shoulders-desc': 'לרוב אנו נושאים מתח בכתפיים. הורד אותם מודע ונשום לאזור.',
    'scan-step-arms': 'הרף את הזרועות, המפרקים והידיים.',
    'scan-step-arms-desc': 'חש את הזרועות הופכות כבדות ורפויות. שחרר את האצבעות.',
    'scan-step-chest': 'נשום לתוך החזה. חש אותו מתרחב.',
    'scan-step-chest-desc': 'שים לב לנשימה ממלאת את החזה. תן לכל נשימה לשחרר רגשות נעוצים.',
    'scan-step-stomach': 'ריכוך הבטן והאזור.',
    'scan-step-stomach-desc': 'תן לבטן להיות רכה ורפויה. נשום עמוק לתוך הבטן.',
    'scan-step-legs': 'הרף את הרגליים, הברכיים והשוקיים.',
    'scan-step-legs-desc': 'חש את הרגליים הופכות כבדות ושקטות. שחרר מתח מהירכיים והברכיים.',
    'scan-step-feet': 'לבסוף, הרף את כפות הרגליים והאצבעות.',
    'scan-step-feet-desc': 'שים לב לחום בכפות הרגליים. שחרר את האצבעות. אתה רגוע לחלוטין.',
    'scan-next': 'הבא →',
    // Dream Tracker
    'dream-title': 'עוקב חלומות',
    'dream-desc': 'רשום חלומות, סמן סמלים, זהה פגיעות קדם-קוגניטיביות.',
    'dream-new': 'חלום חדש',
    'dream-new-btn': '✨ רשום חלום',
    'dream-new-desc': 'רשום חלום שאתה זוכר. כולל סמלים, רגשות ואלמנטים קדם-קוגניטיביים.',
    'dream-new-entry': 'רשומת חלום חדשה',
    'dream-entries': '📋 יומן חלומות',
    'dream-view-btn': '📋 צפה בחלומות',
    'dream-entry-title': 'רשומת חלום',
    'dream-date': 'תאריך',
    'dream-description': 'תיאור',
    'dream-mood': 'מצב רוח',
    'dream-symbols': 'סמלים',
    'dream-type': 'סוג חלום',
    'dream-precog': 'קדם-קוגניטיבי',
    'dream-precog-status': 'סטטוס קדם-קוגניטיבי',
    'dream-precog-event': 'אירוע שאימת/הפריך',
    'save-dream': '💾 שמור חלום',
    'dream-total': 'סה״כ',
    'dream-precog': 'קדם-קוגניטיבי',
    'dream-hits': 'פגיעות',
    'dream-lucid': 'מודע',
    'mood-happy': '😊 שמח',
    'mood-fear': '😨 פחד',
    'mood-neutral': '😐 ניטרלי',
    'mood-sad': '😢 עצוב',
    'mood-amazed': '😲 מופתע',
    'mood-peaceful': '😌 שליו',
    'sym-water': '💧 מים',
    'sym-flying': '🕊 טיסה',
    'sym-falling': '📉 נפילה',
    'sym-teeth': '🦷 שיניים',
    'sym-naked': '👤 ערום',
    'sym-chase': '🏃 מרדף',
    'sym-house': '🏠 בית',
    'sym-animals': '🐾 חיות',
    'sym-death': '💀 מוות',
    'sym-birth': '👶 לידה',
    'sym-deceased': '👻 נפטר',
    'sym-journey': '🗺 מסע',
    'type-normal': 'רגיל',
    'type-lucid': 'מודע',
    'type-precog': 'קדם-קוגניטיבי',
    'type-prophetic': 'נבואי',
    'type-nightmare': 'סיוט',
    'type-recurring': 'חוזר',
    'precog-pending': 'ממתין',
    'precog-hit': 'פגיעה',
    'precog-miss': 'פספס',
    // Random Viewer
    'random-viewer-title': 'צופה אובייקט אקראי',
    'random-viewer-desc': 'יעדים עיוורים מוויקיפדיה ותמונות אקראיות. תרגל עם נושאים בלתי צפויים.',
    'rv-how-to': 'איך זה עובד',
    'rv-step1': 'צור קוד יעד',
    'rv-step2': 'בחר סוג יעד (תמונה או מאמר)',
    'rv-step3': 'התמקד ורשום רושמים',
    'rv-step4': 'חשוף את היעד',
    'rv-step5': 'דרג את הדיוק שלך',
    'rv-target-code': 'קוד יעד',
    'rv-target-type': 'סוג יעד',
    'tt-image': '🖼 תמונה אקראית',
    'tt-wikipedia': '📖 מאמר ויקיפדיה',
    'rv-generate': '🎲 צור יעד',
    'rv-focus-instruction': 'התמקד בקוד היעד. רשום את הרושמים שלך למטה.',
    'rv-impressions': 'רושמים',
    'rv-reflection': 'הרהור',
    'rv-reveal': '🔍 חשוף יעד',
    'rv-click-reveal': 'לחץ לחשוף את היעד',
    'rv-rate': 'דרג דיוק',
    'rv-no-rating': 'לא נותן דירוג',
    'rv-save-next': '💾 שמור והבא',
    'rv-sessions': 'סשנים',
    'rv-avg-rating': 'דירוג ממוצע',
    'rv-best-rating': 'דירוג הטוב ביותר',
    'rv-history-title': '📊 היסטוריית סשנים',
    // Partner
    'partner-title': 'פלטפורמת שותפים',
    'partner-desc': 'תאם סשנים עם שותף. אחד מחזיק, אחד צופה. השווה תוצאות.',
    'partner-how': 'איך זה עובד',
    'partner-step1': 'בחר תפקיד (מחזיק או צופה)',
    'partner-step2': 'המחזיק מגדיר יעד ויוצר קוד',
    'partner-step3': 'הצופה מזין קוד ורשם רושמים',
    'partner-step4': 'השווה תוצאות ודרג דיוק',
    'partner-choose-role': 'בחר תפקיד',
    'partner-emoji-mode': '🎭 מצב אימוג\'י (בחר מ-8 אימוג\'י)',
    'partner-select-emoji': 'אנא בחר מטרת אימוג\'י',
    'role-holder': '🎯 מחזיק',
    'role-holder-desc': 'אתה מגדיר את היעד ומשווה תוצאות',
    'role-viewer': '👁 צופה',
    'role-viewer-desc': 'אתה מקבל קוד ורשם רושמים',
    'holder-set-target': 'גדיר יעד',
    'holder-set-desc': 'חשוב על אובייקט, מקום או אדם ספציפי. היה ספציפי.',
    'holder-target-name': 'תיאור יעד',
    'holder-target-details': 'פרטים (אופציונלי)',
    'holder-generate': '🎲 צור קוד',
    'holder-share-code': 'שתף קוד זה',
    'holder-share-desc': 'שתף קוד זה עם הצופה שלך. המתן שהצופה ישלח רושמים.',
    'holder-viewer-notes': 'רושמי הצופה',
    'holder-wait': 'ממתין לצופה לשלוח רושמים...',
    'holder-compare': '🔍 השווה תוצאות',
    'viewer-enter-code': 'הזן קוד סשן',
    'viewer-enter-desc': 'הזן את הקוד שהמחזיק נתן לך.',
    'viewer-code-label': 'קוד סשן',
    'viewer-start': '▶ התחל צפייה',
    'viewer-target-code': 'קוד יעד',
    'viewer-focus': 'התמקד בקוד היעד. רשום את הרושמים שלך.',
    'viewer-impressions': 'רושמים',
    'viewer-sensory': 'נתונים חושיים',
    'viewer-emotions': 'רגשות / תחושות',
    'viewer-your-impressions': 'הרושמים שלך',
    'viewer-share-impressions': 'שתף רושמים',
    'viewer-share-desc': 'העתק את הרושמים האלה ושליח אותם למחזיק.',
    'viewer-done': '✅ סיימתי — שלח למחזיק',
    'viewer-finish': '🔍 סיים',
    'comparison-title': '🔍 תוצאות השוואה',
    'comparison-holder': 'יעד המחזיק',
    'comparison-viewer': 'רושמי הצופה',
    'comp-rating': 'דירוג דיוק',
    'comp-rate-1': 'ללא התאמה',
    'comp-rate-2': 'חיבור קל',
    'comp-rate-3': 'התאמה חלקית',
    'comp-rate-4': 'התאמה טובה',
    'comp-rate-5': 'התאמה מצוינת!',
    'comp-notes': 'הערות על ההתאמה',
    'comp-save': '💾 שמור סשן',
    'partner-history': '📊 היסטוריית סשנים',
    'partner-sessions': 'סשנים',
    'partner-avg-rating': 'דירוג ממוצע',
    'partner-best': 'דירוג הטוב ביותר',
    // Dial Trainer
    'dial-title': 'מאמן מחוג',
    'dial-desc': 'השפיע על חץ אקראי בסקאלה מ-10- עד 10+ עם המחשבה שלך.',
    'dial-welcome': 'ברוכים הבאים למאמן מחוג',
    'dial-instruction': 'חץ מתחיל ב-0 ונע באופן אקראי כל חצי שנייה. בחר יעד (+10 או -10), ואז התמקד כדי להשפיע על החץ לכיוונו.',
    'dial-choose-target': 'בחר יעד',
    'dial-duration-label': 'משך (שניות)',
    'dial-focus-title': 'התמקד במחוג',
    'dial-focus-desc': 'נסה להשפיע על החץ לכיוון',
    'dial-current': 'נוכחי',
    'dial-elapsed': 'חלף',
    'dial-moves': 'תנועות',
    'dial-toward': 'לכיוון',
    'dial-away': 'הרחק',
    'dial-neutral': 'ניטרלי',
    'dial-stop': '⏹ עצור סשן',
    'dial-result': 'תוצאות סשן',
    'dial-target': 'יעד',
    'dial-final': 'מיקום סופי',
    'dial-difference': 'הפרש',
    'dial-ratio': 'יחס לכיוון',
    'dial-peak': 'מיקום שיא',
    'dial-strong': '🔥 השפעה חזקה!',
    'dial-promising': '✨ אות מבטיח',
    'dial-slight': '👀 השפעה קלה',
    'dial-weak': '😐 אין אות ברור',
    'dial-history': '📊 היסטוריה',
    'dial-sessions': 'סשנים',
    'dial-avg-ratio': 'ממוצע % לכיוון',
    'dial-best': 'הפרש הטוב ביותר',
    'dial-start': '▶ התחל סשן',
    'dial-save': '💾 שמור סשן',
    'about-page': 'ℹ️ אודות',
    'about-hero-title': 'הערכת הפיתוח הפסיכי שלך',
    'about-hero-desc': 'סוויטה חינמית בקוד פתוח של 18 אפליקציות לעזרה בחקר ופיתוח יכולות קריאת מחשבות דרך תרגול מסודר, יומן וניתוח.',
    'about-what-title': 'מה זה Psychic101?',
    'about-what-desc': 'Psychic101 הוא אוסף כלים לתרגול בדפדפן לחקר תפיסה חושי-חויה (ESP), ראייה מרחוק, ותופעות פסיכו-אקטיביות קשורות. כל אפליקציה מתמקדת במיומנות ספציפית, מתרגול קלפי זנר קלאסי ועד פרוטוקול CRV מלא.',
    'about-what-philosophy': 'הפרויקט מבוסס על רעיון פשוט: קשב ואינטואיציה הם מיומנויות שצומחות דרך תרגול עקבי ומסודר — כמו כל מיומנות אחרת. אם תופעות פסי אמיתיות — זו שאלה מדעית פתוחה; התרגול עצמו מחדד את המודעות והוא מהנה בכל מקרה. האפליקציות מספקות את המסגרת; אתה מספק את המיקוד.',
    'about-privacy': 'אתר זה אינו עוקב אחר הנתונים שלך. כל מה שאתה רואה נשמר באופן מקומי בדפדפן שלך. שוחרר כקוד פתוח למטרות בדיקה וחינוכיות.',
    'about-apps-title': 'האפליקציות',
    'about-research-title': 'יסודות המחקר',
    'about-research-desc': 'שיטות התרגול ב-Psychic101 מבוססות על עשורים של מחקר, כולל:',
    'about-research-note': 'למחקר מפורט, ראו <a href="https://github.com/ErezIsrael/psychic101/blob/main/research.md" target="_blank" rel="noopener">research.md</a> ו-<a href="https://github.com/ErezIsrael/psychic101/blob/main/TRAINING_TECHNIQUES.md" target="_blank" rel="noopener">TRAINING_TECHNIQUES.md</a> במאגר הפרויקט.',
    // Honesty panel (v1.9.2)
    'science-title': '🔬 המדע, ביושר',
    'science-intro': 'אתם ראויים לתמונה המלאה — גם החלקים המעניינים וגם ההסתייגויות.',
    'science-solid-title': 'מה שיש עליו עדות מוצקה',
    'science-solid-1': '<strong>קשב ומודעות גופנית:</strong> מטא-ניתוח קדם-רשום מ-2025 (29 מחקרי RCT, כ-2,200 משתתפים) מצא שתרגול מיינדפולנס מייצר שיפור קטן-עדבינוני באינטרסופציה (מודעות פנימית) ובקשב. <a href="https://www.nature.com/articles/s41598-025-22661-4" target="_blank" rel="noopener">Treves et al., Scientific Reports</a>',
    'science-solid-2': '<strong>זכירת חלומות:</strong> ניהול יומן חלומות משפר באופן אמין את זכירת החלומות — אחד הממצאים האמינים ביותר במחקר השינה. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6378621/" target="_blank" rel="noopener">מחקר</a>',
    'science-contested-title': 'מה ששנוי במחלוקת',
    'science-contested-1': '<strong>פסי וראייה מרחוק:</strong> מטא-ניתוח מסוג registered-report משנת 2024 על מחקרי Ganzfeld דיווח על אפקטים שהחזיקו מעמד בבדיקת הטיית פרסום <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11134153/" target="_blank" rel="noopener">(Tressoldi & Storm)</a>, אך ביקורת שפורסמה טוענת ששגיאות סטטיסטיות נפחו את האפקטים <a href="https://doi.org/10.31156/jaex.26222" target="_blank" rel="noopener">(JAEX)</a>, וסקירה מ-2025 שואלת מה מחקר פסי יכול ואינו יכול לטעון <a href="https://doi.org/10.1080/09540261.2025.2466485" target="_blank" rel="noopener">(סקירת 2025)</a>. סיכום כן: אפקטים קטנים ושנויים במחלוקת — התייחסו לזה כחקרר, לא כראיה.',
    'science-scores-title': 'מה שהציונים כאן אומרים',
    'science-scores': 'דיוק, רצפים ורמות הם משוב אימון — הם עוזרים לזהות דפוסים ולהישאר סקרנים. הם אינם הוכחה שיש למישהו כוחות פסיכיים, ואנחנו לעולם לא מציגים אותם כך.',
    'science-care': 'זה משחק, לא טיפול: Psychic101 אינו מציג טענות רפואיות או נפשיות. אם תרגול משאיר אתכם חרדים או מבולבלים, קחו הפסקה — תרגול עיגון, אוויר צלול או שיחה עם מישהו שאתם סומכים עליו יכולים לעזור.',
    'science-hub-summary': '🔬 על המדע — מה מוכח, מה משחק',
    'science-hub-1': 'Psychic101 הוא מגרש אימונים. חלק ממה שאנחנו מתרגלים לו יש מדע מוצק מאחוריו — קשב, מודעות גופנית, זכירת חלומות. גם אפקטים של פסי (ESP) וגם ראייה מרחוק הם נושאי מחקר אמיתיים, אבל התוצאות קטנות ושנויות במחלוקת.',
    'science-hub-2': 'ציונים וסטטיסטיקות כאן הם משוב אימון, לא הוכחה לכוחות. חקרו, למדו, תיהנו — האמינו במה שאתם רוצים.',
    'science-hub-more': 'קראו את התמונה המלאה בעמוד האודות ←',
    'about-how-title': 'איך להשתמש',
    'about-how-1': '<strong>התחל עם עיגון</strong> — השתמש במדריך העיגון לפני כל סשן כדי למקד את עצמך ולהפחית חפיפה אנליטית (AOL).',
    'about-how-2': '<strong>תרגל יומיומית</strong> — עקביות חשובה יותר מאורך זמן. גם 10 דקות ביום בונות מיומנות לאורך זמן.',
    'about-how-3': '<strong>רשם הכל</strong> — רשם רושמים ביומן הפסיכי, גם אם הם נראים טיפשיים. דפוסים מתגלים לאורך זמן.',
    'about-how-4': '<strong>עקוב אחר ההתקדמות</strong> — השתמש במנתח קו האות כדי לראות מגמות דיוק, לזהות שעות שיא, ולנהל AOL.',
    'about-how-5': '<strong>תרגל עם שותפים</strong> — פלטפורמת השותפים מאפשרת לך לתיאם סשנים עם חבר למשוב מסודר.',
    'about-roadmap-title': 'מפת דרכים לתרגול',
    'about-tech-title': 'פרטים טכניים',
    'about-tech-1': '100% צד לקוח — ללא שרת, ללא מסד נתונים, ללא מעקב. הנתונים שלך נשארים בדפדפן שלך.',
    'about-tech-2': 'בנוי עם HTML, CSS ו-JavaScript טהורים — ללא פריימוורקים, ללא תלות חיצונית.',
    'about-tech-3': 'עיצוב רספונסיבי מובייל-פירסט — עובד על טלפונים, טאבלטים ומחשבים.',
    'about-tech-4': 'תמיכה רב-לשונית — אנגלית, עברית וערבית (RTL).',
    'about-tech-5': 'קוד פתוח — זמין ב-<a href="https://github.com/ErezIsrael/psychic101" target="_blank">GitHub</a>.',
    // Legal pages
    'legal-privacy-title': 'מדיניות פרטיות',
    'legal-terms-title': 'תנאי שירות',
    'legal-accessibility-title': 'הצהרת נגישות',
    'legal-last-updated': 'עודכן לאחרונה',
    'legal-privacy-heading': 'מדיניות פרטיות',
    'legal-terms-heading': 'תנאי שירות',
    'legal-accessibility-heading': 'הצהרת נגישות',
    'legal-privacy-h1': '1. נתונים שאנו מאחסנים',
    'legal-privacy-p1': 'Psychic101 מאחסן נתונים <strong>בלעדית בדפדפן שלך</strong> באמצעות <code>localStorage</code> או <code>sessionStorage</code>. אף נתון אינו מועבר לשרת, נשלח לצד שלישי, או מאוחסן במסד נתונים.',
    'legal-privacy-p2': 'סוגי הנתונים המאוחסנים כוללים:',
    'legal-privacy-li1': '<strong>נתוני אימון:</strong> תוצאות סשנים, ציוני דיוק, דירוגים ממאמן ראייה מרחוק, מאמן סמלי זנר, מאמן ניחוש קלפים, מאמן מחוג, ופלטפורמת שותפים.',
    'legal-privacy-li2': '<strong>רשומות יומן:</strong> טקסט שאתה כותב ביומן הפסיכי ועוקב החלומות.',
    'legal-privacy-li3': '<strong>תוצאות הערכה:</strong> פרופיל חוש הקליר שלך ממזהה חוש הקליר.',
    'legal-privacy-li4': '<strong>יומן סשני עיגון:</strong> רשומות של תרגילי עיגון שבוצעו.',
    'legal-privacy-li5': '<strong>העדפת שפה:</strong> השפה שבחרת (אנגלית או עברית).',
    'legal-privacy-h2': '2. ללא עוגיות',
    'legal-privacy-p3': 'Psychic101 <strong>אינו</strong> משתמש בעוגיות. כל הנתונים הקבועים מאוחסנים באמצעות <code>localStorage</code> או <code>sessionStorage</code>, שהם מנגנוני אחסון מבוססי דפדפן שמחזיקים נתונים על המכשיר שלך בלבד.',
    'legal-privacy-h3': '3. ללא שירותים חיצוניים',
    'legal-privacy-p4': 'Psychic101 אינו טוען סקריפטים חיצוניים, אנליטיקה, פרסומות או שירותי מעקב. שתי תכונות מושכות יעדי אימון אקראיים מהרשת בעת השימוש בהן: <strong>צופה האובייקט האקראי</strong> מבקש תקצירי ערכים אקראיים מ-Wikipedia API ותמונות אקראיות מ-picsum.photos, ו<strong>מאמן הראייה מרחוק</strong> מציג תמונות אקראיות מ-picsum.photos. הבקשות אינן מכילות נתונים אישיים — נתוני האימון שלך לא עוזבים את המכשיר שלך.',
    'legal-privacy-p4b': 'הערה על קלט קול: כפתור הקול ב-Dream Catcher משתמש בשירות ההכרה הקולית המובנה בדפדפן שלך (למשל Google ב-Chrome). הקול מעובד על ידי השירות ואינו נשלח או נשמר על ידי Psychic101.',
    'legal-privacy-h4': '4. מחיקת נתונים',
    'legal-privacy-p5': 'אתה יכול למחוק את כל הנתונים המאוחסנים בכל עת על ידי:',
    'legal-privacy-li6': 'ניקוי נתוני האתר של הדפדפן שלך עבור הדומיין הזה',
    'legal-privacy-li7': 'שימוש בתכונת "ניקוי נתוני גלישה" של הדפדפן',
    'legal-privacy-li8': 'מחיקת רשומות בודדות בתוך האפליקציה',
    'legal-privacy-p6': 'ההוראות משתנות לפי דפדפן. ברוב הדפדפנים, עבור להגדרות → פרטיות → נקה נתוני גלישה, ובחר "עוגיות ונתוני אתר אחרים" או "נתוני אחסון מקומי".',
    'legal-privacy-h5': '5. בסיס חוקי',
    'legal-privacy-p7': 'מדיניות זו עומדת בדרישות <strong>חוק הגנת הפרטיות (תיקון 13)</strong> הישראלי. מכיוון שנתונים מאוחסנים רק על המכשיר שלך ואינם מועברים לעולם, הסיכון לפרטיות שלך מינימלי. עם זאת, אנו מאמינים בשקיפות מלאה לגבי מה נתונים מאוחסנים ולמה.',
    'legal-privacy-h6': '6. יצירת קשר',
    'legal-privacy-p8': 'לשאלות על מדיניות פרטיות זו או בקשות נתונים, אנא צור איתנו קשר דרך מאגר הפרויקט ב-<a href="https://github.com/ErezIsrael/psychic101" target="_blank">GitHub</a>.',
    'legal-terms-h1': '1. אופי השירות',
    'legal-terms-p1': 'Psychic101 הוא אוסף כלים לאימון מבוססי דפדפן שנועדו <strong>למטרות חינוכיות ובידור בלבד</strong>. האפליקציות מספקות תרגילים מסודרים בהשראת שיטות מחקר היסטוריות בפסיכולוגיה פסיכית.',
    'legal-terms-h2': '2. ללא טענות רפואיות או מדעיות',
    'legal-terms-p2': 'Psychic101 <strong>אינו</strong> עושה טענות רפואיות, מדעיות או פסיכולוגיות. יכולות פסיכיות, ESP וראייה מרחוק <strong>אינן מוכחות מדעית</strong> ואין להסתמך עליהן לקבלת החלטות מעשיות, אבחון רפואי או ייעוץ מקצועי.',
    'legal-terms-h3': '3. ללא אחריות לתוצאות',
    'legal-terms-p3': 'תוצאות מתרגילי האימון <strong>אינן מובטחות</strong>. חוויות אישיות משתנות במידה רבה. מדדי הדיוק המסופקים על ידי האפליקציות הם למטרות מעקב עצמי בלבד ואין לפרש אותם כראיה ליכולת פסיכית.',
    'legal-terms-h4': '4. נתוני משתמש',
    'legal-terms-p4': 'כל הנתונים שנוצרו על ידי השימוש שלך ב-Psychic101 מאוחסנים <strong>מקומית בדפדפן שלך</strong>. אנו אינו אוספים, מעבירים או מאחסנים נתונים אישיים על שרתים. ראה את <a href="privacy-he.html">מדיניות הפרטיות</a> שלנו לפרטים.',
    'legal-terms-h5': '5. קניין רוחני',
    'legal-terms-p5': 'הקוד, העיצוב והתוכן המקורי של Psychic101 הם רכושו של מחבר הפרויקט. הפרויקט זמין תחת רישיון קוד פתוח ב-<a href="https://github.com/ErezIsrael/psychic101" target="_blank">GitHub</a>. שיטות האימון המתוארות מבוססות על מחקר פסיכולוגי פסיכי זמין לציבור.',
    'legal-terms-h6': '6. הגבלת אחריות',
    'legal-terms-p6': 'Psychic101 מסופק "כפי שהוא" ללא אחריות מסוג כלשהו. המחברים אינם אחראים לנזקים, אובדנים או השפעות שליליות הנובעות משימוש בתוכנה זו. אתה משתמש ב-Psychic101 על אחריותך האישית.',
    'legal-terms-h7': '7. דיני החלים',
    'legal-terms-p7': 'תנאים אלו כפופים לחוקי מדינת ישראל. כל מחלוקות ייפתרו בבתי המשפט של ישראל.',
    'legal-terms-h8': '8. שינויים בתנאים אלו',
    'legal-terms-p8': 'תנאים אלו עשויים להתעדכן מעת לעת. שינויים יישקפו במאגר הפרויקט ובדף זה.',
    'legal-access-h1': 'המחויבות שלנו',
    'legal-access-p1': 'Psychic101 מחויב להבטחת נגישות דיגיטלית לאנשים עם מוגבלויות. אנו משפרים ללא הרף את חוויית המשתמש לכולם ושואפים להתאים את עצמנו ל-<strong>Web Content Accessibility Guidelines (WCAG) 2.1 Level AA</strong> ולתקן הישראלי <strong>IS 5568</strong>.',
    'legal-access-h2': 'תכונות נגישות נוכחיות',
    'legal-access-li1': '<strong>HTML סמנטי:</strong> הדפים משתמשים בהיררכיית כותרות נכונה, <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>, ו-<code>&lt;footer&gt;</code>.',
    'legal-access-li2': '<strong>קישור דילוג:</strong> קישור "דלג לתוכן" מסופק בכל הדפים למשתמשי מקלדת וקוראי מסך.',
    'legal-access-li3': '<strong>נגישות מקלדת:</strong> כל האלמנטים האינטראקטיביים ניתנים לתפעול דרך ניווט במקלדת.',
    'legal-access-li4': '<strong>אינדיקטורי מיקוד:</strong> קווי מתאר גלויים מסופקים לכל האלמנטים האינטראקטיביים.',
    'legal-access-li5': '<strong>ניגודיות צבע:</strong> צבעי טקסט ורקע עומדים בדרישות יחס ניגודיות WCAG AA (מינימום 4.5:1 לטקסט רגיל).',
    'legal-access-li6': '<strong>עיצוב רספונסיבי:</strong> האתר עובד על טלפונים, טאבלטים ומחשבים עם יעדי נגיעה מתאימים (מינימום 48×48 פיקסלים).',
    'legal-access-li7': '<strong>הצהרת שפה:</strong> התכונה <code>lang</code> מוגדרת נכון בכל הדפים ומתעדכנת דינמית בעת המעבר בין אנגלית, עברית וערבית.',
    'legal-access-li8': '<strong>תמיכת RTL:</strong> תמיכה מלאה בפריסה מימין לשמאל לעברית, כולל כיוון טקסט נכון ואלמנטים ממשק משתמש ממוירים.',
    'legal-access-li9': '<strong>תאימות לקוראי מסך:</strong> תכונות ARIA ו-markup סמנטי מסייעים למשתמשי קוראי מסך.',
    'legal-access-h3': 'מגבלות ידועות',
    'legal-access-li10': 'אלמנטי canvas אינטראקטיביים מסוימים (ציור איידיוגרמה, מאמן מחוג) עשויים להציג אתגרים למשתמשי קוראי מסך. אנו עובדים על ספק תיאורי טקסט חלופיים.',
    'legal-access-li11': 'ויזואליזציות נתונים מורכבות במנתח קו האות עשויות לא להיות נגישות לחלוטין לכל טכנולוגיות הסיוע.',
    'legal-access-h4': 'משוב',
    'legal-access-p2': 'אנו מקבלים בברכה את המשוב שלך על נגישות Psychic101. אם נתקלת במחסומי נגישות, אנא הודע לנו:',
    'legal-access-li12': 'פתח issue במאגר ה-<a href="https://github.com/ErezIsrael/psychic101" target="_blank">GitHub</a> שלנו',
    'legal-access-h5': 'הערכה',
    'legal-access-p3': 'תהליך ההערכה של נגישות Psychic101 כולל:',
    'legal-access-li13': 'ביקורת עצמית מול קריטריוני WCAG 2.1 AA ו-IS 5568',
    'legal-access-li14': 'כלי בדיקה אוטומטיים לנגישות',
    'legal-access-li15': 'בדיקה ידנית עם ניווט מקלדת וקוראי מסך',
    'legal-copyright': '© 2026 Psychic101. כל הזכויות שמורות.',
    'legal-disclaimer': 'Psychic101 מסופק למטרות חינוכיות ובידור בלבד. לא נעשות טענות רפואיות, מדעיות או פסיכולוגיות.',
    'legal-bug-link': '🐛 דווח על באג',
    'legal-game-link': '🚀 משחק',
    'legal-profile-link': '🔮 פרופיל',
    'version-tag': 'v{v}',
    'legal-privacy-link': 'מדיניות פרטיות',
    'legal-terms-link': 'תנאי שירות',
    'legal-access-link': 'נגישות',
    // Phase 1 — Gamification
    'streak-start': 'התחל להתאמן כדי לבנות רצף!',
    'streak-days': 'רצף ימים',
    'challenge-title': 'אתגר היום',
    'fact-title': 'הידעת?',
    // Phase 3 — Profile & Retention
    'badges-title': '🏆 תגים',
    'profile-title': '🔮 הפרופיל הפסיכי שלך',
    'profile-total-sessions': 'סה"כ סשנים',
    'profile-week-sessions': 'השבוע',
    'profile-streak': 'רצף נוכחי',
    'profile-level': 'רמה',
    'profile-xp': 'סה"כ XP',
    'profile-badges': 'תגים הושגו',
    'onboard-title': '🔮 ברוכים הבאים ל-Psychic101',
    'onboard-close': 'סגירת המדריך',
    'onboard-desc': 'המסע שלך לגילוי פסיכי מתחיל כאן. הנה איך לקבל את המרב מהחוויה:',
    'onboard-step1': 'התחל עם האפליקציות שמעניינות אותך ביותר',
    'onboard-step2': 'תרגל קצת כל יום — עקביות היא המפתח',
    'onboard-step3': 'תעד את החוויות שלך כדי לעקוב אחר הצמיחה',
    'onboard-step4': 'זכה בתגים ו-XP כשאתה חוקר',
    'onboard-start': 'בוא נתחיל!',
    'weekly-report-title': '📊 דוח שבועי',
    // Phase 4 — New Apps
    'catcher-title': 'לוכד חלומות',
    'catcher-greeting': 'האם חלמת הלילה?',
    'catcher-desc': 'תפוס את החלומות שלך כשהם טריים. תג, תאר, וחפש דפוסים לאורך זמן.',
    'catcher-log': '🌟 רישום חלום מהיר',
    'catcher-tags': 'על מה היה החלום?',
    'catcher-note-placeholder': 'תאר את החלום... (אופציונלי)',
    'catcher-voice': 'לחץ לדבר על החלום שלך',
    'catcher-mood': 'איך זה הרגיש?',
    'catcher-save': '💫 שמור חלום',
    'tele-title': 'משחק טלפאתיה',
    'tele-rounds': 'סיבובים',
    'tele-connections': 'חיבורים',
    'tele-rate': 'שיעור',
    'tele-sender': '🧠 שחקן א — שולח',
    'tele-sender-instr': 'בחר אימוג\'י והתמקד בו. אל תתן לשחקן ב לראות!',
    'tele-sender-done': 'התמקדתי — העבר לשחקן ב',
    'tele-receiver': '👁 שחקן ב — מקבל',
    'tele-receiver-instr': 'חשוד איזה אימוג\'י שחקן א חושב עליו...',
    'tele-hit': 'שניכם חשדתם את אותו אימוג\'י!',
    'tele-miss': 'לא הפעם...',
    'tele-miss-msg': 'המשיכו לנסות — החיבור גדל עם תרגול!',
    'tele-next': 'סיבוב הבא →',
    'tele-reset': 'אפס ניקוד',
    // Phase 4 — Shareable Results
    'share-title': '📋 שתף את התוצאות שלך',
    'share-copy': 'העתק ללוח',
    'share-copied': '✅ הועתק!',
    'beat-challenge': 'אתגר! מישהו רשם',
    'beat-them': '— אפשר לנצח אותו?',
    'theme-toggle': 'החלפה למצב כהה',
    // Phase 4 — Sound Effects
    'sound-toggle': '🔊 אפקטים קוליים',
    // Phase 4 — Visual Enhancements
    'visual-card-flip': 'הפוך קלף',
    'visual-progress': 'התקדמות',
    'visual-streak-flame': '🔥 רצף',
  },
  ar: {
    'footer-home': 'الرئيسية',
    'footer-about': 'حول',
    'footer-privacy': 'الخصوصية',
    'card-notes-placeholder': 'ماذا شعرت؟ ألوان، درجات حرارة، أشكال...',
    'card-result-placeholder': 'كيف كان السشن؟ هل ظهرت أنماط؟',
    'zener-notes-placeholder': 'كيف كان السشن؟ هل ظهرت أنماط؟',
    'dream-title-ph': 'مثال: التحليق فوق مدينة',
    'dream-desc-ph': 'صف الحلم بالتفصيل...',
    'dream-precog-ph': 'أي حدث تنبأ به الحلم؟',
    'dream-search-ph': 'ابحث في الأحلام...',
    'senses-ph': 'اكتب ما تلاحظه...',
    'rooting-ph': 'صف الإحساس...',
    'entry-title-ph': 'مثال: حدس مسبق حول مكالمة هاتفية',
    'entry-impression-ph': 'ماذا رأيت أو شعرت أو سمعت أو أحسست؟',
    'entry-context-ph': 'ماذا كنت تفعل؟ أين كنت؟',
    'entry-outcome-ph': 'هل حدث شيء يؤكد ذلك أو ينفيه؟',
    'search-entries': 'ابحث في الإدخالات...',
    'holder-target-ph': 'مثال: برج إيفل عند الغروب',
    'holder-details-ph': 'السمات الأساسية، الألوان، السياق...',
    "holder-viewer-ph": "الصق انطباعات المشاهد هنا...",
    'viewer-code-ph': 'مثال: RV-4A7B',
    'viewer-impressions-ph': 'ألوان، أشكال، قوام، مشاعر، أماكن...',
    'viewer-sensory-ph': 'بصري، سمعي، لمسي، شمي...',
    'viewer-emotions-ph': 'مشاعر، أمزجة، مفاهيم مجردة...',
    'comp-notes-ph': 'ما الذي تطابق؟ وما الذي لم يتطابق؟',
    'rv-impressions-ph': 'ألوان، أشكال، قوام، مشاعر، أماكن...',
    'rv-reflection-ph': 'ما الذي تطابق؟ وما الذي لم يتطابق؟',
    'lang-label': 'اللغة',
    // Hub nav chips, streak CTA, app-card status (v1.11.0)
    'chip-quick': '🚀 ابدأ',
    'chip-rv': '🎯 رؤية',
    'chip-esp': '🃏 ESP',
    'chip-play': '🎮 لعب',
    'chip-journal': '📖 يوميات',
    'chip-prep': '🧘 تحضير',
    'streak-cta-today': '🔥 سلسلة من {n} أيام — تدربت اليوم. عد غدًا!',
    'streak-cta-keep': '🔥 سلسلة من {n} أيام — واصل!',
    'streak-cta-start': '🔥 ابدأ سلسلة تدريب يومية!',
    'streak-cta-btn': 'تدرّب الآن',
    'status-today': 'اليوم',
    'status-yesterday': 'أمس',
    'status-days-ago': 'قبل {n} أيام',
    'back-home': '← العودة إلى الرئيسية',
    'back': '← رجوع',
    'quit': '← خروج',
    'save': '💾 حفظ',
    'next': 'التالي →',
    'previous': '← السابق',
    'finish': '📊 إنهاء',
    'start': 'ابدأ',
    'continue': '▶ متابعة',
    'reveal': '🔍 اكشف',
    'submit': '🔍 إرسال',
    'history': '📋 السجل',
    'training': '🏋 التدريب',
    'close': 'إغلاق',
    'skip-to-content': 'تخطي إلى المحتوى',
    'loading-tip': 'جارٍ تحميل نصيحة...',
    'no-data': 'لا توجد بيانات بعد.',
    'date': 'التاريخ',
    'notes': 'ملاحظات',
    'rating': 'التقييم',
    'duration': 'المدة',
    'accuracy': 'الدقة',
    'score': 'النتيجة',
    'session-score': 'نتيجة السشن',
    'total-score': 'النتيجة الإجمالية',
    'points': 'النقاط',
    'excellent': 'ممتاز',
    'great': 'رائع',
    'good': 'جيد',
    'fair': 'مقبول',
    'needs-practice': 'يحتاج تدريباً',
    'sessions': 'الجلسات',
    'total': 'المجموع',
    'correct': 'صحيح',
    'chance': 'الاحتمال',
    'over-chance': 'فوق الاحتمال',
    'trials': 'المحاولات',
    'exact': 'تطابق تام',
    'same-suit': 'نفس الفئة',
    'same-color': 'نفس اللون',
    'miss': 'إخفاق',
    'all-miss': 'كلها إخفاقات',
    'day-streak': 'أيام متتالية',
    'avg-rating': 'متوسط التقييم',
    'total-trials': 'إجمالي المحاولات',
    'total-rounds': 'إجمالي الجولات',
    'exact-matches': 'التطابقات التامة',
    'exact-pct': 'نسبة التطابق التام',
    'per-symbol-accuracy': 'دقة كل رمز',
    'chi-square': 'تحليل مربع كاي',
    'session-notes': 'ملاحظات السشن',
    'reflection': 'تأمل',
    'impression-notes': 'ملاحظات الانطباعات',
    'feedback-notes': 'ما الذي تطابق؟ وما الذي لم يطابق؟',
    'self-assessment': 'التقييم الذاتي',
    'accuracy-rating': 'تقييم الدقة',
    'your-impressions': 'انطباعاتك',
    'target-revealed': '🎯 تم كشف الهدف',
    'session-history': '📊 سجل السشنات',
    'card-history': '📊 سجل تخمين الأوراق',
    'zener-history': '📊 سجل زينر',
    'daily-exercises': 'تمارين التدريب اليومية',
    'training-log': 'سجل التدريب',
    'score-breakdown': 'تفصيل النتيجة',
    'recommended-training': 'التدريب الموصى به',
    'clair-profile': 'ملف حواس Clair لديك',
    'next-trial': '▶ المحاولة التالية',
    'save-session': '💾 حفظ السشن',
    'save-next': '💾 حفظ والجولة التالية',
    'start-round': '🃏 بدء جولة جديدة',
    'start-session': '⭕ بدء سشن جديد',
    'start-assessment': '🔮 بدء التقييم',
    'view-results': '📊 عرض النتائج',
    'go-training': '🏋 إلى التدريب',
    'start-new-session': '✨ بدء سشن جديد',
    'continue-session': '▶ متابعة السشن',
    'continue-sensory': 'المتابعة إلى البيانات الحسية →',
    'continue-dimensions': 'المتابعة إلى الأبعاد →',
    'continue-emotions': 'المتابعة إلى المشاعر →',
    'reveal-target': '🔍 كشف الهدف',
    'log-complete': '✓ اكتمل السجل',
    'no-sessions': 'لا توجد سشنات بعد. ابدأ أول سشن لك!',
    'no-rounds': 'لا توجد جولات بعد. ابدأ التخمين!',
    'no-exercises': 'لم يتم تسجيل أي تمارين بعد.',
    'complete-assessment': 'أكمل التقييم أولاً لرؤية التمارين المخصصة لك.',
    'no-assessment': 'لا توجد بيانات تقييم. أكمل التقييم أولاً.',
    'select-symbol': 'الرجاء اختيار رمز قبل الإرسال.',
    'select-suit-rank': 'الرجاء اختيار الفئة والرتبة قبل الكشف.',
    'need-10-trials': 'تحتاج إلى 10 محاولات على الأقل لتحليل مربع كاي.',
    'chi-sig': '✅ دالة إحصائياً! χ² = {chi2} (القيمة الحرجة: {critical})',
    'chi-ns': '⚠ يقترب من الدلالة. χ² = {chi2} (القيمة الحرجة: {critical})',
    'chi-low': 'غير دال. χ² = {chi2} (القيمة الحرجة: {critical})',
    'zener-title': '⭕ رموز زينر',
    'zener-subtitle': '— مدرب ESP',
    'zener-desc': 'بحث ESP كلاسيكي باستخدام 5 رموز. الاحتمال العشوائي 20% — النتائج المستمرة فوق 25% جديرة بالاهتمام.',
    'zener-symbols-title': 'رموز زينر الخمسة',
    'circle': 'دائرة',
    'cross': 'صليب',
    'waves': 'موجات',
    'square': 'مربع',
    'star': 'نجمة',
    'trials-per-session': 'المحاولات لكل سشن',
    'what-symbol': 'أي رمز تحس؟',
    'focus-hidden': 'ركز على الرمز المخفي. اختر ما يخبرك به حدسك.',
    'correct': '🎯 صحيح!',
    'incorrect': '❌ غير صحيح — كان الهدف {sym}',
    'you-guessed': 'خمنت: {guess}  |  الهدف: {target}',
    'excellent': '🌟 ممتاز — أعلى بكثير من الاحتمال!',
    'above-chance': '👍 فوق الاحتمال — عمل جيد!',
    'near-chance': '👁 قريب من الاحتمال — واصل التدريب!',
    'below-chance': '📉 أقل من الاحتمال — لا تحبط.',
    'zener-correct': 'صحيح',
    'zener-total': 'المجموع',
    'zener-all-miss': 'لا تخمينات صحيحة',
    'card-title': '🃏 تخمين الأوراق',
    'card-subtitle': '— مدرب ESP',
    'card-desc': 'ركز على ظهر الورقة، ثم سجل انطباعك الحدسي عن الورقة المخفية. اختبر رؤيتك الخارقة!',
    'how-to-play': 'كيفية اللعب',
    'deck-type': 'نوع المجموعة',
    'full-deck': 'مجموعة كاملة (52 ورقة)',
    'simplified': 'مبسطة (4 فئات × 10)',
    'what-card': 'أي ورقة تحس؟',
    'focus-card': 'ركز على ظهر الورقة. اختر الفئة والرتبة التي يشير إليها انطباعك.',
    'suit': 'الفئة',
    'rank': 'الرتبة',
    'spades': 'السباتي',
    'hearts': 'القلوب',
    'diamonds': 'الألماس',
    'clubs': 'الستك',
    'exact-match': '🎯 تطابق تام!',
    'same-suit-badge': '👍 نفس الفئة!',
    'same-color-badge': '👁 نفس اللون',
    'miss-badge': '❌ إخفاق',
    'rv-title': '🔮 Psychic101',
    'rv-subtitle': '— مدرب RV',
    'rv-desc': 'تدرّب على الرؤية عن بُعد المنضبطة (CRV) مع أهداف عشوائية. يعطيك كل سشن رمز هدف — سجل انطباعاتك، ثم اكشف الهدف للمقارنة.',
    'rv-source-title': '🎯 مصدر الهدف',
    'rv-source-random': '🎲 هدف عشوائي',
    'rv-source-community': '🌐 رمز مجتمعي',
    'rv-community-label': 'رمز هدف خارجي',
    'rv-community-placeholder': 'الصق رمز الهدف من مصدره (مثال: هدف r/remoteviewing الأسبوعي)',
    'rv-community-hint': 'يشغّل التطبيق البروتوكول الأعمى نفسه. بعد السشن، قارن انطباعاتك بالهدف الحقيقي من مصدره.',
    'rv-community-required': 'الرجاء إدخال رمز الهدف الخارجي (أو التبديل إلى هدف عشوائي).',
    'rv-community-reveal': '🌐 استخدم هذا السشن رمز هدف خارجياً — لا يستطيع التطبيق كشفه. قارن انطباعاتك بالهدف الحقيقي من مصدره، ثم قيّم السشن أدناه.',
    'rv-tcat-label': 'أي نوع من الأهداف كان؟',
    'rv-tcat-person': 'شخص',
    'rv-tcat-place': 'مكان',
    'rv-tcat-object': 'جسم',
    'rv-tcat-nature': 'طبيعة',
    'rv-tcat-structure': 'بنية',
    'rv-tcat-abstract': 'مجرد',
    'rv-tcat-unknown': 'غير معروف',
    'rv-tcat-unspecified': 'غير محدد',
    'analyzer-insights-title': '📈 رؤى التدريب',
    'analyzer-insights-rv-cats': 'الرؤية عن بُعد — متوسط التقييم حسب نوع الهدف',
    'analyzer-insights-rv-source': 'الرؤية عن بُعد — حسب مصدر الهدف',
    'analyzer-insights-zener': 'زينر — معدل الإصابة حسب الرمز',
    'analyzer-insights-trend-up': 'في تحسن',
    'analyzer-insights-trend-down': 'في تراجع',
    'analyzer-insights-trend-flat': 'مستقر',
    'analyzer-insights-empty': 'لا توجد تقييمات RV أو سشنات زينر بعد — تظهر الرؤى عند امتلاكك بيانات تدريب.',
    'community-hero-title': '🌐 تدرّب مع المجتمع',
    'community-hero-desc': 'الأهداف العمياء تجعل التدريب واقعياً. خذ رمز هدف من أحد مصادر المجتمع هذه، وشغّله عبر مدرب الرؤية عن بُعد، وانظر ما تلتقطه.',
    'community-how-title': 'كيفية استخدام أهداف المجتمع',
    'community-how-1': '<strong>اختر مصدراً</strong> أدناه وانسخ رمز هدفه أو معرّفه.',
    'community-how-2': '<strong>افتح <a href="rv-trainer.html">مدرب الرؤية عن بُعد</a></strong> واختر "🌐 رمز مجتمعي".',
    'community-how-3': '<strong>الصق الرمز</strong> وشغّل البروتوكول الأعمى الكامل — الأيديوجرام، البيانات الحسية، الأبعاد، المشاعر.',
    'community-how-4': '<strong>قارن</strong> انطباعاتك بالهدف الحقيقي من المصدر، ثم قيّم السشن.',
    'community-how-5': '<strong>تتبع</strong> إصاباتك حسب نوع الهدف في محلل خط الإشارة.',
    'community-resources-title': 'أين تجد الأهداف',
    'community-r-rv-name': 'r/remoteviewing',
    'community-r-rv-desc': 'مجتمع r/remoteviewing الرئيسي — مجتمع وتدريب أسبوعي ومناقشات.',
    'community-r-pythia-name': 'Pythia',
    'community-r-pythia-desc': 'بوت أهداف مجاني من فريق مشرفي r/remoteviewing. تأتي الأهداف مع صورة للتغذية الراجعة.',
    'community-r-rvlink-name': 'مجمعات أهداف RVLink',
    'community-r-rvlink-desc': 'مجمّع لمجمعات أهداف تدريبية كبيرة — Distant Viewing وحدها فيها أكثر من 9,600 هدف.',
    'community-r-wiki-name': 'ويكي r/remoteviewing — تدريب الأهداف',
    'community-r-wiki-desc': 'قائمة منتقاة لأهداف تدريبية وموارد من ويكي المجتمع.',
    'community-r-rvpo-name': 'RemoteViewers.org',
    'community-r-rvpo-desc': 'مورد عام للرؤية عن بُعد — تاريخ وطرق وأدوات تدريب وتقييم سشنات.',
    'community-note-title': 'ملاحظة قبل أن تنطلق',
    'community-note': 'هذه مواقع مستقلة يديرها المجتمع — Psychic101 لا يشغّلها ولا يوصي بها، وموثوقيتها العلمية متفاوتة (انظر <a href="about.html#science">العلم بصراحة</a>). تُفتح الروابط في تبويب جديد؛ والنقر على أحدها لا يشارك أي بيانات معنا. تدرّب بمرح — "الإخفاق" مجرد بيانات، وليس فشلاً.',
    'community-callout-title': 'تدرّب بأهداف المجتمع',
    'community-callout-desc': 'رموز أهداف عمياء من r/remoteviewing وPythia ومجمعات الأهداف — الصقها في مدرب RV.',
    'rv-community-where': 'تحتاج رمز هدف؟ تصفح مصادر المجتمع →',
    'how-it-works': 'كيف يعمل',
    'crv-step1': 'احصل على رمز هدف — رقم عشوائي من 8 أرقام مرتبط بصورة مخفية',
    'crv-step2': 'ارسم الأيديوجرام — اترك يدك تتحرك بحرية لالتقاط الصورة الكلية',
    'crv-step3': 'سجّل الانطباعات — بيانات حسية، أبعاد، ألوان، مشاعر',
    'crv-step4': 'اكشف وقارن — شاهد الهدف وقيّم دقتك',
    'crv-step5': 'راجع وتحسّن — تتبع تقدمك مع مرور الوقت',
    'quick-tips': 'نصائح سريعة',
    'rv-tip1': 'استرخِ قبل البدء — خذ 3 أنفاس عميقة',
    'rv-tip2': 'ردّد رمز الهدف بصمت: "الهدف مفتاح، وليس لغزاً"',
    'rv-tip3': 'سجّل كل شيء — حتى لو بدا سخيفاً',
    'rv-tip4': 'لا تُجهد الأمر أو تخمّن — دع الانطباعات تأتي بشكل طبيعي',
    'rv-tip5': 'انتبه لتراكبات التحليل (AOL) — سمّها وواصل',
    'step1-ideogram': 'الخطوة 1 — الأيديوجرام',
    'ideogram-desc': 'ردّد رمز الهدف بصمت. اترك يدك تتحرك بحرية على اللوحة أدناه. العلامة الناتجة هي <strong>الأيديوجرام</strong> — الصورة الكلية للهدف.',
    'ideogram-category': 'فئة الأيديوجرام',
    'ideogram-notes': 'ملاحظات الأيديوجرام',
    'ideogram-placeholder': 'بماذا يشير الأيديوجرام؟ صف الشكل والإحساس والانطباعات الأولية...',
    'step2-sensory': 'الخطوة 2 — البيانات الحسية (A/B)',
    'sensory-desc': 'سجّل الانطباعات الحسية الخام. ماذا <strong>رأيت أو سمعت أو شعرت أو شممت أو تذوقت</strong>؟ ابق واقعياً — بلا تفسير بعد.',
    'visual': '👁 بصري',
    'auditory': '👂 سمعي',
    'tactile': '✋ لمسي / حسي',
    'olfactory': '👃 شمّي',
    'gustatory': '👅 تذوق',
    'aol': '⚠️ تراكبات التحليل (AOL)',
    'step3-dimensions': 'الخطوة 3 — الأبعاد والألوان',
    'dimensions-desc': 'قدّر الحجم والشكل ودرجات ألوان الهدف. فكّر بمقياس نسبي.',
    'size-scale': 'الحجم / المقياس',
    'shape-form': 'الشكل / الهيئة',
    'colors': 'الألوان',
    'motion-energy': 'الحركة / الطاقة',
    'step4-emotions': 'الخطوة 4 — المشاعر والتصور',
    'emotions-desc': 'أي مشاعر يثير الهدف؟ ما "الأجواء" العامة؟ يمكنك الآن البدء بتكوين فهم مفاهيمي.',
    'emotional-tone': 'النبرة العاطفية',
    'overall-vibe': 'الأجواء العامة / الجو',
    'conceptualization': 'التصوّر',
    'session-duration': 'مدة السشن',
    'compare-impressions': 'قارن انطباعاتك بالهدف الفعلي. كن صادقاً في تقييمك الذاتي.',
    'clair-title': '👁 تحديد حواس Clair',
    'clair-subtitle': '— تقييم',
    'clair-desc': 'اكتشف حاستك Clair المهيمنة عبر تقييم من 16 سؤالاً. تحصل كل حس على سؤالين يُقيّمان على مقياس 1–5.',
    'clair-senses-title': 'حواس Clair الثمانية',
    'clairvoyance': 'التبصر',
    'clairvoyance-desc': 'رؤية واضحة، انطباعات بصرية',
    'clairaudience': 'السمع الخارق',
    'clairaudience-desc': 'سمع واضح، انطباعات سمعية',
    'clairsentience': 'الإحساس الخارق',
    'clairsentience-desc': 'إحساس واضح، إحساسات لمسية/عاطفية',
    'claircognizance': 'المعرفة الخارقة',
    'claircognizance-desc': 'معرفة واضحة، معلومات بلا مصدر',
    'clairalience': 'الشم الخارق',
    'clairalience-desc': 'شم واضح، انطباعات عطرية',
    'clairgustance': 'التذوق الخارق',
    'clairgustance-desc': 'تذوق واضح، انطباعات النكهة',
    'clairempathy': 'التعاطف الخارق',
    'clairempathy-desc': 'تعاطف واضح، امتصاص مشاعر الآخرين',
    'clairambience': 'الإحساس البيئي',
    'clairambience-desc': 'إحساس واضح بأجواء الأماكن وطاقتها',
    'dominant-sense': 'حاستك Clair المهيمنة هي: {icon} {name} ({desc}).<br>هذه هي قناتك الأقوى للإدراك الحدسي. ركّز التدريب هنا أولاً.',
    'focus-dominant': 'ركّز على تقوية حاستك المهيمنة أولاً، ثم درّب الحواس الأخرى.',
    'rating-never': 'أبداً',
    'rating-rarely': 'نادراً',
    'rating-sometimes': 'أحياناً',
    'rating-often': 'غالباً',
    'rating-always': 'دائماً',
    'never': 'أبداً',
    'rarely': 'نادراً',
    'sometimes': 'أحياناً',
    'often': 'غالباً',
    'always': 'دائماً',
    'dominant-desc': 'هذه هي قناتك الأقوى للإدراك الحدسي. ركّز التدريب هنا أولاً.',
    'training-focus': 'ركّز على تقوية حاستك المهيمنة أولاً، ثم درّب الحواس الأخرى.',
    'training-exercises-below': 'إليك تمارينك المخصصة أدناه.',
    'complete-assessment-first': 'أكمل التقييم أولاً لرؤية التمارين المخصصة لك.',
    'no-exercises-logged': 'لم يتم تسجيل أي تمارين بعد.',
    'no-assessment-data': 'لا توجد بيانات تقييم. أكمل التقييم أولاً.',
    'hub-title': '🔮 Psychic101',
    'hub-subtitle': '— المجموعة',
    'hero-title': 'مجموعة تطوير القدرات الخارقة',
    'hero-desc': 'استكشف وطوّر قدراتك الخارقة عبر تدريب منظم وتدوين وتحليل.',
    'section-rv': '🎯 الرؤية عن بُعد',
    'quick-start-title': '🚀 البدء السريع',
    'section-esp': '🃏 تدريب ESP',
    'section-play': '🎮 اللعب والاستكشاف',
    'section-journal': '📖 التدوين والتتبع',
    'section-prep': '🧘 التحضير والتحليل',
    'dice-title': 'نرد الحدس',
    'dice-desc': 'فحص حدسي سريع. ركّز على رقم، ثم أرمِ النرد وانظر ما إذا كان حدسك يستطيع التأثير على النتيجة.',
    'dice-desc-hub': 'ركّز على رقم، أرمِ النرد، وانظر ما إذا كان حدسك أثّر على النتيجة.',
    'dice-how-title': 'كيف يعمل',
    'dice-step1': 'اختر رقماً من 1 إلى 6 في عقلك',
    'dice-step2': 'انقر على النرد للرمي — ركّز على رقمك',
    'dice-step3': 'انظر ما إذا كان حدسك أثّر على النتيجة',
    'dice-step4': 'تتبع سلسلتك ودقتك مع مرور الوقت',
    'dice-tip1': 'استرخِ ودع حدسك يقودك. لا تُجهد الأمر — فقط أشعر.',
    'dice-total-rolls': 'إجمالي الرميات',
    'dice-hits': 'الإصابات',
    'dice-accuracy': 'الدقة',
    'dice-best-streak': 'أفضل سلسلة',
    'dice-roll-btn': '🎲 ارمِ النرد',
    'dice-focus-title': 'ركّز على رقمك',
    'dice-focus-desc': 'فكّر في رقم من 1 إلى 6. ثم انقر على النرد للرمي.',
    'dice-tap-roll': 'انقر على النرد للرمي',
    'dice-hit-title': '🎯 اتصال!',
    'dice-miss-title': '🎲 لا تطابق',
    'dice-your-number': 'رقمك كان:',
    'dice-dice-showed': 'النرد أظهر:',
    'dice-roll-again': '🎲 ارمِ مجدداً',
    'dice-history-title': '📊 سجل الرميات',
    'dice-hit-message': '🎯 إصابة!',
    'dice-miss-message': '🎲 إخفاق',
    'dice-correct-bonus': '+10 نقاط',
    'dice-miss-penalty': '+1 نقطة',
    'color-title': 'حاسة اللون',
    'color-desc': 'يومض لون لحظة — هل ترى "عينك الداخلية"؟',
    'color-desc-hub': 'يومض لون لحظة — هل ترى "عينك الداخلية"؟',
    'color-how-title': 'كيف يعمل',
    'color-step1': 'يومض لون لحظة على الشاشة',
    'color-step2': 'يختفي — أغلق عينيك وأحسّ به',
    'color-step3': 'اختر اللون الذي أحسست به من اللوحة',
    'color-step4': 'تتبع دقة تبصرك',
    'color-tip1': 'لا تحاول التذكر — حاول الإحساس به من الداخل.',
    'color-total-rounds': 'الجولات',
    'color-hits': 'الإصابات',
    'color-accuracy': 'الدقة',
    'color-level': 'المستوى',
    'color-start-btn': '🎨 ابدأ',
    'color-waiting': 'جارٍ التحضير...',
    'color-guess-title': 'أي لون أحسست به؟',
    'color-guess-desc': 'أغلق عينيك، أحسّ به، ثم انقر إجابتك.',
    'color-actual': 'الفعلي',
    'color-sensed': 'ما أحسست به',
    'color-hit-title': '🎯 رؤية مثالية!',
    'color-miss-title': '🎨 قريب، واصل!',
    'color-next-btn': '🎨 الجولة التالية',
    'mind-title': 'قارئ العقل',
    'mind-desc': 'تحدرٍ تخاطر فردي. فكّر في رمز، ثم حاول قراءة عقلك بعد لحظة.',
    'mind-desc-hub': 'فكّر في رمز، ثم حاول قراءة عقلك بعد لحظة.',
    'mind-how-title': 'كيف يعمل',
    'mind-step1': 'اختر رمزاً وركز عليه بشدة',
    'mind-step2': 'تمسح الشاشة — أرسل الصورة إلى عقلك الباطن',
    'mind-step3': 'حاول "قراءة" الرمز الذي اخترته',
    'mind-step4': 'انظر ما إذا كان عقلك يستطيع الإرسال إلى نفسه',
    'mind-tip1': 'ركز على إحساس الرمز، لا اسمه.',
    'mind-total-rounds': 'الجولات',
    'mind-hits': 'الإصابات',
    'mind-accuracy': 'الدقة',
    'mind-best-streak': 'أفضل سلسلة',
    'mind-start-btn': '🧠 ابدأ جولة',
    'mind-pick-title': 'اختر رمزاً',
    'mind-pick-desc': 'انقر على واحد — ثم ركّز عليه بكل عقلك.',
    'mind-focus-text': 'ركز على هذا الرمز...',
    'mind-focus-sub': 'أرسله عميقاً في عقلك',
    'mind-ready-btn': 'مستعد للقراءة',
    'mind-read-title': 'أي رمز تحس؟',
    'mind-read-desc': 'لا تفكر — فقط انقر ما يخطر ببالك.',
    'mind-sent': 'أُرسل',
    'mind-received': 'استُلم',
    'mind-hit-title': '🧠 اتصال عقلي!',
    'mind-miss-title': '🧠 خفت الإشارة',
    'mind-next-btn': '🧠 الجولة التالية',
    'orb-title': 'كرة التركيز',
    'orb-desc': 'تمرين تركيز. أبقِ تركيزك على الكرة — كم مدة قدرتك على الحفاظ عليه؟',
    'orb-desc-hub': 'تمرين تركيز — كم مدة قدرتك على الحفاظ على التركيز؟',
    'orb-how-title': 'كيف يعمل',
    'orb-step1': 'حدّق في الكرة المتوهجة دون رمش',
    'orb-step2': 'ستتحرك الكرة — تابعها بعينيك',
    'orb-step3': 'عندما تفقد التركيز، انقر لإعادة الضبط',
    'orb-step4': 'تفوق على أفضل وقت تركيز لك',
    'orb-tip1': 'التركيز المستمر هو أساس جميع القدرات الخارقة.',
    'orb-sessions': 'الجلسات',
    'orb-best': 'أفضل وقت',
    'orb-avg': 'المتوسط',
    'orb-total': 'إجمالي التركيز',
    'orb-start-btn': '🔮 ابدأ التركيز',
    'orb-focus-label': 'مدة التركيز',
    'orb-tap-lose': 'انقر إذا فقدت التركيز',
    'orb-end-btn': 'إنهاء السشن',
    'orb-focus-duration': 'مدة التركيز',
    'orb-again-btn': '🔮 حاول مجدداً',
    'pulse-title': 'نبضة الطاقة',
    'pulse-desc': 'هل تستطيع الإحساس بالإيقاع؟ تنبض طاقة خفيفة — حاول الشعور بوقت ذروتها.',
    'pulse-desc-hub': 'هل تستطيع الإحساس بالإيقاع؟ أشعر بوقت ذروة الطاقة.',
    'catcher-desc-hub': 'التقط أحلامك بوسوم وإدخال صوتي وتتبع أمزجة.',
    'tele-desc-hub': 'لاعبان، غرفة واحدة. هل تستطيع الإحساس برمز شريكك؟',
    'pulse-how-title': 'كيف يعمل',
    'pulse-step1': 'تبدأ نبضة بصرية — أغلق عينيك وأحسّ بها',
    'pulse-step2': 'عندما تشعر بذروة الطاقة، انقر الشاشة',
    'pulse-step3': 'انظر كم كان إحساسك قريباً من الذروة الفعلية',
    'pulse-step4': 'درّب حساسيتك للتغيرات الطفيفة في الطاقة',
    'pulse-tip1': 'لا تراقب النبضة — أشعر بها في جسدك.',
    'pulse-rounds': 'الجولات',
    'pulse-perfect': 'مثالي',
    'pulse-avg-offset': 'متوسط الانحراف',
    'pulse-level': 'المستوى',
    'pulse-start-btn': '⚡ ابدأ النبضة',
    'pulse-instruction': 'أغلق عينيك. أشعر بالنبضة. انقر عند ذروتها.',
    'pulse-tap-btn': '⚡ أشعر بها!',
    'pulse-offset': 'الانحراف عن الذروة',
    'pulse-next-btn': '⚡ النبضة التالية',
    'hub-activity-title': '📋 النشاط الأخير',
    'hub-entries': 'إدخالات',
    'hub-sessions': 'جلسات',
    'hub-no-activity': 'لا يوجد نشاط بعد. ابدأ سشن!',
    'hub-no-activity-title': 'لا يوجد نشاط بعد',
    'hub-no-activity-desc': 'ابدأ أول سشن لك لترى تقدمك هنا.',
    'hub-no-activity-cta': 'ابدأ نرد الحدس →',
    'launch': 'إطلاق →',
    'rv-trainer-title': 'مدرب الرؤية عن بُعد',
    'rv-trainer-desc': 'بروتوكول CRV الكامل: أيديوجرام → بيانات حسية → أبعاد → مشاعر → كشف.',
    'random-viewer-title': 'عاين الشيء العشوائي',
    'random-viewer-desc': 'أهداف عمياء من ويكيبيديا وصور عشوائية. تدرّب مع موضوعات لا يمكن التنبؤ بها.',
    'partner-title': 'منصة الشريك',
    'partner-desc': 'نسّق السشنات مع شريك. أحدهما يمسك والآخر يرى. قارن النتائج.',
    'card-guess-title': 'مدرب تخمين الأوراق',
    'card-guess-desc': 'خمّن أوراق اللعب من مجموعة مبعثرة. تتبع الدقة حسب الفئة والرتبة.',
    'card-history-title': '📊 سجل السشنات',
    'card-start': '▶ ابدأ السشن',
    'card-step1': 'اختر نوع مجموعتك',
    'card-step2': 'ركز على ظهر الورقة',
    'card-step3': 'سجّل انطباعك',
    'card-step4': 'اكشف الورقة',
    'card-step5': 'أنهِ السشن وراجع نتيجتك',
    'card-session-size': 'التخمينات لكل سشن',
    'card-guess-of': 'تخمين',
    'card-next': '⏭ الورقة التالية',
    'card-session-notes': 'ملاحظات السشن',
    'share-score': '📣 شارك نتيجتك',
    'share-card-text': 'سجلت {score}/{total} في تخمين الأوراق في Psychic101 — هل تستطيع التغلب عليّ؟ 🔮',
    'share-zener-text': 'سجلت {score}/{total} في رموز زينر في Psychic101 — هل تستطيع التغلب عليّ؟ 🔮',
    'share-profile-text': 'وصلت إلى المستوى {level} ({rank}) في Psychic101 — هل تستطيع مواكبتي؟ 🔮',
    'challenge-beat': '🔥 تفوق عليه!',
    'catcher-voice-note': '🎤 تُعالج الإدخال الصوتي عبر خدمة تعرف على الكلام في متصفحك (مثل Google) ولا يُخزَّن على هذا الموقع.',
    'catcher-empty': 'لم يتم تسجيل أحلام بعد. أحلاماً سعيدة! 🌙',
    'profile-week-xp': 'نقاط الخبرة هذا الأسبوع',
    'profile-week-sessions-lbl': 'جلسات هذا الأسبوع',
    'profile-best-streak': 'أفضل سلسلة',
    'backup-title': '💾 بياناتك والنسخ الاحتياطي',
    'backup-desc': 'كل شيء محفوظ في هذا المتصفح فقط. إذا مسحت بيانات الموقع ستضيع نهائياً — نزّل ملف نسخة احتياطية من حين لآخر للحفاظ على مذكرتك وتقدمك آمنين.',
    'backup-export': '⬇️ تصدير نسخة احتياطية',
    'backup-import': '⬆️ استيراد نسخة احتياطية',
    'backup-exported': '✅ تم تنزيل ملف النسخة الاحتياطية. احفظه في مكان آمن!',
    'backup-imported': '✅ تم استيراد النسخة الاحتياطية ({n} عنصراً). جارٍ إعادة التحميل…',
    'backup-invalid': '❌ هذا الملف ليس نسخة احتياطية صالحة لـ Psychic101.',
    'backup-confirm': 'سيؤدي الاستيراد إلى استبدال بيانات Psychic101 الحالية بنسخة الاحتياطية. هل تريد المتابعة؟',
    'recap-title': '🌟 أسبوعك في Psychic101',
    'recap-days': 'أيام تدريب',
    'recap-xp': 'نقاط خبرة مكتسبة',
    'recap-sessions': 'جلسات',
    'recap-top': 'أعلى تركيز',
    'recap-streak-alive': '🔥 سلسلة {n} يوم — واصل!',
    'recap-streak-broken': 'السلسلة متوقفة — كل يوم جديد بداية جديدة 🌱',
    'recap-freezes': '🛡️ {n}/2 تجميد سلسلة',
    'recap-share': '📣 شارك أسبوعي',
    'recap-share-text': 'أسبوعي في Psychic101: {days} أيام تدريب، {xp} نقاط خبرة، {sessions} جلسات. أعلى تركيز: {top} 🔮',
    'freezes-title': '🛡️ تجميد السلسلة',
    'freezes-desc': 'اكسب تجميداً واحداً لكل سلسلة من 7 أيام (حتى 2). يغطي التجميد تلقائياً يوماً فائتاً، فتبقى سلسلتك.',
    'comeback-title': '💪 تحدي العودة',
    'comeback-active': 'انتهت سلسلتك من {n} يوم. تحتاج {remaining} يوم تدريب إضافي للحصول على تجميد سلسلة إضافي + 30 نقطة خبرة!',
    'comeback-done': '🎉 اكتملت العودة! كسبت تجميد سلسلة إضافياً.',
    'reveal-card': '🔍 اكشف الورقة',
    'simplified-deck': 'المجموعة المبسطة',
    'zener-title-hub': 'مدرب رموز زينر',
    'zener-desc-hub': 'بحث ESP كلاسيكي مع 5 رموز زينر. سشنات من 25 محاولة مع تحليل مربع كاي.',
    'chi-analysis': 'تحليل مربع كاي',
    'submit-guess': 'إرسال التخمين',
    'sym-circle': '○ دائرة',
    'sym-cross': '✚ صليب',
    'sym-square': '□ مربع',
    'sym-star': '★ نجمة',
    'sym-waves': '≋ موجات',
    'zener-guess-desc': 'ركز على الرمز المخفي. ماذا تدرك؟',
    'zener-guess-title': 'خمّن الرمز',
    'zener-history-title': '📊 سجل السشنات',
    'zener-start': '▶ ابدأ السشن',
    'clair-id-title': 'محدد حواس Clair',
    'clair-id-desc': 'اكتشف حاستك Clair المهيمنة عبر تمارين موجهة.',
    'journal-title': 'المذكرة الحدسية',
    'journal-desc': 'سجّل الانطباعات والتجارب والتزامنات. وسّم الإدخالات وابحث فيها.',
    'dream-title': 'متتبع الأحلام',
    'dream-desc': 'سجّل الأحلام، وسّم الرموز، وحدد الإصابات التنبؤية. راجع الأنماط مع مرور الوقت.',
    'dream-log-btn': '📋 سجل الأحلام',
    'grounding-title': 'مدرب التأريض',
    'grounding-desc': 'تأريض موجّه: تقنية 5-4-3-2-1، تصور التجذير، تمارين التنفس.',
    'analyzer-title': 'محلل خط الإشارة',
    'analyzer-desc': 'حلل البيانات عبر جميع التطبيقات. تتبع اتجاهات الدقة، وتكرار AOL، وأوقات الذروة.',
    'analyzer-overview': 'نظرة عامة',
    'analyzer-overview-desc': 'تجمع هذه اللوحة البيانات من جميع تطبيقات تدريبك الحدسي لكشف الأنماط والاتجاهات.',
    'analyzer-data-sources': 'مصادر البيانات',
    'analyzer-accuracy': 'الدقة حسب التطبيق',
    'analyzer-peak-times': 'أوقات الذروة للنشاط',
    'analyzer-aol': 'تكرار AOL',
    'analyzer-refresh': '🔄 تحديث',
    'analyzer-refresh-btn': '🔄 تحديث التحليل',
    'analyzer-loading': 'جارٍ تحميل البيانات...',
    'analyzer-aol-high': 'إشارة قوية — واصل!',
    'analyzer-aol-med': 'إشارة معتدلة — واصل التدريب',
    'analyzer-aol-low': 'إشارة ضعيفة — جرب التأريض قبل السشنات',
    'analyzer-no-data': 'لا توجد بيانات بعد. ابدأ بعض السشنات أولاً!',
    'analyzer-no-journal-data': 'لا توجد إدخالات في المذكرة بعد. سجل بعض التجارب أولاً.',
    'analyzer-records': 'سجلات',
    'analyzer-rv': 'مدرب RV',
    'analyzer-card': 'تخمين الأوراق',
    'analyzer-zener': 'رموز زينر',
    'analyzer-random': 'العاين العشوائي',
    'analyzer-partner': 'منصة الشريك',
    'analyzer-dial': 'مدرب المؤشر',
    'os-total-sessions': 'إجمالي السشنات',
    'os-avg-rating': 'متوسط التقييم',
    'os-journal-entries': 'إدخالات المذكرة',
    'os-dream-entries': 'إدخالات الأحلام',
    'journal-title': 'المذكرة الحدسية',
    'journal-desc': 'سجّل الانطباعات والتجارب والتزامنات. تتبع التحقق مع مرور الوقت.',
    'journal-new': 'إدخال جديد',
    'journal-new-btn': '✨ إدخال جديد',
    'journal-new-desc': 'سجّل انطباعاً حدسياً أو تجربة أو تزامن.',
    'journal-new-entry': 'إدخال جديد',
    'journal-entries': '📋 الإدخالات',
    'journal-view-entries': '📋 عرض الإدخالات',
    'journal-confirmed': 'مؤكد',
    'journal-partial': 'جزئي',
    'journal-unverified': 'غير موثق',
    'entry-title': 'العنوان',
    'entry-date': 'التاريخ',
    'entry-category': 'الفئة',
    'entry-impression': 'الانطباع / التجربة',
    'entry-context': 'السياق',
    'entry-outcome': 'الحاصل / النتيجة',
    'entry-verification': 'التحقق',
    'save-entry': '💾 حفظ الإدخال',
    'cat-premonition': 'حدس مسبق',
    'cat-clairvoyance': 'التبصر',
    'cat-clairsentience': 'الإحساس الخارق',
    'cat-clairaudience': 'السمع الخارق',
    'cat-synchronicity': 'تزامن',
    'cat-remote-viewing': 'الرؤية عن بُعد',
    'cat-dream': 'حلم',
    'cat-other': 'أخرى',
    'ver-confirmed': 'مؤكد',
    'ver-partial': 'جزئي',
    'ver-incorrect': 'غير صحيح',
    'ver-unverified': 'غير موثق',
    'filter-all': 'الكل',
    'grounding-title': 'مدرب التأريض',
    'grounding-desc': 'تقنيات تأريض لتثبيت طاقتك قبل العمل الحدسي وبعده.',
    'grounding-why': 'لماذا التأريض؟',
    'grounding-why-desc': 'يساعدك التأريض على البقاء متمركزاً، ويمنع استنزاف الطاقة، ويحسن وضوح الإشارة.',
    'grounding-techniques': 'التقنيات',
    'grounding-history': '📊 سجل السشنات',
    'gh-sessions': 'الجلسات',
    'tech-54321': 'الحسية 5-4-3-2-1',
    'tech-54321-desc': 'اذكر 5 أشياء تراها، 4 تشعر بها، 3 تسمعها، 2 تشمها، 1 تتذوقها.',
    'tech-rooting': 'تصور التجذير',
    'tech-rooting-desc': 'تخيل جذوراً تنمو من قدميك إلى الأرض.',
    'tech-breath': 'تمارين تنفس 4-7-8',
    'tech-breath-desc': 'تنفس 4 ثوانٍ، احبس 7 ثوانٍ، زفر 8 ثوانٍ. كرر 4 دورات.',
    'tech-body-scan': 'مسح الجسد',
    'tech-body-scan-desc': 'استرخِ تدريجياً لكل جزء من الجسد من الرأس إلى القدمين.',
    'senses-label': 'اذكر 5 أشياء تراها:',
    'senses-label-see': 'اذكر 5 أشياء تراها:',
    'senses-label-feel': 'اذكر 4 أشياء تشعر بها:',
    'senses-label-hear': 'اذكر 3 أشياء تسمعها:',
    'senses-label-smell': 'اذكر 2 أشياء تشمها:',
    'senses-label-taste': 'اذكر 1 شيء تتذوقه:',
    'senses-step-see': 'لاحظ 5 أشياء تستطيع رؤيتها حولك',
    'senses-step-see-desc': 'انظر حولك وحدد 5 تفاصيل بصرية مميزة — ألوان، أشكال، أشياء، أو أنماط.',
    'senses-step-feel': 'لاحظ 4 أشياء تستطيع الشعور بها',
    'senses-step-feel-desc': 'انتبه للإحساسات الجسدية — الكرسي على ظهرك، الهواء على جلدك، قدميك على الأرض.',
    'senses-step-hear': 'لاحظ 3 أشياء تستطيع سماعها',
    'senses-step-hear-desc': 'أنصت إلى الأصوات القريبة والبعيدة — حركة المرور، الطيور، طنين الإلكترونيات، تنفسك.',
    'senses-step-smell': 'لاحظ 2 أشياء تستطيع شمها',
    'senses-step-smell-desc': 'حدد الروائح في محيطك. إن لم توجد، تذكر رائحتين مفضلتين.',
    'senses-step-taste': 'لاحظ 1 شيء تستطيع تذوقه',
    'senses-step-taste-desc': 'لاحظ الطعم في فمك. إن لم يوجد، خذ رشفة ماء وركز على نكهتها.',
    'senses-next': 'التالي →',
    'rooting-step1': 'أغلق عينيك. أشعر قدميك على الأرض.',
    'rooting-step1-desc': 'قف أو اجلس براحة. اضغط قدميك بقوة على الأرض ولاحظ التلامس.',
    'rooting-step2': 'تخيل جذوراً تنمو من قدميك عميقاً في الأرض.',
    'rooting-step2-desc': 'تخيل جذوراً سميكة تمتد للأسفل، تثبّتك على الأرض الصلبة تحتك.',
    'rooting-step3': 'أشعر باستقرار الأرض الذي يدعمك.',
    'rooting-step3-desc': 'أحسّ بوزن الكوكب وثباته وهو يحمل. أنت متأرض وآمن.',
    'rooting-step4': 'تنفس بعمق. مع كل شهيق، اسحب الاستقرار صعوداً عبر الجذور.',
    'rooting-step4-desc': 'تخيل طاقة هادئة ومستقرة ترتفع من الأرض عبر جذورك إلى جسدك.',
    'rooting-step5': 'أنت متأرض، متمركز، ومستعد.',
    'rooting-step5-desc': 'خذ نفَساً عميقاً أخيراً. عندما تكون مستعداً، افتح عينيك ببطء، حاملاً معك هذا الإحساس المتأرض.',
    'rooting-next': 'التالي →',
    'rooting-notes-label': 'كيف تشعر بعد التأريض؟',
    'breath-desc': 'تنفس 4 ثوانٍ، احبس 7، زفر 8.',
    'breath-ready': 'مستعد؟ اضغط ابدأ للبدء.',
    'breath-inhale': 'شهيق...',
    'breath-hold': 'احبس...',
    'breath-exhale': 'زفير...',
    'breath-start': '▶ ابدأ',
    'scan-step-head': 'ركز على رأسك. حرر التوتر.',
    'scan-step-head-desc': 'لاحظ أي شد في فروة رأسك أو جبهتك أو فكك. تنفس في هذه المناطق ودعه يذهب.',
    'scan-step-face': 'انتقل إلى وجهك. ليّن ملامحك.',
    'scan-step-face-desc': 'استرخِ عينيك وخدودك وأنفك وشفتيك. دع وجهك يصبح ناعماً وهادئاً.',
    'scan-step-neck': 'استرخِ رقبتك وحلقك.',
    'scan-step-neck-desc': 'حرر أي توتر في عضلات رقبتك. دع رأسك يستريح برفق.',
    'scan-step-shoulders': 'أنزل كتفيك. تخلّص من أي ثقل.',
    'scan-step-shoulders-desc': 'غالباً ما نحمل التوتر في كتفينا. أنزلهما بوعي وتنفّس في المنطقة.',
    'scan-step-arms': 'استرخِ ذراعيك ومعصميك ويديك.',
    'scan-step-arms-desc': 'أشعر أن ذراعيك تصبح ثقيلة ومرتخية. فك قبضة أصابعك.',
    'scan-step-chest': 'تنفس في صدرك. أشعر باتساعه.',
    'scan-step-chest-desc': 'لاحظ تنفسك يملأ صدرك. دع كل زفير يطلق أي عاطفة محتجزة.',
    'scan-step-stomach': 'تليين معدتك وبطنك.',
    'scan-step-stomach-desc': 'دع بطنك ناعماً ومرخياً. تنفس بعمق في مركزك.',
    'scan-step-legs': 'استرخِ ساقيك وركبتيك وسمقتيك.',
    'scan-step-legs-desc': 'أشعر أن ساقيك تصبح ثقيلة وساكنة. حرر أي توتر في فخذيك وركبتيك.',
    'scan-step-feet': 'أخيراً، استرخِ قدميك وأصابعك.',
    'scan-step-feet-desc': 'لاحظ الدفء في قدميك. فك قبضة أصابعك. أنت مسترخٍ تماماً.',
    'scan-next': 'التالي →',
    'dream-title': 'متتبع الأحلام',
    'dream-desc': 'سجّل الأحلام، وسّم الرموز، وحدد الإصابات التنبؤية.',
    'dream-new': 'حلم جديد',
    'dream-new-btn': '✨ سجل حلماً',
    'dream-new-desc': 'سجّل حلماً تتذكره. ضمّن الرموز والمشاعر وأي عناصر تنبؤية.',
    'dream-new-entry': 'إدخال حلم جديد',
    'dream-entries': '📋 سجل الأحلام',
    'dream-view-btn': '📋 عرض الأحلام',
    'dream-entry-title': 'إدخال حلم',
    'dream-date': 'التاريخ',
    'dream-description': 'الوصف',
    'dream-mood': 'المزاج',
    'dream-symbols': 'الرموز',
    'dream-type': 'نوع الحلم',
    'dream-precog': 'تنبؤي',
    'dream-precog-status': 'حالة التنبؤ',
    'dream-precog-event': 'الحدث الذي أكد/نفى',
    'save-dream': '💾 حفظ الحلم',
    'dream-total': 'المجموع',
    'dream-precog': 'تنبؤي',
    'dream-hits': 'الإصابات',
    'dream-lucid': 'واعٍ',
    'mood-happy': '😊 سعيد',
    'mood-fear': '😨 خوف',
    'mood-neutral': '😐 محايد',
    'mood-sad': '😢 حزين',
    'mood-amazed': '😲 مندهش',
    'mood-peaceful': '😌 هادئ',
    'sym-water': '💧 ماء',
    'sym-flying': '🕊 الطيران',
    'sym-falling': '📉 السقوط',
    'sym-teeth': '🦷 الأسنان',
    'sym-naked': '👤 عاري',
    'sym-chase': '🏃 مطاردة',
    'sym-house': '🏠 بيت',
    'sym-animals': '🐾 حيوانات',
    'sym-death': '💀 الموت',
    'sym-birth': '👶 الميلاد',
    'sym-deceased': '👻 شخص متوفى',
    'sym-journey': '🗺 رحلة',
    'type-normal': 'عادي',
    'type-lucid': 'واعٍ',
    'type-precog': 'تنبؤي',
    'type-prophetic': 'نبؤي',
    'type-nightmare': 'كوابيس',
    'type-recurring': 'متكرر',
    'precog-pending': 'قيد الانتظار',
    'precog-hit': 'إصابة',
    'precog-miss': 'إخفاق',
    'random-viewer-title': 'عاين الشيء العشوائي',
    'random-viewer-desc': 'أهداف عمياء من ويكيبيديا وصور عشوائية. تدرّب مع موضوعات لا يمكن التنبؤ بها.',
    'rv-how-to': 'كيف يعمل',
    'rv-step1': 'أنشئ رمز هدف',
    'rv-step2': 'اختر نوع الهدف (صورة أو مقال)',
    'rv-step3': 'ركز وسجّل الانطباعات',
    'rv-step4': 'اكشف الهدف',
    'rv-step5': 'قيّم دقتك',
    'rv-target-code': 'رمز الهدف',
    'rv-target-type': 'نوع الهدف',
    'tt-image': '🖼 صورة عشوائية',
    'tt-wikipedia': '📖 مقال ويكيبيديا',
    'rv-generate': '🎲 أنشئ هدفاً',
    'rv-focus-instruction': 'ركز على رمز الهدف. سجل انطباعاتك أدناه.',
    'rv-impressions': 'الانطباعات',
    'rv-reflection': 'تأمل',
    'rv-reveal': '🔍 اكشف الهدف',
    'rv-click-reveal': 'انقر لكشف الهدف',
    'rv-rate': 'قيّم الدقة',
    'rv-no-rating': 'لم يتم تقييم',
    'rv-save-next': '💾 حفظ والتالي',
    'rv-sessions': 'الجلسات',
    'rv-avg-rating': 'متوسط التقييم',
    'rv-best-rating': 'أفضل تقييم',
    'rv-history-title': '📊 سجل السشنات',
    'partner-title': 'منصة الشريك',
    'partner-desc': 'نسّق السشنات مع شريك. أحدهما يمسك والآخر يرى. قارن النتائج.',
    'partner-how': 'كيف يعمل',
    'partner-step1': 'اختر دورك (حامل أو مشاهد)',
    'partner-step2': 'يحدد الحامل هدفاً وينشئ رمزاً',
    'partner-step3': 'يدخل المشاهد الرمز ويسجل الانطباعات',
    'partner-step4': 'قارن النتائج وقيّم الدقة',
    'partner-choose-role': 'اختر دورك',
    'partner-emoji-mode': '🎭 وضع الرموز التعبيرية (اختر من 8 رموز)',
    'partner-select-emoji': 'الرجاء اختيار رمز هدف',
    'role-holder': '🎯 الحامل',
    'role-holder-desc': 'أنت تحدد الهدف وتقارن النتائج',
    'role-viewer': '👁 المشاهد',
    'role-viewer-desc': 'تستلم الرمز وتسجل الانطباعات',
    'holder-set-target': 'حدد هدفك',
    'holder-set-desc': 'فكر في شيء محدد: جسم أو مكان أو شخص. كن محدداً.',
    'holder-target-name': 'وصف الهدف',
    'holder-target-details': 'التفاصيل (اختياري)',
    'holder-generate': '🎲 إنشاء رمز',
    'holder-share-code': 'شارك هذا الرمز',
    'holder-share-desc': 'شارك هذا الرمز مع مشاهدك. انتظر إرساله انطباعاته.',
    'holder-viewer-notes': 'انطباعات المشاهد',
    'holder-wait': 'في انتظار المشاهد لإرسال الانطباعات...',
    'holder-compare': '🔍 مقارنة النتائج',
    'viewer-enter-code': 'أدخل رمز السشن',
    'viewer-enter-desc': 'أدخل الرمز الذي أعطاك إياه حامل الهدف.',
    'viewer-code-label': 'رمز السشن',
    'viewer-start': '▶ ابدأ المشاهدة',
    'viewer-target-code': 'رمز الهدف',
    'viewer-focus': 'ركز على رمز الهدف. سجل انطباعاتك.',
    'viewer-impressions': 'الانطباعات',
    'viewer-sensory': 'البيانات الحسية',
    'viewer-emotions': 'المشاعر / الأحاسيس',
    'viewer-your-impressions': 'انطباعاتك',
    'viewer-share-impressions': 'شارك انطباعاتك',
    'viewer-share-desc': 'انسخ هذه الانطباعات وأرسلها إلى حاملك.',
    'viewer-done': '✅ تم — أرسل إلى الحامل',
    'viewer-finish': '🔍 إنهاء',
    'comparison-title': '🔍 نتائج المقارنة',
    'comparison-holder': 'هدف الحامل',
    'comparison-viewer': 'انطباعات المشاهد',
    'comp-rating': 'تقييم الدقة',
    'comp-rate-1': 'لا تطابق',
    'comp-rate-2': 'اتصال طفيف',
    'comp-rate-3': 'تطابق جزئي',
    'comp-rate-4': 'تطابق جيد',
    'comp-rate-5': 'تطابق ممتاز!',
    'comp-notes': 'ملاحظات على التطابق',
    'comp-save': '💾 حفظ السشن',
    'partner-history': '📊 سجل السشنات',
    'partner-sessions': 'الجلسات',
    'partner-avg-rating': 'متوسط التقييم',
    'partner-best': 'أفضل تقييم',
    'dial-title': 'مدرب المؤشر',
    'dial-desc': 'أثرِ بعقلك على مؤشر عشوائي على مقياس من -10 إلى +10.',
    'dial-welcome': 'مرحباً بك في مدرب المؤشر',
    'dial-instruction': 'يبدأ المؤشر من 0 ويتحرك عشوائياً كل نصف ثانية. اختر هدفاً (+10 أو -10)، ثم ركّز عقلك للتأثير على المؤشر نحوه.',
    'dial-choose-target': 'اختر هدفك',
    'dial-duration-label': 'المدة (ثوانٍ)',
    'dial-focus-title': 'ركز على المؤشر',
    'dial-focus-desc': 'حاول التأثير على المؤشر نحو',
    'dial-current': 'الحالي',
    'dial-elapsed': 'المنقضي',
    'dial-moves': 'الحركات',
    'dial-toward': 'نحو',
    'dial-away': 'بعيداً',
    'dial-neutral': 'محايد',
    'dial-stop': '⏹ إيقاف السشن',
    'dial-result': 'نتائج السشن',
    'dial-target': 'الهدف',
    'dial-final': 'الموقع النهائي',
    'dial-difference': 'الفرق',
    'dial-ratio': 'نسبة الاتجاه',
    'dial-peak': 'موقع الذروة',
    'dial-strong': '🔥 تأثير قوي!',
    'dial-promising': '✨ إشارة واعدة',
    'dial-slight': '👀 تأثير طفيف',
    'dial-weak': '😐 لا إشارة واضحة',
    'dial-history': '📊 السجل',
    'dial-sessions': 'الجلسات',
    'dial-avg-ratio': 'متوسط نسبة الاتجاه',
    'dial-best': 'أفضل فرق',
    'dial-start': '▶ ابدأ السشن',
    'dial-save': '💾 حفظ السشن',
    'about-page': 'ℹ️ حول',
    'about-hero-title': 'مجموعة أدواتك لتطوير القدرات الخارقة',
    'about-hero-desc': 'مجموعة مجانية ومفتوحة المصدر من 18 تطبيقاً مصممة لمساعدتك على استكشاف القدرات الخارقة وتطويرها عبر تدريب منظم وتدوين وتحليل.',
    'about-what-title': 'ما هو Psychic101؟',
    'about-what-desc': 'Psychic101 هي مجموعة أدوات تدريب قائمة على المتصفح لاستكشاف الإدراك خارج الحواس (ESP) والرؤية عن بُعد والظواهر الحدسية ذات الصلة. يستهدف كل تطبيق مهارة أو مجال تدريب محدداً، من تمارين أوراق زينر الكلاسيكية إلى سشنات بروتوكول الرؤية عن بُعد المنضبطة (CRV) الكامل.',
    'about-what-philosophy': 'يقوم المشروع على فكرة بسيطة: الانتباه والحدس مهارتان تنموان مع التدريب المنظم المستمر — تماماً كأي مهارة أخرى. هل ظواهر Psi حقيقية؟ سؤال علمي مفتوح؛ والممارسة ذاتها تشحّذ الوعي وتظل ممتعة في كل الأحوال. التطبيقات توفر الإطار؛ وأنت توفر التركيز.',
    'about-privacy': 'لا يتتبع هذا الموقع بياناتك. كل ما تراه مخزَّن محلياً في متصفحك. صدر كمفتوح المصدر لأغراض الاختبار والتعليم.',
    'about-apps-title': 'التطبيقات',
    'about-research-title': 'الأساس البحثي',
    'about-research-desc': 'طرق التدريب في Psychic101 مبنية على عقود من البحث، بما في ذلك:',
    'about-research-note': 'للبحث المفصل، انظر <a href="https://github.com/ErezIsrael/psychic101/blob/main/research.md" target="_blank" rel="noopener">research.md</a> و<a href="https://github.com/ErezIsrael/psychic101/blob/main/TRAINING_TECHNIQUES.md" target="_blank" rel="noopener">TRAINING_TECHNIQUES.md</a> في مستودع المشروع.',
    'science-title': '🔬 العلم بصراحة',
    'science-intro': 'تستحق الصورة الحقيقية — الأجزاء المثيرة والتحفظات كلاهما.',
    'science-solid-title': 'ما له أدلة صلبة',
    'science-solid-1': '<strong>الانتباه والوعي بالجسد:</strong> تحليل تلوي مسجَّل مسبقاً لعام 2025 (29 تجربة عشوائية منضبطة، نحو 2,200 مشاركاً) وجد أن ممارسة اليقظة الذهنية تحقق مكاسب صغيرة إلى متوسطة في الإحساس الداخلي والانتباه. <a href="https://www.nature.com/articles/s41598-025-22661-4" target="_blank" rel="noopener">Treves وزملاؤه، Scientific Reports</a>',
    'science-solid-2': '<strong>تذكر الأحلام:</strong> الاحتفاظ بمذكرة أحلام يحسن تذكر الأحلام بشكل موثوق — أحد أكثر النتائج تكراراً في بحث النوم. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6378621/" target="_blank" rel="noopener">الدراسة</a>',
    'science-contested-title': 'ما هو مثير للجدل',
    'science-contested-1': '<strong>Psi والرؤية عن بُعد:</strong> تحليل تلوي لتقارير مسجلة لعام 2024 لدراسات غانزفيلد أبلغ عن آثار صمدت أمام فحوصات تحيز النشر <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11134153/" target="_blank" rel="noopener">(Tressoldi وStorm)</a>، لكن نقوداً منشورة تجادل بأن أخطاء إحصائية ضخّمت تلك الآثار <a href="https://doi.org/10.31156/jaex.26222" target="_blank" rel="noopener">(JAEX)</a>، ومراجعة لعام 2025 تسأل عما تستطيع أبحاث Psi ادعاؤه وما لا تستطيع <a href="https://doi.org/10.1080/09540261.2025.2466485" target="_blank" rel="noopener">(مراجعة 2025)</a>. ملخص صادق: آثار صغيرة ومثيرة للجدل —عاملها كمساحة استكشاف، لا كأدلة.',
    'science-scores-title': 'ماذا تعني نتائجنا',
    'science-scores': 'الدقة والسلاسل والمستويات هي تغذية راجعة للتدريب — تساعدك على ملاحظة الأنماط والحفاظ على الفضول. ليست إثباتاً بأن لدى أحد قوى خارقة، ولا نقدمها أبداً على هذا النحو.',
    'science-care': 'هذا لعب، وليس علاجاً: لا يقدم Psychic101 أي ادعاءات طبية أو نفسية. إذا تركك أي تدريب قلقاً أو مرتبكاً، خذ استراحة — تمرين تأريض، أو هواء نقي، أو محادثة مع شخص تثق به قد يساعد.',
    'science-hub-summary': '🔬 حول العلم — ما هو مثبت، وما هو لعب',
    'science-hub-1': 'Psychic101 هي ملعب تدريب. بعض ما ندربه يدعمه علم صلب — الانتباه، الوعي بالجسد، تذكر الأحلام. ظواهر Psi (ESP) وآثار الرؤية عن بُعد مواضيع بحثية حقيقية، لكن النتائج صغيرة ومثيرة للجدل.',
    'science-hub-2': 'النتائج والإحصاءات هنا تغذية راجعة للتدريب، ليست إثباتاً لقوى. استكشف، تعلم، استمتع — وصدّق ما تشاء.',
    'science-hub-more': 'اقرأ الصورة الكاملة في صفحة حول →',
    'about-how-title': 'كيفية الاستخدام',
    'about-how-1': '<strong>ابدأ بالتأريض</strong> — استخدم مدرب التأريض قبل كل سشن لتهدئة نفسك وتقليل التراكبات التحليلية (AOL).',
    'about-how-2': '<strong>تدرّب يومياً</strong> — الانتظام أهم من المدة. حتى 10 دقائق يومياً تبني المهارة مع مرور الوقت.',
    'about-how-3': '<strong>دوّن كل شيء</strong> — سجل الانطباعات في المذكرة الحدسية، حتى لو بدت سخيفة. الأنماط تظهر مع مرور الوقت.',
    'about-how-4': '<strong>تتبع تقدمك</strong> — استخدم محلل خط الإشارة لرؤية اتجاهات الدقة، وتحديد أوقات الذروة، وإدارة AOL.',
    'about-how-5': '<strong>تدرّب مع شركاء</strong> — تتيح لك منصة الشريك تنسيق السشنات مع صديق لتغذية راجعة منظمة.',
    'about-roadmap-title': 'خارطة طريق التدريب',
    'about-tech-title': 'تفاصيل تقنية',
    'about-tech-1': '100% من جانب العميل — لا خادم، لا قاعدة بيانات، لا تتبع. تبقى بياناتك في متصفحك.',
    'about-tech-2': 'مبني بـ HTML وCSS وJavaScript الأصلية — بلا أطر عمل، بلا تبعيات.',
    'about-tech-3': 'تصميم متجاوب يبدأ من الجوال — يعمل على الهواتف والأجهزة اللوحية وأجهزة سطح المكتب.',
    'about-tech-4': 'دعم متعدد اللغات — الإنجليزية والعبرية والعربية (RTL).',
    'about-tech-5': 'مفتوح المصدر — متاح على <a href="https://github.com/ErezIsrael/psychic101" target="_blank">GitHub</a>.',
    'legal-privacy-title': 'سياسة الخصوصية',
    'legal-terms-title': 'شروط الخدمة',
    'legal-accessibility-title': 'بيان إمكانية الوصول',
    'legal-last-updated': 'آخر تحديث',
    'legal-privacy-heading': 'سياسة الخصوصية',
    'legal-terms-heading': 'شروط الخدمة',
    'legal-accessibility-heading': 'بيان إمكانية الوصول',
    'legal-privacy-h1': '1. البيانات التي نخزّنها',
    'legal-privacy-p1': 'يخزّن Psychic101 البيانات <strong>حصرياً في متصفحك</strong> باستخدام <code>localStorage</code> أو <code>sessionStorage</code>. لا تُنقل البيانات أبداً إلى خادم، ولا تُرسل إلى أي طرف ثالث، ولا تُخزَّن في قاعدة بيانات.',
    'legal-privacy-p2': 'تشمل أنواع البيانات المخزّنة:',
    'legal-privacy-li1': '<strong>بيانات التدريب:</strong> نتائج السشنات ودرجات الدقة والتقييمات من مدرب الرؤية عن بُعد ومدرب رموز زينر ومدرب تخمين الأوراق ومدرب المؤشر ومنصة الشريك.',
    'legal-privacy-li2': '<strong>إدخالات المذكرة:</strong> النص الذي تكتبه في المذكرة الحدسية ومتتبع الأحلام.',
    'legal-privacy-li3': '<strong>نتائج التقييم:</strong> ملف حواس Clair الخاص بك من محدد حواس Clair.',
    'legal-privacy-li4': '<strong>سجلات سشنات التأريض:</strong> سجلات تمارين التأريض المكتملة.',
    'legal-privacy-li5': '<strong>تفضيل اللغة:</strong> اللغة التي اخترتها (الإنجليزية أو العبرية).',
    'legal-privacy-h2': '2. لا ملفات تعريف ارتباط',
    'legal-privacy-p3': 'لا يستخدم Psychic101 <strong>أي</strong> ملفات تعريف ارتباط (الكوكيز). تُخزَّن جميع البيانات الدائمة عبر <code>localStorage</code> أو <code>sessionStorage</code>، وهي آليات تخزين قائمة على المتصفح تحافظ على البيانات في جهازك فقط.',
    'legal-privacy-h3': '3. لا خدمات خارجية',
    'legal-privacy-p4': 'لا يحمّل Psychic101 أي نصوص برمجية خارجية أو خدمات تحليلات أو إعلانات أو تتبع. ميزتان فقط تجلبان أهداف تدريب عشوائية عبر الشبكة عند استخدامهما: <strong>عاين الشيء العشوائي</strong> يطلب ملخصات مقالات عشوائية من واجهة ويكيبيديا البرمجية وصوراً عشوائية من picsum.photos، و<strong>مدرب الرؤية عن بُعد</strong> يعرض صوراً عشوائية من picsum.photos. هذه الطلبات لا تحمل أي بيانات شخصية — بيانات تدريبك لا تغادر جهازك أبداً.',
    'legal-privacy-p4b': 'ملاحظة حول الإدخال الصوتي: زر الصوت في صائد الأحلام يستخدم خدمة تعرف على الكلام المدمجة في متصفحك (مثل Google في Chrome). تُعالج الصوت بواسطة تلك الخدمة ولا يُنقل إلى Psychic101 ولا يخزّنه.',
    'legal-privacy-h4': '4. حذف البيانات',
    'legal-privacy-p5': 'يمكنك حذف جميع البيانات المخزّنة في أي وقت عبر:',
    'legal-privacy-li6': 'مسح بيانات الموقع لهذا النطاق من متصفحك',
    'legal-privacy-li7': 'استخدام ميزة "مسح بيانات التصفح" في متصفحك',
    'legal-privacy-li8': 'حذف إدخالات فردية داخل التطبيق',
    'legal-privacy-p6': 'تختلف التعليمات حسب المتصفح. في معظم المتصفحات، انتقل إلى الإعدادات → الخصوصية → مسح بيانات التصفح، وحدد "ملفات تعريف الارتباط وبيانات المواقع الأخرى" أو "بيانات التخزين المحلي".',
    'legal-privacy-h5': '5. الأساس القانوني',
    'legal-privacy-p7': 'تلتزم هذه السياسة <strong>بقانون حماية الخصوصية الإسرائيلي (PPL)، التعديل 13</strong>. بما أن البيانات تُخزَّن في جهازك فقط ولا تُنقل أبداً، فإن الخطر على خصوصيتك ضئيل. ومع ذلك، نؤمن بالشفافية الكاملة حول البيانات المخزّنة وسبب تخزينها.',
    'legal-privacy-h6': '6. التواصل',
    'legal-privacy-p8': 'للأسئلة حول سياسة الخصوصية هذه أو طلبات البيانات، يرجى التواصل معنا عبر مستودع المشروع على <a href="https://github.com/ErezIsrael/psychic101" target="_blank">GitHub</a>.',
    'legal-terms-h1': '1. طبيعة الخدمة',
    'legal-terms-p1': 'Psychic101 هي مجموعة أدوات تدريب قائمة على المتصفح مصممة <strong>لأغراض تعليمية وترفيهية فقط</strong>. توفر التطبيقات تمارين منظمة مستوحاة من طرق البحث الباراسايكولوجي التاريخية.',
    'legal-terms-h2': '2. لا ادعاءات طبية أو علمية',
    'legal-terms-p2': 'لا يقدم Psychic101 <strong>أي</strong> ادعاءات طبية أو علمية أو نفسية. القدرات الخارقة وESP والرؤية عن بُعد <strong>ليست مثبتة علمياً</strong> ولا ينبغي الاعتماد عليها في أي قرار عملي أو تشخيص طبي أو نصيحة احترافية.',
    'legal-terms-h3': '3. لا ضمانات',
    'legal-terms-p3': 'نتائج تمارين التدريب <strong>غير مضمونة</strong>. تختلف التجارب الفردية بشكل كبير. مقاييس الدقة التي توفرها التطبيقات لأغراض التتبع الذاتي فقط ولا يجب تفسيرها كأدلة على قدرة خارقة.',
    'legal-terms-h4': '4. بيانات المستخدم',
    'legal-terms-p4': 'جميع البيانات الناتجة عن استخدامك لـ Psychic101 تُخزَّن <strong>محلياً في متصفحك</strong>. نحن لا نجمع أو ننقل أو نخزّن أي بيانات شخصية على خوادم. انظر <a href="privacy.html">سياسة الخصوصية</a> الخاصة بنا للتفاصيل.',
    'legal-terms-h5': '5. الملكية الفكرية',
    'legal-terms-p5': 'الشيفرة والتصميم والمحتوى الأصلي لـ Psychic101 هي ملك لمؤلف المشروع. المشروع متاح بموجب رخصة مفتوحة المصدر على <a href="https://github.com/ErezIsrael/psychic101" target="_blank">GitHub</a>. طرق التدريب الموصوفة مبنية على أبحاث باراسايكولوجية متاحة للعموم.',
    'legal-terms-h6': '6. تحديد المسؤولية',
    'legal-terms-p6': 'يُقدَّم Psychic101 "كما هو" دون ضمان من أي نوع. المؤلفون غير مسؤولين عن أي أضرار أو خسائر أو آثار سلبية تنشأ عن استخدام هذا البرنامج. أنت تستخدم Psychic101 بناءً على تقديرك الخاص.',
    'legal-terms-h7': '7. القانون الحاكم',
    'legal-terms-p7': 'تخضع هذه الشروط لقانون دولة إسرائيل. تُحل أي نزاعات في محاكم إسرائيل.',
    'legal-terms-h8': '8. التغييرات على هذه الشروط',
    'legal-terms-p8': 'قد يتم تحديث هذه الشروط من وقت لآخر. ستنعكس التغييرات في مستودع المشروع وعلى هذه الصفحة.',
    'legal-access-h1': 'التزامنا',
    'legal-access-p1': 'يلتزم Psychic101 بضمان إمكانية الوصول الرقمي للأشخاص ذوي الإعاقة. نحن نعمل باستمرار على تحسين تجربة المستخدم للجميع ونسعى للتوافق مع <strong>إرشادات إمكانية الوصول لمحتوى الويب (WCAG) 2.1 المستوى AA</strong> والمعيار الإسرائيلي <strong>IS 5568</strong>.',
    'legal-access-h2': 'ميزات إمكانية الوصول الحالية',
    'legal-access-li1': '<strong>HTML دلالي:</strong> تستخدم الصفحات تسلسل عناوين مناسباً وعناصر معلمية <code>&lt;header&gt;</code> و<code>&lt;main&gt;</code> و<code>&lt;footer&gt;</code>.',
    'legal-access-li2': '<strong>تخطي التنقل:</strong> يتوفر رابط "تخطي إلى المحتوى" في جميع الصفحات لمستخدمي لوحة المفاتيح وقارئات الشاشة.',
    'legal-access-li3': '<strong>إمكانية الوصول بلوحة المفاتيح:</strong> جميع العناصر التفاعلية قابلة للتشغيل عبر التنقل بلوحة المفاتيح.',
    'legal-access-li4': '<strong>مؤشرات التركيز:</strong> تتوفر حدود تركيز مرئية لجميع العناصر التفاعلية.',
    'legal-access-li5': '<strong>تباين الألوان:</strong> تلبي ألوان النص والخلفية متطلبات نسبة التباين من WCAG AA (4.5:1 كحد أدنى للنص العادي).',
    'legal-access-li6': '<strong>تصميم متجاوب:</strong> يعمل الموقع على الهواتف والأجهزة اللوحية وأجهزة سطح المكتب مع أهداف لمس مناسبة (48×48 بكسل كحد أدنى).',
    'legal-access-li7': '<strong>إعلان اللغة:</strong> يُضبط سمة <code>lang</code> بشكل صحيح في جميع الصفحات ويتحدث ديناميكياً عند التبديل بين الإنجليزية والعبرية والعربية.',
    'legal-access-li8': '<strong>دعم RTL:</strong> دعم كامل للتخطيط من اليمين إلى اليسار للعبرية، بما في ذلك اتجاه النص الصحيح وعناصر واجهة معكوسة.',
    'legal-access-li9': '<strong>التوافق مع قارئات الشاشة:</strong> تساعد سمات ARIA والوسم الدلالي مستخدمي قارئات الشاشة.',
    'legal-access-h3': 'قيود معروفة',
    'legal-access-li10': 'قد تمثل بعض عناصر canvas التفاعلية (رسم الأيديوجرام، مدرب المؤشر) تحديات لمستخدمي قارئات الشاشة. نعمل على توفير أوصاف نصية بديلة.',
    'legal-access-li11': 'قد لا تكون تصورات البيانات المعقدة في محلل خط الإشارة متاحة بالكامل لجميع التقنيات المساعدة.',
    'legal-access-h4': 'الملاحظات',
    'legal-access-p2': 'نرحب بملاحظاتك حول إمكانية الوصول في Psychic101. إذا واجهت عوائق في إمكانية الوصول، يرجى إخبارنا:',
    'legal-access-li12': 'افتح مشكلة في <a href="https://github.com/ErezIsrael/psychic101" target="_blank">مستودع GitHub</a> الخاص بنا',
    'legal-access-h5': 'التقييم',
    'legal-access-p3': 'تشمل عملية تقييم إمكانية الوصول في Psychic101:',
    'legal-access-li13': 'مراجعة ذاتية مقابل معايير WCAG 2.1 AA وIS 5568',
    'legal-access-li14': 'أدوات اختبار إمكانية الوصول الآلية',
    'legal-access-li15': 'اختبار يدوي مع التنقل بلوحة المفاتيح وقارئات الشاشة',
    'legal-copyright': '© 2026 Psychic101. جميع الحقوق محفوظة.',
    'legal-disclaimer': 'يُقدَّم Psychic101 لأغراض تعليمية وترفيهية فقط. لا تُقدَّم أي ادعاءات طبية أو علمية أو نفسية.',
    'legal-bug-link': '🐛 الإبلاغ عن خطأ',
    'legal-game-link': '🚀 لعبة خفية',
    'legal-profile-link': '🔮 الملف الشخصي',
    'version-tag': 'v{v}',
    'legal-privacy-link': 'سياسة الخصوصية',
    'legal-terms-link': 'شروط الخدمة',
    'legal-access-link': 'إمكانية الوصول',
    'streak-start': 'ابدأ التدريب لبناء سلسلة!',
    'streak-days': 'سلسلة أيام',
    "challenge-title": "تحدي اليوم",
    'fact-title': 'هل تعلم؟',
    'badges-title': '🏆 الشارات',
    'profile-title': '🔮 ملفك الحدسي الشخصي',
    'profile-total-sessions': 'إجمالي السشنات',
    'profile-week-sessions': 'هذا الأسبوع',
    'profile-streak': 'السلسلة الحالية',
    'profile-level': 'المستوى',
    'profile-xp': 'إجمالي نقاط الخبرة',
    'profile-badges': 'الشارات المكتسبة',
    'onboard-title': '🔮 مرحباً بك في Psychic101',
    'onboard-close': 'إغلاق الترحيب',
    'onboard-desc': 'رحلتك إلى الاستكشاف الحدسي تبدأ من هنا. إليك كيفية تحقيق أقصى فائدة من هذه التجربة:',
    'onboard-step1': 'ابدأ بالتطبيقات التي تثير اهتمامك أكثر',
    'onboard-step2': 'تدرّب قليلاً كل يوم — الانتظام هو المفتاح',
    'onboard-step3': 'دوّن تجاربك لتتبع نموّك',
    'onboard-step4': 'اكسب الشارات ونقاط الخبرة أثناء استكشافك',
    'onboard-start': 'لنبدأ!',
    'weekly-report-title': '📊 التقرير الأسبوعي',
    'catcher-title': 'صائد الأحلام',
    'catcher-greeting': 'هل حلمت الليلة الماضية؟',
    'catcher-desc': 'التقط أحلامك بينما هي طازجة. وسّمها، صفها، وابحث عن أنماط مع مرور الوقت.',
    'catcher-log': '🌟 تسجيل حلم سريع',
    'catcher-tags': 'عمّا كان حلمك؟',
    'catcher-note-placeholder': 'صف حلمك... (اختياري)',
    'catcher-voice': 'انقر لتقول حلمك',
    'catcher-mood': 'كيف كان الإحساس؟',
    'catcher-save': '💫 حفظ الحلم',
    'tele-title': 'لعبة التخاطر',
    'tele-rounds': 'الجولات',
    'tele-connections': 'الاتصالات',
    'tele-rate': 'قيّم',
    'tele-sender': '🧠 اللاعب A — المُرسِل',
    'tele-sender-instr': 'اختر رمزاً وركز عليه. لا تدع اللاعب B يرى!',
    'tele-sender-done': 'ركزت — مرر إلى اللاعب B',
    'tele-receiver': '👁 اللاعب B — المُستقبِل',
    'tele-receiver-instr': 'أحسّ بأي رمز يفكر به اللاعب A...',
    'tele-hit': 'كلاكما أحسّ بنفس الرمز!',
    'tele-miss': 'ليس هذه المرة...',
    'tele-miss-msg': 'واصل المحاولة — الاتصال ينمو مع التدريب!',
    'tele-next': 'الجولة التالية →',
    'tele-reset': 'إعادة تعيين النتيجة',
    'share-title': '📋 شارك نتائجك',
    'share-copy': 'نسخ إلى الحافظة',
    'share-copied': '✅ تم النسخ!',
    'beat-challenge': 'تحدي! أحدهم سجل',
    'beat-them': '— هل تستطيع التغلب عليه؟',
    'theme-toggle': 'تبديل الوضع الداكن',
    'sound-toggle': '🔊 مؤثرات صوتية',
    'visual-card-flip': 'قلب الورقة',
    'visual-progress': 'التقدم',
    'visual-streak-flame': '🔥 السلسلة',
  }
};

// Translate a key, with optional replacements
let currentLang = getStoredLang() || 'en';

// An explicit ?lang= choice wins (getStoredLang checks it first); persist it so
// navigation to pages without the param keeps the chosen language.
(function persistUrlLang() {
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  if (urlLang && TRANSLATIONS[urlLang]) setStoredLang(urlLang);
})();

function t(key, replacements) {
  let str = TRANSLATIONS[currentLang]?.[key] || TRANSLATIONS.en[key] || key;
  if (replacements) {
    Object.entries(replacements).forEach(([k, v]) => {
      str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
    });
  }
  return str;
}

// Apply translations to all elements with data-i18n attribute
function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const replacements = el.getAttribute('data-i18n-replacements')
      ? JSON.parse(el.getAttribute('data-i18n-replacements'))
      : null;
    const translated = t(key, replacements);
    // Use innerHTML so <strong>, <a>, etc. render correctly
    el.innerHTML = translated;
  });
  // Also handle placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });
  // RTL support — dir on html (silences Chromium writing-mode warning) and body (layout)
  document.documentElement.dir = getLangDirection();
  document.body.dir = getLangDirection();
  document.documentElement.lang = currentLang;
}

function getLang() { return currentLang; }

function getLangDirection() {
  return (currentLang === 'he' || currentLang === 'ar') ? 'rtl' : 'ltr';
}

// Language switcher
function setLang(lang) {
  currentLang = lang;
  setStoredLang(lang);
  // Re-render selector so active button updates
  const ls = document.getElementById('lang-selector');
  if (ls) ls.innerHTML = langSelectorHTML();
  applyTranslations();
  renderVersion();
  // Opt-in hook: pages with dynamically-rendered content (charts, lists) can
  // re-render themselves on language switch by defining window.onLangChange.
  if (typeof window.onLangChange === 'function') {
    try { window.onLangChange(lang); } catch (e) { /* page hook failed — ignore */ }
  }
}

// ─── Version Tag ──────────────────────────────────────────
function renderVersion() {
  document.querySelectorAll('[data-version]').forEach(el => {
    el.textContent = t('version-tag', { v: APP_VERSION });
  });
}
// ─── Tips Database ────────────────────────────────────────
const TIPS = {
  rv: {
    en: [
      'Relax before starting — take 3 deep breaths',
      'Repete the target code silently in your mind',
      'Let the ideogram flow naturally — don\'t force it',
      'Record everything, even if it seems silly',
      'Watch for analytical overlays (AOL) — label them and move on',
      'Stage A is raw sensory data — no interpretation yet',
      'Stage B adds structure: colors, textures, temperatures',
      'Don\'t try to name the target until Stage VI',
      'Practice daily — consistency builds signal strength',
      'Keep a journal of your sessions for pattern recognition',
      'Ground yourself before each session',
      'The first impression is often the most accurate',
      'If signal is weak, try again later — don\'t push',
      'Meditation improves signal clarity over time',
      'Trust your intuition, not your intellect'
    ],
    he: [
      'הירגע לפני ההתחלה — קח 3 נשימות עמוקות',
      'חזור על קוד היעד בשקט בראש שלך',
      'תן לאיידיוגרמה לזרום באופן טבעי — אל תכריח',
      'רשום הכל, גם אם זה נראה טיפש',
      'שים לב לכיסויים אנליטיים (AOL) — סמן אותם והמשך',
      'שלב A הוא נתונים חושיים גולמיים — עדיין ללא פרשנות',
      'שלב B מוסיף מבנה: צבעים, מרקמים, טמפרטורות',
      'אל תנסה לקרוא ליעד עד שלב VI',
      'תרגל מדי יום — עקביות בונה עוצמת אות',
      'שמור יומן של הסשנים שלך לזיהוי דפוסים',
      'עגן את עצמך לפני כל סשן',
      'הרושם הראשון הוא לרוב המדויק ביותר',
      'אם האות חלש, נסה שוב מאוחר יותר — אל תלחץ',
      'מדיטציה משפרת את בהירות האות לאורך זמן',
      'אמין באינטואיציה שלך, לא באינטלקט שלך'
    ],
    ar: [
      'استرخِ قبل البدء — خذ 3 أنفاس عميقة',
      'أعد تكرار رمز الهدف بصمت في ذهنك',
      'دع الأيديوغرام يتدفق بشكل طبيعي — لا تضغط عليه',
      'سجّل كل شيء، حتى لو بدا سخيفاً',
      'احترس من التفسيرات التحليلية (AOL) — سمّها وتجاوزها',
      'المرحلة A هي بيانات حسية خام — لا تفسير بعد',
      'المرحلة B تضيف بنية: ألوان، قوام، درجات حرارة',
      'لا تحاول تسمية الهدف قبل المرحلة السادسة',
      'تدرّب يومياً — الانتظام يبني قوة الإشارة',
      'احتفظ بدفتر لجلساتك لتتعرّف على الأنماط',
      'اربط نفسك قبل كل جلسة',
      'الانطباع الأول غالباً هو الأدق',
      'إذا كانت الإشارة ضعيفة، حاول لاحقاً — لا تضغط',
      'التأمّل يحسّن وضوح الإشارة مع الوقت',
      'ثق بحدسك، لا بعقلك التحليلي'
    ]
  },
  zener: {
    en: [
      'Focus on the card, not on guessing',
      'Let the symbol appear in your mind\'s eye',
      'Record your first impression — it\'s usually the best',
      '20% is random chance — sustained 25%+ is noteworthy',
      'Don\'t second-guess your initial impression',
      'Relax between trials — don\'t rush',
      'Track your results over time to see trends',
      'If you feel frustrated, take a break',
      'Practice in a quiet, distraction-free environment',
      'Some people naturally score higher on certain symbols',
      'Chi-square analysis helps determine statistical significance',
      'Consistency matters more than single-session spikes',
      'Ground yourself before starting a session',
      'Visualize the symbols clearly before guessing',
      'Trust your gut feeling'
    ],
    he: [
      'התמקד בקלף, לא בניחוש',
      'תן לסמל להופיע בעיניים שלך',
      'רשום את הרושם הראשון — הוא לרוב הטוב ביותר',
      '20% הוא סיכוי אקראי — 25%+ מתמשך ראוי לציון',
      'אל תנחש מחדש את הרושם הראשוני שלך',
      'הירגע בין ניסיונות — אל תמהר',
      'עקוב אחר התוצאות שלך לאורך זמן כדי לראות מגמות',
      'אם אתה מרגיש מתוסכל, קח הפסקה',
      'תרגל בסביבה שקטה וללא הסחות דעת',
      'לחלק מהאנשים יש ציונים גבוהים יותר באופן טבעי על סמלים מסוימים',
      'ניתוח כ״י-ריבוע עוזר לקבוע משמעותיות סטטיסטית',
      'עקביות חשובה יותר מפיצוצים של סשן בודד',
      'עגן את עצמך לפני התחלת סשן',
      'הדמיין את הסמלים בבירור לפני ניחוש',
      'אמין בתחושת הבטן שלך'
    ],
    ar: [
      'ركّز على البطاقة، لا على التخمين',
      'دع الرمز يظهر في عين خيالك',
      'سجّل انطباعك الأول — غالباً ما يكون الأفضل',
      '20% هي الاحتمال العشوائي — 25%+ مستمرة جديرة بالذكر',
      'لا تشكّ في انطباعك الأولي',
      'استرخِ بين المحاولات — لا تستعجل',
      'تابع نتائجك عبر الوقت لترى الاتجاهات',
      'إذا شعرت بالإحباط، خذ استراحة',
      'تدرّب في بيئة هادئة بلا مشتتات',
      'بعض الأشخاص تسجل بطاقاتهم لدى درجات أعلى بشكل طبيعي لرموز معينة',
      'تحليل مربع كاي يساعد على تحديد الدلالة الإحصائية',
      'الانتظام أهم من قفزات جلسة واحدة',
      'اربط نفسك قبل بدء الجلسة',
      'تخيّل الرموز بوضوح قبل التخمين',
      'ثق بإحساسك الداخلي'
    ]
  },
  card: {
    en: [
      'Focus on the card back design — let impressions flow',
      'Visualize the suit first, then the rank',
      'Color impressions (red/black) can be a good starting point',
      'Record your impression before revealing — no changing!',
      'Exact matches are rare — same suit or color is still a hit',
      'Practice with the simplified deck first if you\'re new',
      'Don\'t analyze — just feel',
      'Track your accuracy by suit to find strengths',
      'Some people are better at suits, others at ranks',
      'Relax between rounds — don\'t force impressions',
      'The card back pattern can sometimes give subtle cues',
      'Trust your first instinct',
      'Ground yourself before each round',
      'If you see a number, trust it even if it seems wrong',
      'Consistency over time is the real measure of ability'
    ],
    he: [
      'התמקד בעיצוב גב הקלף — תן לרושמים לזרום',
      'הדמיין את הסמל קודם, ואז את הדרג',
      'רושמי צבע (אדום/שחור) יכולים להיות נקודת התחלה טובה',
      'רשום את הרושם שלך לפני החשיפה — אין שינויים!',
      'התאמות מדויקות נדירות — אותו סמל או צבע הוא עדיין פגיעה',
      'תרגל עם החפיסה המופשטת קודם אם אתה חדש',
      'אל תנתח — פשוט תרגיש',
      'עקוב אחר הדיוק שלך לפי סמל כדי למצוא חוזקות',
      'לחלק מהאנשים טוב יותר בסמלים, לאחרים בדרגים',
      'הירגע בין סיבובים — אל תכריח רושמים',
      'דוגמת גב הקלף לפעמים יכולה לתת רמזים עדינים',
      'אמין באינסטינקט הראשון שלך',
      'עגן את עצמך לפני כל סיבוב',
      'אם אתה רואה מספר, אמין בו גם אם זה נראה לא נכון',
      'עקביות לאורך זמן היא המדד האמיתי ליכולת'
    ],
    ar: [
      'ركّز على تصميم ظهر البطاقة — دع الانطباعات تتدفق',
      'تخيّل الطقس أولاً، ثم الرتبة',
      'انطباعات اللون (أحمر/أسود) قد تكون نقطة بداية جيدة',
      'سجّل انطباعك قبل الكشف — لا تغيير!',
      'التطابقات التامة نادرة — الطقس أو اللون نفسه ما زال إصابة',
      'تدرّب أولاً بالحزمة المبسّطة إذا كنت مبتدئاً',
      'لا تحلّل — فقط اشعر',
      'تابع دقتك حسب الطقس لتكتشف نقاط قوتك',
      'بعض الأشخاص أفضل في الطقوس، وآخرون في الرتب',
      'استرخِ بين الجولات — لا تضغط على الانطباعات',
      'نقش ظهر البطاقة قد يعطي أحياناً إشارات دقيقة',
      'ثق بغريزتك الأولى',
      'اربط نفسك قبل كل جولة',
      'إذا رأيت رقماً،ثق به حتى لو بدا خاطئاً',
      'الانتظام عبر الوقت هو المقياس الحقيقي للقدرات'
    ]
  },
  clair: {
    en: [
      'Be honest in your self-assessment — there are no wrong answers',
      'Your dominant sense is your natural gift — nurture it',
      'Cross-train other senses for balanced development',
      'Claircognizance is the most common — don\'t dismiss it',
      'Clairempathy can be draining — learn boundary techniques',
      'Practice daily exercises to strengthen your senses',
      'Keep a training log to track your progress',
      'Some senses develop faster than others — be patient',
      'Meditation helps all Clair senses develop',
      'Grounding is essential, especially for clairempaths',
      'Your profile may change over time as you develop',
      'Trust your impressions — they are valid regardless of score',
      'Journaling helps identify patterns in your abilities',
      'Working with a partner can accelerate development',
      'Be gentle with yourself — this is a lifelong journey'
    ],
    he: [
      'היה כן בהערכה העצמית — אין תשובות לא נכונות',
      'החוש הדומיננטי שלך הוא המתנה הטבעית שלך — גדל אותו',
      'תרגל חושים אחרים לפיתוח מאוזן',
      'קלאירקוגניזנס הוא הנפוץ ביותר — אל תזניח אותו',
      'קלאירמפתיה יכולה להיות מתישה — למד טכניקות גבולות',
      'תרגל תרגילים יומיים לחיזוק החושים שלך',
      'שמור יומן אימון לעקוב אחר ההתקדמות שלך',
      'חלק מהחושים מתפתחים מהר יותר מאחרים — היה סבלני',
      'מדיטציה עוזרת לכל חושי הקליר להתפתח',
      'עיגון חיוני, במיוחד עבור קלאירמפתים',
      'הפרופיל שלך עשוי להשתנות לאורך זמן כשאתה מתפתח',
      'אמין ברושמים שלך — הם תקפים ללא קשר לציון',
      'כתיבת יומן עוזרת לזהות דפוסים ביכולות שלך',
      'עבודה עם שותף יכולה להאיץ פיתוח',
      'היה עדין איתך עצמך — זו מסע לכל החיים'
    ],
    ar: [
      'كن صادقاً في تقييمك الذاتي — لا توجد إجابات خاطئة',
      'حسّك السائد هو هبتك الطبيعية — اعتنِ به',
      'درّب حواسك الأخرى للتنمية المتوازنة',
      'التعرّف claircognizance هو الأكثر شيوعاً — لا تهمله',
      'التعاطف claircognizance قد يكون مرهقاً — تعلّم تقنيات الحدود',
      'تدرّب على تمارين يومية لتقوية حواسك',
      'احتفظ بسجل تدريب لتتبع تقدمك',
      'بعض الحواس تتطور أسرع من غيرها — كن صبوراً',
      'التأمّل يساعد جميع حواس clair على التطور',
      'الترسيب ضروري،خاصة لمن لديهم تعاطف clair',
      'قد يتغير ملفك عبر الوقت بينما تتطور',
      'ثق بانطباعاتك — إنها صالحة بغض النظر عن النتيجة',
      'التدوين يساعد على تحديد أنماط قدراتك',
      'العمل مع شريك يمكن أن يسرّع التطور',
      'كن لطيفاً مع نفسك — هذه رحلة العمر'
    ]
  },
  analyzer: {
    en: [
      'Track your data over time — patterns emerge with consistency',
      'High AOL frequency means strong signal — celebrate it',
      'Look for peak times — practice when your signal is strongest',
      'Journal entries help calibrate your accuracy perception',
      'Confirmed entries are your best data points',
      'Don\'t obsess over numbers — trust your experience',
      'Grounding before sessions improves overall accuracy',
      'Compare apps to find your strongest modality',
      'Dream precognitive hits are powerful confirmation',
      'Partner sessions reveal blind spots in your perception',
      'Review your data weekly for insights',
      'Accuracy trends matter more than single sessions',
      'If accuracy drops, check your grounding routine',
      'Signal strength varies — some days are better than others',
      'Use this data to refine your practice routine'
    ],
    he: [
      'עקוב אחר הנתונים שלך לאורך זמן — דפוסים מופיעים עם עקביות',
      'תדירות AOL גבוהה אומרת אות חזק — חגוג את זה',
      'חפש שעות שיא — תרגל כשהאות שלך חזק ביותר',
      'רשומות יומן עוזרות לכייל את תפיסת הדיוק שלך',
      'רשומות מאומתות הן נקודות הנתונים הטובות ביותר שלך',
      'אל תתמקד במספרים — אמין בחוויה שלך',
      'עיגון לפני סשנים משפר דיוק כללי',
      'השווה אפליקציות כדי למצוא את המודאליות החזקה ביותר שלך',
      'פגיעות קדם-קוגניטיביות בחלומות הן אימות חזק',
      'סשני שותפים חושפים נקודות עיוורון בתפיסה שלך',
      'סקור את הנתונים שלך שבועית לתובנות',
      'מגמות דיוק חשובות יותר מסשנים בודדים',
      'אם הדיוק יורד, בדוק את שגרת העיגון שלך',
      'עוצמת האות משתנה — יש ימים טובים יותר מאחרים',
      'השתמש בנתונים האלה לשיפור שגרת התרגול שלך'
    ],
    ar: [
      'تابع بياناتك عبر الوقت — الأنماط تظهر مع الانتظام',
      'تكرار AOL العالي يعني إشارة قوية — احتفل بذلك',
      'ابحث عن أوقات الذروة — تدرّب عندما تكون إشارتك أقوى ما تكون',
      'مداخلات الدفتر تساعد على معايرة إدراكك للدقة',
      'المداخلات المؤكدة هي أفضل نقاط بياناتك',
      'لا تهوس بالأرقام — ثق بخبرتك',
      'الترسيب قبل الجلسات يحسّن الدقة الإجمالية',
      'قارن التطبيقات لتجد قناتك الأقوى',
      'إصابات الأحلام الاستباقية تأكيد قوي',
      'جلسات الشراكة تكشف النقاط العمياء في إدراكك',
      'راجع بياناتك أسبوعياً لاستخلاص الرؤى',
      'اتجاهات الدقة أهم من الجلسات المنفردة',
      'إذا انخفضت الدقة، افحص روتين الترسيب لديك',
      'قوة الإشارة تتفاوت — بعض الأيام أفضل من غيرها',
      'استخدم هذه البيانات لتحسين روتين تمارينك'
    ]
  },
  journal: {
    en: [
      'Write down impressions immediately — memory fades fast',
      'Label entries with verification status to track accuracy',
      'Look for patterns across weeks — synchronicities reveal themselves',
      'Record even small hits — they build confidence',
      'Use categories to find your strongest modality',
      'Review old entries — you may spot connections you missed',
      'Be honest with verification — partial counts too',
      'Journaling itself sharpens your awareness',
      'Note the time and place — context matters',
      'Track emotional state — it affects perception'
    ],
    he: [
      'רשום רושמים מיד — הזיכרון דוהה מהר',
      'סמן רשומות עם סטטוס אימות כדי לעקוב אחר דיוק',
      'חפש דפוסים לאורך שבועות — סינכרוניות חושפות את עצמן',
      'רשום גם פגיעות קטנות — הן בונות ביטחון',
      'השתמש בקטגוריות כדי למצוא את המודאליות החזקה ביותר שלך',
      'סקור רשומות ישנות — ייתכן שתגלה קשרים שפספסת',
      'היה כן עם אימות — חלקי גם סופר',
      'כתיבת יומן מחדה את המודעות שלך',
      'רשום את הזמן והמקום — הקשר חשוב',
      'עקוב אחר מצב רגשי — הוא משפיע על התפיסה'
    ],
    ar: [
      'دوّن الانطباعات فوراً — الذاكرة تتلاشى بسرعة',
      'صنّف المداخلات بحالة التحقق لتتبع الدقة',
      'ابحث عن أنماط عبر الأسابيع — التزامنات تكشف نفسها',
      'سجّل حتى الإصابات الصغيرة — هي تبني الثقة',
      'استخدم الفئات للعثور على قناتك الأقوى',
      'راجع المداخلات القديمة — قد تكتشف روابط فاتتك',
      'كن صادقاً مع التحقق — الجزئي يُحسب أيضاً',
      'التدوين نفسه يحدّي وعيك',
      'دوّن الوقت والمكان — السياق مهم',
      'تتبّع الحالة الشعورية — فهي تؤثر على الإدراك'
    ]
  },
  grounding: {
    en: [
      'Ground before every session — it stabilizes your signal',
      'The 5-4-3-2-1 technique is great for quick resets',
      'Rooting visualization helps anchor your energy',
      'Breath work calms the analytical mind',
      'Body scan releases tension that blocks perception',
      'Consistency matters more than duration',
      'Ground after sessions too — it helps integrate the experience',
      'Try different techniques to find what works for you',
      'Even 2 minutes of grounding makes a difference',
      'Track your grounding sessions to build the habit'
    ],
    he: [
      'עגן לפני כל סשן — זה מייצב את האות שלך',
      'טכניקת 5-4-3-2-1 מצוינת לאיפוס מהיר',
      'ויזואליזציה של שורשים עוזרת לעגן את האנרגיה שלך',
      'עבודת נשימה מרגיעה את המוח האנליטי',
      'סריקת גוף משחררת מתח שחוסם תפיסה',
      'עקביות חשובה יותר מאורך זמן',
      'עגן גם אחרי סשנים — זה עוזר לאינטגרציה',
      'נסה טכניקות שונות כדי למצוא מה עובד לך',
      'גם 2 דקות עיגון עושות הבדל',
      'עקוב אחר סשני עיגון כדי לבנות הרגל'
    ],
    ar: [
      'اربط نفسك قبل كل جلسة — إنه يثبّت إشارتك',
      'تقنية 5-4-3-2-1 ممتازة لإعادة الضبط السريع',
      'تصوّر الجذور يساعد على تثبيت طاقتك',
      'تمرين التنفس يهدّئ العقل التحليلي',
      'مسح الجسم يطلق التوتر الذي يحجب الإدراك',
      'الانتظام أهم من المدة',
      'اربط نفسك أيضاً بعد الجلسات — إنه يساعد على دمج التجربة',
      'جرّب تقنيات مختلفة لتجد ما يناسبك',
      'حتى دقيقتان من الترسيب تصنعان فرقاً',
      'تابع جلسات ترسيبك لبناء العادة'
    ]
  },
  dream: {
    en: [
      'Keep a notebook by your bed — write immediately upon waking',
      'Set an intention before sleep: "I will remember my dreams"',
      'Tag symbols — they often repeat with meaning',
      'Track precognitive dreams — they are powerful confirmation',
      'Lucid dreaming can be trained with reality checks',
      'Mood in dreams often reflects waking life stress',
      'Water symbols often relate to emotions',
      'Flying dreams can indicate freedom or escape desires',
      'Review dreams weekly for patterns',
      'Don\'t dismiss nightmares — they carry important messages'
    ],
    he: [
      'שמור מחברת ליד המיטה — רשום מיד בהתעוררות',
      'הגדר כוונה לפני שינה: "אזכור את החלומות שלי"',
      'סמן סמלים — הם לרוב חוזרים עם משמעות',
      'עקוב אחר חלומות קדם-קוגניטיביים — הם אימות חזק',
      'חלום ער יכול להיות מתורגל עם בדיקות מציאות',
      'מצב רגשי בחלומות משקף לרוב מתח בחיים',
      'סמלי מים קשורים לרוב לרגשות',
      'חלומות טיסה יכולים להעיד על רצון לחופש',
      'סקור חלומות שבועית לדפוסים',
      'אל תזני לילות רע — הם נושאים מסרים חשובים'
    ],
    ar: [
      'احتفظ بدفتر بجانب سريرك — اكتب فور الاستيقاظ',
      'حدّد نية قبل النوم: "سأتذكر أحلامي"',
      'وسم الرموز — كثيراً ما تتكرر بمغزى',
      'تتبّع الأحلام الاستباقية — إنها تأكيد قوي',
      'الأحلام الواعية يمكن تدريبها بفحص الواقع',
      'المزاج في الأحلام يعكس غالباً توتر اليقظة',
      'رموز الماء ترتبط عادة بالمشاعر',
      'أحلام الطيران قد تشير إلى رغبة في الحرية أو الهروب',
      'راجع أحلامك أسبوعياً للبحث عن أنماط',
      'لا تهمل الكوابيس — إنها تحمل رسائل مهمة'
    ]
  },
  'random-viewer': {
    en: [
      'Let the image load before you start guessing',
      'Record impressions before looking — honesty is key',
      'Rate accuracy honestly — it calibrates your perception',
      'Try both image and article targets for variety',
      'Notice if certain target types are easier for you',
      'Don\'t force connections — let impressions flow naturally',
      'Compare your impressions after reveal — note surprises',
      'Practice regularly — consistency builds skill',
      'Use the timer to keep sessions focused',
      'Track your average rating over time'
    ],
    he: [
      'תן לתמונה להטען לפני שאתה מתחין לנחש',
      'רשום רושמים לפני הצפייה — כנות היא המפתח',
      'דרג דיוק בכנות — זה מכייל את התפיסה שלך',
      'נסה יעדי תמונה ומאמר לגיוון',
      'שים לב אם סוגי יעדים מסוימים קלים יותר לך',
      'אל תכריח קשרים — תן לרושמים לזרום באופן טבעי',
      'השווה רושמים אחרי חשיפה — רשום הפתעות',
      'תרגל באופן סדיר — עקביות בונה מיומנות',
      'השתמש בטיימר כדי לשמור על סשנים ממוקדים',
      'עקוב אחר הדירוג הממוצע שלך לאורך זמן'
    ],
    ar: [
      'دع الصورة تُحمّل قبل أن تبدأ بالتخمين',
      'سجّل الانطباعات قبل النظر — الصدق هو المفتاح',
      'قيّم الدقة بصدق — إنه يعاير إدراكك',
      'جرّب أهداف الصور والمقالات للتنويع',
      'لاحظ ما إذا كانت أنواع معينة من الأهداف أسهل لك',
      'لا تضغط على الروابط — دع الانطباعات تتدفق طبيعياً',
      'قارن انطباعاتك بعد الكشف — دوّن المفاجآت',
      'تدرّب بانتظام — الاستمرارية تبني المهارة',
      'استخدم المؤقت لإبقاء الجلسات مركزة',
      'تتبّع متوسط تقييمك عبر الوقت'
    ]
  },
  partner: {
    en: [
      'Clear communication with your partner is essential',
      'The holder should describe the target objectively',
      'The viewer should record impressions without filtering',
      'Compare results side-by-side for best insight',
      'Rate accuracy together — it builds trust',
      'Try switching roles each session',
      'Partner sessions reveal blind spots in perception',
      'Don\'t discuss the target until after impressions are recorded',
      'Use a neutral environment free from distractions',
      'Track your partner session accuracy over time'
    ],
    he: [
      'תקשורת ברורה עם השותף שלך היא חיונית',
      'המחזיק צריך לתאר את היעד באופן אובייקטיבי',
      'הצופה צריך לרשום רושמים ללא סינון',
      'השווה תוצאות זו לצד זו לתובנה הטובה ביותר',
      'דרג דיוק יחד — זה בונה אמון',
      'נסה להחליף תפקידים בכל סשן',
      'סשני שותפים חושפים נקודות עיוורון בתפיסה',
      'אל תדבר על היעד עד אחרי שרשמת רושמים',
      'השתמש בסביבה ניטרלית ללא הסחות דעת',
      'עקוב אחר דיוק סשני השותפים שלך לאורך זמן'
    ],
    ar: [
      'التواصل الواضح مع شريكك أمر أساسي',
      'يجب على حامل الهدف وصف الهدف بموضوعية',
      'على العائن تسجيل الانطباعات دون تصفية',
      'قارن النتائج جنباً إلى جنب لأفضل رؤية',
      'قيّما الدقة معاً — إنه يبني الثقة',
      'جرّب تبديل الأدوار في كل جلسة',
      'جلسات الشراكة تكشف النقاط العمياء في الإدراك',
      'لا تناقش الهدف قبل تسجيل الانطباعات',
      'استخدم بيئة محايدة خالية من المشتتات',
      'تتبّع دقة جلسات شراكاتك عبر الوقت'
    ]
  },
  dial: {
    en: [
      'Ground yourself before starting — a calm mind influences better',
      'Visualize the pointer moving toward your target',
      'Don\'t watch the numbers — focus on the feeling of direction',
      'Emotion amplifies intent — feel the target position',
      'Aim for consistency, not perfection',
      'Above 50% toward ratio means you\'re doing something',
      'Try both +10 and -10 to compare your natural bias',
      'Short sessions (30s) are great for warm-up',
      'Long sessions (300s) reveal sustained influence',
      'Track your toward ratio over time to see progress'
    ],
    he: [
      'עגן את עצמך לפני ההתחלה — מוח רגוע משפיע טוב יותר',
      'דמיין את החץ נע לכיוון היעד שלך',
      'אל תסתכל על המספרים — התמקד בתחושת הכיוון',
      'רגש ממחזק כוונה — תפוס את מיקום היעד',
      'שאף לעקביות, לא למושלמות',
      'מעל 50% יחס לכיוון אומר שאתה עושה משהו',
      'נסה גם +10 וגם -10 כדי להשוות הטיה טבעית',
      'סשנים קצרים (30 שניות) מצוינים לחימום',
      'סשנים ארוכים (300 שניות) חושפים השפעה מתמשכת',
      'עקוב אחר יחס הכיוון לאורך זמן כדי לראות התקדמות'
    ],
    ar: [
      'اربط نفسك قبل البدء — العقل الهادئ يؤثر أفضل',
      'تخيّل المؤشر يتحرك نحو هدفك',
      'لا تنظر إلى الأرقام — ركّز على إحساس الاتجاه',
      'العاطفة تضخّم النية — اشعر بموضع الهدف',
      'اسعَ إلى الاتساق، لا الكمال',
      'نسبة الاتجاه فوق 50% تعني أنك تفعل شيئاً',
      'جرّب +10 و-10 معاً لمقارنة انحيازك الطبيعي',
      'الجلسات القصيرة (30 ثانية) ممتازة للإحماء',
      'الجلسات الطويلة (300 ثانية) تكشف تأثيراً مستداماً',
      'تتبّع نسبة اتجاهك عبر الوقت لترى التقدم'
    ]
  }
};

let lastTipIndex = {};

function getRandomTip(app) {
  const tips = TIPS[app]?.[currentLang] || TIPS[app]?.en || [];
  if (!tips.length) return '';
  if (!lastTipIndex[app]) lastTipIndex[app] = -1;
  let idx;
  do {
    idx = Math.floor(Math.random() * tips.length);
  } while (idx === lastTipIndex[app] && tips.length > 1);
  lastTipIndex[app] = idx;
  return tips[idx];
}

function highlightField(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.add('input-error');
    el.focus();
  }
}

function clearHighlight(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('input-error');
}

function showTip(app) {
  const tip = getRandomTip(app);
  // Find the tip element inside the currently active screen
  const activeScreen = document.querySelector('.screen.active');
  const el = activeScreen ? activeScreen.querySelector('.tip-text') : document.querySelector('.tip-text');
  if (el) el.textContent = tip || t('loading-tip');
}

function refreshTip(app) {
  showTip(app);
}

// ─── Storage Helpers ──────────────────────────────────────
function loadData(key) {
  const st = detectStorage();
  if (st === 'local') { try { const v = localStorage.getItem(key); if (v) return JSON.parse(v); } catch(e) {} }
  if (st === 'session') { try { const v = sessionStorage.getItem(key); if (v) return JSON.parse(v); } catch(e) {} }
  return null;
}
function saveData(key, data) {
  const st = detectStorage();
  if (st === 'local') { try { localStorage.setItem(key, JSON.stringify(data)); return; } catch(e) {} }
  if (st === 'session') { try { sessionStorage.setItem(key, JSON.stringify(data)); return; } catch(e) {} }
  console.warn('saveData: no storage available for', key);
}

// ─── Backup: export / import all local data (v1.9.0) ──────
const BACKUP_APP_KEYS = [
  'rv_sessions', 'rv_history', 'partner_history', 'card_guess_history', 'card_session',
  'zener_session', 'zener_history', 'dial_history', 'dice_history', 'color_history',
  'pulse_history', 'mind_history', 'orb_history', 'journal_entries', 'dream_entries',
  'grounding_history', 'clair_assessment', 'clair_training_log'
];

function isAppStorageKey(key) {
  return key.indexOf('p101_') === 0 || key.indexOf('psychic101_') === 0 || BACKUP_APP_KEYS.indexOf(key) !== -1;
}

function _readRawValue(key) {
  let v = null;
  try { v = localStorage.getItem(key); } catch (e) {}
  if (v === null) { try { v = sessionStorage.getItem(key); } catch (e) {} }
  return v;
}

function exportBackup() {
  const out = { app: 'psychic101', version: APP_VERSION, exported: new Date().toISOString(), entries: {} };
  const seen = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && isAppStorageKey(key)) { seen[key] = true; out.entries[key] = _readRawValue(key); }
    }
  } catch (e) {}
  try {
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);
      if (key && isAppStorageKey(key) && !seen[key]) out.entries[key] = _readRawValue(key);
    }
  } catch (e) {}
  return out;
}

function downloadBackup() {
  const data = exportBackup();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'psychic101-backup-' + new Date().toISOString().slice(0, 10) + '.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function importBackupText(text) {
  let data;
  try { data = JSON.parse(text); } catch (e) { return { ok: false, error: 'invalid' }; }
  if (!data || data.app !== 'psychic101' || !data.entries || typeof data.entries !== 'object') {
    return { ok: false, error: 'invalid' };
  }
  let count = 0;
  for (const key of Object.keys(data.entries)) {
    if (!isAppStorageKey(key)) continue; // safety: never write foreign keys
    try { localStorage.setItem(key, String(data.entries[key])); count++; } catch (e) {}
  }
  return { ok: true, count };
}

// ─── Navigation ───────────────────────────────────────────
function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const screen = document.getElementById('screen-' + name);
  if (screen) screen.classList.add('active');
}
function goHome() {
  window.location.href = 'index.html?lang=' + getStoredLang();
}

// ─── Timer ────────────────────────────────────────────────
let timerInterval = null;
let timerStart = null;

function startTimer() {
  timerStart = Date.now();
  timerInterval = setInterval(updateTimer, 1000);
}
function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}
function getTimerSeconds() {
  return timerStart ? Math.floor((Date.now() - timerStart) / 1000) : 0;
}
function formatDuration(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}
function updateTimer() {
  const el = document.getElementById('timer');
  if (el) el.textContent = formatDuration(getTimerSeconds());
}

// ─── Utilities ────────────────────────────────────────────
function formatDate(ts) {
  return new Date(ts).toLocaleString();
}
function esc(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function generateCode() {
  return Array.from({length: 8}, () => randomInt(0, 9)).join('');
}

// ─── Modal ────────────────────────────────────────────────
function openModal(html) {
  document.getElementById('modal-content').innerHTML = html;
  document.getElementById('modal-overlay').classList.add('active');
}
function closeModal(e) {
  if (e && e.target !== e.currentTarget) return;
  document.getElementById('modal-overlay').classList.remove('active');
}

// ─── Streak Calculator ────────────────────────────────────
function calcStreak(dates) {
  if (!dates.length) return 0;
  const unique = [...new Set(dates.map(d => new Date(d).toDateString()))].sort().reverse();
  let streak = 0;
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  const start = unique[0] === today || unique[0] === yesterday ? 0 : -1;
  if (start === -1) return 0;
  for (let i = 0; i < unique.length; i++) {
    const expected = new Date(Date.now() - (start + i) * 86400000).toDateString();
    if (unique[i] === expected) streak++;
    else break;
  }
  return streak;
}

// ═══════════════════════════════════════════════════════════
// Phase 1 — Gamification & Engagement Utilities
// ═══════════════════════════════════════════════════════════

// ─── Confetti ─────────────────────────────────────────────
function spawnConfetti(count = 40) {
  const container = document.createElement('div');
  container.className = 'confetti-container';
  document.body.appendChild(container);
  const colors = ['#7b68ee','#9d8df1','#4ade80','#fbbf24','#f87171','#60a5fa','#f472b6','#fb923c'];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.setProperty('--dur', (1 + Math.random() * 1) + 's');
    piece.style.setProperty('--rot', (360 + Math.random() * 720) + 'deg');
    piece.style.animationDelay = (Math.random() * 0.4) + 's';
    container.appendChild(piece);
  }
  setTimeout(() => container.remove(), 2500);
}

// ─── Encouraging Miss Messages ───────────────────────────
const MISS_MESSAGES = {
  en: [
    'Interesting! Your intuition pointed elsewhere. Every attempt strengthens your signal. 🔮',
    'Not this time — but your psychic muscles are getting stronger! 💪',
    'Close! Your inner sense is developing. Keep going! ✨',
    'The signal was subtle this time. Trust the process — it grows with practice. 🌱',
    'Your intuition said something different. That\'s valuable data! Keep tracking. 📊',
    'No match this round, but your awareness is expanding. That\'s progress! 🌟',
  ],
  he: [
    'מעניין! האינטואיציה שלך הובילה לכיוון אחר. כל ניסיון מחזק את האות שלך. 🔮',
    'לא הפעם — אבל השרירים הפסיכיים שלך מתחזקים! 💪',
    'קרוב! החוש הפנימי שלך מתפתח. המשך! ✨',
    'האות היה עדין הפעם. אמין בתהליך — הוא גדל עם תרגול. 🌱',
    'האינטואיציה שלך אמרה משהו אחר. זו נתונים חשובים! המשך לעקוב. 📊',
    'אין התאמה בסיבוב הזה, אבל המודעות שלך מתרחבת. זו התקדמות! 🌟',
  ],
  ar: [
    'مثير للاهتمام! حدسك أشار إلى اتجاه آخر. كل محاولة تقوّي إشارتك. 🔮',
    'ليس هذه المرة — لكن قدراتك الخارقة تزداد قوة! 💪',
    'قريب جداً! حسّك الداخلي يتطور. واصل! ✨',
    'كانت الإشارة خافتة هذه المرة. ثق بالعملية — فهي تنمو مع التمرين. 🌱',
    'حدسك قال شيئاً مختلفاً. هذه بيانات قيّمة! واصل التتبع. 📊',
    'لا تطابق في هذه الجولة، لكن وعيك يتسع. هذا تقدم! 🌟',
  ]
};

function getMissMessage() {
  const msgs = MISS_MESSAGES[currentLang] || MISS_MESSAGES.en;
  return msgs[Math.floor(Math.random() * msgs.length)];
}

function getHitMessage() {
  const msgs = currentLang === 'he'
    ? ['🎯 פגיעה! החוש הפנימי שלך עובד!', '🌟 מצוין! האות חזק!', '🔮 קשר פסיכי! המשך כך!']
    : currentLang === 'ar'
    ? ['🎯 أصابة! حسّك الداخلي يعمل!', '🌟 ممتاز! إشارة قوية!', '🔮 اتصال روحي! واصل التمرين!']
    : ['🎯 Hit! Your inner sense is working!', '🌟 Excellent! Strong signal!', '🔮 Psychic connection! Keep it up!'];
  return msgs[Math.floor(Math.random() * msgs.length)];
}

function getNearMessage() {
  const msgs = currentLang === 'he'
    ? ['👀 קרוב! החוש שלך מתפתח', '✨ כמעט! המשך להתאמן', '🔮 כמעט פגיעה! האות מתחזק']
    : currentLang === 'ar'
    ? ['👀 قريب! حسّك يتطور', '✨ كدت تصيب! واصل التدريب', '🔮 كانت قريباً! الإشارة تزداد قوة']
    : ['👀 Close! Your sense is developing', '✨ Almost! Keep training', '🔮 Near miss! Signal strengthening'];
  return msgs[Math.floor(Math.random() * msgs.length)];
}

// ─── Streak System ────────────────────────────────────────
function getStreak() {
  const data = loadData('p101_streak');
  if (!data) return { current: 0, best: 0, lastDate: null };
  return data;
}

// ─── Streak Freezes (earned by practice, max 2) ───────────
const FREEZE_MAX = 2;

function getFreezeTokens() {
  try {
    const n = parseInt(localStorage.getItem('p101_streak_freezes') || '0', 10);
    return isNaN(n) ? 0 : Math.max(0, Math.min(FREEZE_MAX, n));
  } catch (e) { return 0; }
}

function setFreezeTokens(n) {
  try { localStorage.setItem('p101_streak_freezes', String(Math.max(0, Math.min(FREEZE_MAX, n)))); } catch (e) {}
}

// One freeze per 7 consecutive practice days (milestone-guarded)
function earnStreakFreeze(streakCount) {
  if (!streakCount || streakCount % 7 !== 0) return false;
  let milestone = 0;
  try { milestone = parseInt(localStorage.getItem('p101_freeze_milestone') || '0', 10) || 0; } catch (e) {}
  if (milestone >= streakCount) return false;
  try { localStorage.setItem('p101_freeze_milestone', String(streakCount)); } catch (e) {}
  if (getFreezeTokens() >= FREEZE_MAX) return false;
  setFreezeTokens(getFreezeTokens() + 1);
  return true;
}

// Is the current streak still alive (practiced today or yesterday)?
function isStreakAlive(s) {
  if (!s || !s.lastDate) return false;
  const today = new Date().toISOString().slice(0, 10);
  if (s.lastDate === today) return true;
  const y = new Date(Date.now() - 86400000);
  return s.lastDate === y.toISOString().slice(0, 10);
}

// ─── Comeback Challenge (after a 3+ day streak breaks) ────
function getComeback() {
  try {
    const c = JSON.parse(localStorage.getItem('p101_comeback') || 'null');
    return (c && typeof c === 'object') ? c : null;
  } catch (e) { return null; }
}

function startComeback(dateStr, streakLen) {
  saveData('p101_comeback', { brokeOn: dateStr, streak: streakLen, target: 3, days: [], done: false });
}

function updateComebackProgress() {
  const c = getComeback();
  if (!c || c.done) return;
  const today = new Date().toISOString().slice(0, 10);
  const broke = new Date(c.brokeOn);
  const now = new Date(today);
  if (!isNaN(broke) && Math.round((now - broke) / 86400000) > 14) {
    try { localStorage.removeItem('p101_comeback'); } catch (e) {} // expired
    return;
  }
  if (!Array.isArray(c.days)) c.days = [];
  if (!c.days.includes(today)) c.days.push(today);
  const target = c.target || 3;
  if (c.days.length >= target) {
    c.done = true;
    if (getFreezeTokens() < FREEZE_MAX) setFreezeTokens(getFreezeTokens() + 1);
    addXp(30, 'comeback');
  }
  saveData('p101_comeback', c);
}

function updateStreak() {
  const today = new Date().toISOString().slice(0, 10);
  let data = loadData('p101_streak') || { current: 0, best: 0, lastDate: null };

  if (data.lastDate === today) return data; // already practiced today

  if (data.lastDate) {
    const lastDate = new Date(data.lastDate);
    const todayDate = new Date(today);
    const diffDays = Math.round((todayDate - lastDate) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      data.current++;
    } else if (diffDays > 1) {
      const missed = diffDays - 1;
      const tokens = getFreezeTokens();
      if (missed > 0 && tokens >= missed) {
        // Streak freeze covers every missed day — the streak survives
        setFreezeTokens(tokens - missed);
      } else {
        // Streak breaks — remember it for the comeback challenge
        const ended = Math.max(data.current, data.best || 0);
        if (ended >= 3) startComeback(today, ended);
        data.current = 1; // reset or start new
      }
    }
  } else {
    data.current = 1;
  }

  data.lastDate = today;
  data.best = Math.max(data.best, data.current);
  saveData('p101_streak', data);
  earnStreakFreeze(data.current);
  updateComebackProgress();
  return data;
}

function renderStreak(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const data = getStreak();
  if (data.current < 1) {
    el.innerHTML = `<span style="font-size:0.8rem;color:var(--text-dim)">${t('streak-start') || 'Start practicing to build a streak!'}</span>`;
    return;
  }
  const flames = '🔥'.repeat(Math.min(data.current, 5));
  el.innerHTML = `
    <div class="streak-display">
      <span class="streak-flame">${flames}</span>
      <span class="streak-count">${data.current}</span>
      <span class="streak-label">${t('streak-days') || 'day streak'}</span>
    </div>`;
}

// ─── Daily Challenge ──────────────────────────────────────
const DAILY_CHALLENGES = {
  en: [
    { icon: '🎯', text: 'Roll the Intuition Dice 5 times', app: 'dial-trainer.html', key: 'challenge-mon' },
    { icon: '📓', text: 'Log a dream or synchronicity', app: 'journal.html', key: 'challenge-tue' },
    { icon: '🃏', text: 'Try the Card Guessing test', app: 'card-guess.html', key: 'challenge-wed' },
    { icon: '🌳', text: 'Complete a grounding session', app: 'grounding.html', key: 'challenge-thu' },
    { icon: '🧠', text: 'Try the Zener Symbol test — 10 rounds', app: 'zener.html', key: 'challenge-fri' },
    { icon: '🔮', text: 'Do a Remote Viewing session', app: 'rv-trainer.html', key: 'challenge-sat' },
    { icon: '📊', text: 'Review your Signal Line Analyzer', app: 'analyzer.html', key: 'challenge-sun' },
  ],
  he: [
    { icon: '🎯', text: 'התחל סשן במאמן המחוג', app: 'dial-trainer.html', key: 'challenge-mon' },
    { icon: '📓', text: 'רשום חלום או סינכרוניות', app: 'journal.html', key: 'challenge-tue' },
    { icon: '🃏', text: 'נסה את ניחוש הקלפים', app: 'card-guess.html', key: 'challenge-wed' },
    { icon: '🌳', text: 'השלם סשן עיגון', app: 'grounding.html', key: 'challenge-thu' },
    { icon: '🧠', text: 'נסה את סמלי זנר — 10 סיבובים', app: 'zener.html', key: 'challenge-fri' },
    { icon: '🔮', text: 'עשה סשן ראייה מרחוק', app: 'rv-trainer.html', key: 'challenge-sat' },
    { icon: '📊', text: 'סקור את מנתח קו האות', app: 'analyzer.html', key: 'challenge-sun' },
  ],
  ar: [
    { icon: '🎯', text: 'ارمِ نرد الحدس 5 مرات', app: 'dial-trainer.html', key: 'challenge-mon' },
    { icon: '📓', text: 'سجّل حلماً أو تزامناً ذا مغزى', app: 'journal.html', key: 'challenge-tue' },
    { icon: '🃏', text: 'جرّب اختبار تخمين الأوراق', app: 'card-guess.html', key: 'challenge-wed' },
    { icon: '🌳', text: 'أكمل جلسة تأريض', app: 'grounding.html', key: 'challenge-thu' },
    { icon: '🧠', text: 'جرّب اختبار رموز زنر — 10 جولات', app: 'zener.html', key: 'challenge-fri' },
    { icon: '🔮', text: 'نفّذ جلسة رؤية عن بُعد', app: 'rv-trainer.html', key: 'challenge-sat' },
    { icon: '📊', text: 'راجع محلل خط الإشارة', app: 'analyzer.html', key: 'challenge-sun' },
  ]
};

function getDailyChallenge() {
  const day = new Date().getDay(); // 0=Sun ... 6=Sat
  const challenges = DAILY_CHALLENGES[currentLang] || DAILY_CHALLENGES.en;
  return challenges[day];
}

function isChallengeDismissed() {
  const dismissed = loadData('p101_challenge_dismissed') || {};
  const today = new Date().toISOString().slice(0, 10);
  return dismissed.date === today;
}

function dismissChallenge() {
  saveData('p101_challenge_dismissed', { date: new Date().toISOString().slice(0, 10) });
}

function renderDailyChallenge(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (isChallengeDismissed()) { el.innerHTML = ''; return; }
  const challenge = getDailyChallenge();
  el.innerHTML = `
    <div class="challenge-banner">
      <span class="challenge-icon">${challenge.icon}</span>
      <span class="challenge-text"><strong>${t('challenge-title') || 'Today\'s Challenge'}:</strong> ${challenge.text}</span>
      <button class="challenge-dismiss" onclick="dismissChallengeBanner(this)">✕</button>
    </div>`;
}

function dismissChallengeBanner(btn) {
  dismissChallenge();
  const banner = btn.closest('.challenge-banner') || btn.parentElement;
  if (banner) banner.parentElement.innerHTML = '';
}

// ─── Time-of-Day Prompts ─────────────────────────────────
const TIME_PROMPTS = {
  en: [
    { min: 5, max: 10, icon: '🌅', text: 'Good morning! Did you dream last night? ', link: 'dream-tracker.html', linkText: 'Log it →' },
    { min: 10, max: 14, icon: '☀️', text: 'Morning intuition check! ', link: 'zener.html', linkText: 'Try the Zener test →' },
    { min: 14, max: 18, icon: '😴', text: 'Afternoon slump? ', link: 'grounding.html', linkText: 'Try a grounding session →' },
    { min: 18, max: 22, icon: '🌙', text: 'Peak psychic hours! ', link: 'rv-trainer.html', linkText: 'Try Remote Viewing →' },
    { min: 22, max: 5, icon: '📓', text: 'Evening reflection. ', link: 'journal.html', linkText: 'Journal your impressions →' },
  ],
  he: [
    { min: 5, max: 10, icon: '🌅', text: 'בוקר טוב! חלמת הלילה? ', link: 'dream-tracker.html', linkText: 'רשום את זה →' },
    { min: 10, max: 14, icon: '☀️', text: 'בדיקת אינטואיציה בוקר! ', link: 'zener.html', linkText: 'נסה את מבחן זנר →' },
    { min: 14, max: 18, icon: '😴', text: 'נפילה אחר הצהריים? ', link: 'grounding.html', linkText: 'נסה סשן עיגון →' },
    { min: 18, max: 22, icon: '🌙', text: 'שעות שיא פסיכיות! ', link: 'rv-trainer.html', linkText: 'נסה ראייה מרחוק →' },
    { min: 22, max: 5, icon: '📓', text: 'הרהור ערב. ', link: 'journal.html', linkText: 'רשום את הרושמים שלך →' },
  ],
  ar: [
    { min: 5, max: 10, icon: '🌅', text: 'صباح الخير! هل حلمت بالأمس؟ ', link: 'dream-tracker.html', linkText: 'سجّله →' },
    { min: 10, max: 14, icon: '☀️', text: 'فحص الحدس الصباحي! ', link: 'zener.html', linkText: 'جرّب اختبار زنر →' },
    { min: 14, max: 18, icon: '😴', text: 'خمول بعد الظهر؟ ', link: 'grounding.html', linkText: 'جرّب جلسة تأريض →' },
    { min: 18, max: 22, icon: '🌙', text: 'ساعات الذروة النفسية! ', link: 'rv-trainer.html', linkText: 'جرّب الرؤية عن بُعد →' },
    { min: 22, max: 5, icon: '📓', text: 'تأمل مسائي. ', link: 'journal.html', linkText: 'دوّن انطباعاتك →' },
  ]
};

function getTimePrompt() {
  const hour = new Date().getHours();
  const prompts = TIME_PROMPTS[currentLang] || TIME_PROMPTS.en;
  for (const p of prompts) {
    if (p.min < p.max) {
      if (hour >= p.min && hour < p.max) return p;
    } else {
      // wraps midnight (22-5)
      if (hour >= p.min || hour < p.max) return p;
    }
  }
  return prompts[0];
}

function renderTimePrompt(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const prompt = getTimePrompt();
  el.innerHTML = `
    <div class="time-prompt">
      <span class="time-prompt-icon">${prompt.icon}</span>
      <span class="time-prompt-text">${prompt.text}<a href="${prompt.link}">${prompt.linkText}</a></span>
    </div>`;
}

// ─── "Did You Know?" Facts ───────────────────────────────
const FUN_FACTS = {
  en: [
    'The US government ran a remote viewing program called Stargate from 1970-1995.',
    'Stanford researcher Robert Thorwald documented hundreds of verified RV sessions.',
    'AI cannot remote view — tested in 2026, all 5 major AIs failed completely.',
    'Emotional intelligence correlates with RV accuracy (PMC10275521).',
    'The 12 Principles of Remote Viewing were signed by Puthoff, Targ, Atwater, and others.',
    'Princeton\'s PEAR Lab ran 80,000+ ESP experiments over 25 years.',
    'Nobel laureate William Fowler called remote viewing "a real phenomenon".',
    'The Monroe Institute uses Hemi-Sync to alter brainwave states for exploration.',
    'Ancient Vedic texts describe "divya drishti" — divine sight — as a trainable ability.',
    'The IRVA now operates a formal research unit with CRVREG certification.',
    'Some RVers report "bilocating" — feeling present in two places at once.',
    'UAP investigators are re-examining Pat Price\'s 1973 RV papers on extraterrestrials.',
  ],
  he: [
    'ממשלת ארה"ב הפעילה תוכנית ראייה מרחוק בשם סטרגייט מ-1970 עד 1995.',
    'חוקר סטנפורד רוברט תורוולד תיעד מאות סשני RV מאומתים.',
    'בינה מלאכותית לא יכולה לראות מרחוק — נבדק ב-2026, כל 5 הבינות המובילות נכשלו.',
    'אינטליגנציה רגשית מתואמת עם דיוק RV (PMC10275521).',
    '12 העקרונות של ראייה מרחוק חוממו על ידי פוטוף, טארג, אטווור ואחרים.',
    'מעבדת PEAR של פרינסטון ביצעה יותר מ-80,000 ניסויי ESP לאורך 25 שנים.',
    'זוכה פרס נובל ויליאם פאולר כינה ראייה מרחוק "תופעה אמיתית".',
    'מכון מונרו משתמש ב-Hemi-Sync לשנות מצבי גלי מוח לחקר תודעה.',
    'מסמכים ודיים עתיקים מתארים "divya drishti" — ראייה אלוהית — כיכולת ניתנת לאימון.',
    'ה-IRVA מפעיל כעת יחידת מחקר רשמית עם תעודת CRVREG.',
    'חלק מצופי המרחוק מדווחים על "בילוקציה" — תחושת נוכחות בשני מקומות בו זמנית.',
    'חוקרי UAP סוקרים מחדש את מאמרי 1973 של פט פרייס על חייזרים.',
  ],
  ar: [
    'أدارت الحكومة الأمريكية برنامجاً للرؤية عن بُعد باسم ستارغيت من 1970 إلى 1995.',
    'وثّق باحث من ستانفورد يُدعى روبرت ثوروالد مئات جلسات RV الموثقة.',
    'الذكاء الاصطناعي لا يستطيع الرؤية عن بُعد — اختُبر في 2026، وفشلت جميع الذكاءات الاصطناعية الخمسة الكبرى تماماً.',
    'الذكاء العاطفي يرتبط بدقة RV (PMC10275521).',
    'وقّع على المبادئ الـ12 للرؤية عن بُعد بوتشوف وتارغ وأتواتر وآخرون.',
    'أجرت مختبرات PEAR في برينستون أكثر من 80,000 تجربة ESP على مدى 25 عاماً.',
    'وصف الحائز على جائزة نوبل ويليام فاولر الرؤية عن بُعد بأنها "ظاهرة حقيقية".',
    'يستخدم معهد مونرو تقنية Hemi-Sync لتغيير حالات الأمواج الدماغية للاستكشاف.',
    'تصف النصوص الفيدية القديمة "divya drishti" — الرؤية الإلهية — كقدرة قابلة للتدريب.',
    'تدير IRVA الآن وحدة بحثية رسمية مع شهادة CRVREG.',
    'يُبلغ بعض ممارسي RV عن "الحضور المزدوج" — الإحساس بالوجود في مكانين في آن واحد.',
    'يعيد محققو UAP فحص أوراق بات برايس لعام 1973 حول كائنات من خارج الأرض.',
  ]
};

function getDailyFact() {
  const facts = FUN_FACTS[currentLang] || FUN_FACTS.en;
  // Rotate based on day of year so it changes daily but is consistent
  const start = new Date(new Date().getFullYear(), 0, 0);
  const dayOfYear = Math.floor((Date.now() - start) / 86400000);
  return facts[dayOfYear % facts.length];
}

function renderFunFact(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = `
    <div class="fact-banner">
      <span class="tip-icon">💡</span>
      <span class="tip-text">${t('fact-title') || 'Did you know?'} ${getDailyFact()}</span>
    </div>`;
}

// ─── Language Selector HTML ───────────────────────────────
function langSelectorHTML() {
  // Always re-read in case it changed from another page
  currentLang = getStoredLang() || 'en';
  return `<div class="lang-selector">
    <span class="lang-label">${t('lang-label')}</span>
    <button class="lang-btn ${currentLang === 'en' ? 'active' : ''}" onclick="setLang('en')">EN</button>
    <button class="lang-btn ${currentLang === 'he' ? 'active' : ''}" onclick="setLang('he')">HE</button>
    <button class="lang-btn ${currentLang === 'ar' ? 'active' : ''}" onclick="setLang('ar')">AR</button>
  </div>`;
}

// ─── XP / Level System ────────────────────────────────────
// XP is earned through practice. Levels unlock at thresholds.
const LEVEL_THRESHOLDS = [0, 100, 250, 500, 1000, 2000, 3500, 6000, 10000, 15000, 25000];
const LEVEL_NAMES = [
  'Awakening', 'Seeker', 'Explorer', 'Channeler', 'Perceiver',
  'Seer', 'Visionary', 'Adept', 'Master', 'Sage', 'Enlightened'
];

function getXp() {
  try { return JSON.parse(localStorage.getItem('p101_xp') || '{total:0,history:[]}'); } catch { return {total:0,history:[]}; }
}

function addXp(amount, source) {
  let xp = getXp();
  xp.total += amount;
  if (source) xp.history.push({amount, source, date: Date.now()});
  // Keep history to last 500 entries
  if (xp.history.length > 500) xp.history = xp.history.slice(-500);
  localStorage.setItem('p101_xp', JSON.stringify(xp));
  return xp;
}

function getLevel() {
  const xp = getXp();
  let level = 0;
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp.total >= LEVEL_THRESHOLDS[i]) { level = i; break; }
  }
  const currentThreshold = LEVEL_THRESHOLDS[level];
  const nextThreshold = LEVEL_THRESHOLDS[level + 1] || LEVEL_THRESHOLDS[level] * 2;
  const progress = nextThreshold > currentThreshold
    ? Math.round(((xp.total - currentThreshold) / (nextThreshold - currentThreshold)) * 100)
    : 100;
  return { level, name: LEVEL_NAMES[level] || LEVEL_NAMES[LEVEL_NAMES.length - 1], xp: xp.total, progress, nextThreshold };
}

// ─── Badge System ─────────────────────────────────────────
const BADGES = [
  { id: 'first-session', name: 'First Step', desc: 'Complete your first session', icon: '🌱', xp: 10 },
  { id: 'streak-3', name: 'Getting Started', desc: '3-day practice streak', icon: '🔥', xp: 25 },
  { id: 'streak-7', name: 'Week Warrior', desc: '7-day practice streak', icon: '⚡', xp: 50 },
  { id: 'streak-30', name: 'Monthly Master', desc: '30-day practice streak', icon: '🌟', xp: 150 },
  { id: 'rv-10', name: 'RV Explorer', desc: 'Complete 10 RV sessions', icon: '👁️', xp: 50 },
  { id: 'rv-50', name: 'RV Veteran', desc: 'Complete 50 RV sessions', icon: '🔮', xp: 150 },
  { id: 'zener-10', name: 'Zener Novice', desc: 'Complete 10 Zener rounds', icon: '🃏', xp: 25 },
  { id: 'zener-50', name: 'Zener Pro', desc: 'Complete 50 Zener rounds', icon: '🎴', xp: 75 },
  { id: 'journal-5', name: 'Dream Journaler', desc: 'Log 5 journal entries', icon: '📖', xp: 25 },
  { id: 'dream-5', name: 'Dream Catcher', desc: 'Log 5 dreams', icon: '💤', xp: 25 },
  { id: 'clair-complete', name: 'Self Aware', desc: 'Complete the Clairvoyance ID assessment', icon: '🧬', xp: 50 },
  { id: 'grounding-10', name: 'Grounded', desc: 'Complete 10 grounding sessions', icon: '🌍', xp: 50 },
  { id: 'all-apps', name: 'Explorer', desc: 'Try all apps at least once', icon: '🗺️', xp: 100 },
  { id: 'dice-10', name: 'Dice Roller', desc: 'Roll the dice 10 times', icon: '🎲', xp: 25 },
  { id: 'color-10', name: 'Color Seer', desc: 'Complete 10 Color Sense rounds', icon: '🎨', xp: 25 },
  { id: 'mind-10', name: 'Mind Reader', desc: 'Complete 10 Mind Reader rounds', icon: '🧠', xp: 25 },
  { id: 'orb-60', name: 'Zen Master', desc: 'Reach 60 seconds of focus in Focus Orb', icon: '🧘', xp: 50 },
  { id: 'pulse-10', name: 'Energy Sensitive', desc: 'Complete 10 Energy Pulse rounds', icon: '⚡', xp: 25 },
  { id: 'xp-1000', name: 'Thousand Points', desc: 'Earn 1000 XP', icon: '💎', xp: 0 },
  { id: 'level-5', name: 'Perceiver', desc: 'Reach level 5', icon: '✨', xp: 0 },
];

function getBadges() {
  try { return JSON.parse(localStorage.getItem('p101_badges') || '[]'); } catch { return []; }
}

function unlockBadge(id) {
  let badges = getBadges();
  if (badges.includes(id)) return false;
  badges.push(id);
  localStorage.setItem('p101_badges', JSON.stringify(badges));
  const badge = BADGES.find(b => b.id === id);
  if (badge && badge.xp > 0) addXp(badge.xp, 'badge-' + id);
  return true;
}

function checkBadges() {
  // Check all badge conditions and unlock any that qualify
  const streak = getStreak();
  if (streak.current >= 3) unlockBadge('streak-3');
  if (streak.current >= 7) unlockBadge('streak-7');
  if (streak.current >= 30) unlockBadge('streak-30');

  const xp = getXp();
  if (xp.total >= 1000) unlockBadge('xp-1000');
  const level = getLevel();
  if (level.level >= 5) unlockBadge('level-5');

  // App-specific checks (called from individual apps)
  // These are checked via checkAppBadge() helper
}

function checkAppBadge(app, count) {
  switch(app) {
    case 'rv': if (count >= 10) unlockBadge('rv-10'); if (count >= 50) unlockBadge('rv-50'); break;
    case 'zener': if (count >= 10) unlockBadge('zener-10'); if (count >= 50) unlockBadge('zener-50'); break;
    case 'journal': if (count >= 5) unlockBadge('journal-5'); break;
    case 'dream': if (count >= 5) unlockBadge('dream-5'); break;
    case 'grounding': if (count >= 10) unlockBadge('grounding-10'); break;
    case 'dice': if (count >= 10) unlockBadge('dice-10'); break;
    case 'color': if (count >= 10) unlockBadge('color-10'); break;
    case 'mind': if (count >= 10) unlockBadge('mind-10'); break;
    case 'pulse': if (count >= 10) unlockBadge('pulse-10'); break;
  }
  // First session check
  if (!getBadges().includes('first-session')) {
    unlockBadge('first-session');
  }
}

// Track which apps have been tried
function markAppTried(app) {
  try {
    let tried = JSON.parse(localStorage.getItem('p101_apps_tried') || '[]');
    if (!tried.includes(app)) {
      tried.push(app);
      localStorage.setItem('p101_apps_tried', JSON.stringify(tried));
    }
    // Record last-played timestamp for hub app-card status (v1.11.0)
    try {
      let last = JSON.parse(localStorage.getItem('p101_app_last') || '{}');
      last[app] = Date.now();
      localStorage.setItem('p101_app_last', JSON.stringify(last));
    } catch (e) {}
    // Check if all apps tried
    const allApps = ['rv-trainer', 'random-viewer', 'zener', 'card-guess', 'dial-trainer', 'partner', 'journal', 'dream-tracker', 'grounding', 'clair-id', 'intuition-dice', 'color-sense', 'mind-reader', 'focus-orb', 'energy-pulse'];
    if (tried.filter(a => allApps.includes(a)).length >= allApps.length) {
      unlockBadge('all-apps');
    }
  } catch(e) {}
}

// ─── Profile / Stats ──────────────────────────────────────
function getProfile() {
  try { return JSON.parse(localStorage.getItem('p101_profile') || '{}'); } catch { return {}; }
}

function updateProfile(app, data) {
  let profile = getProfile();
  if (!profile[app]) profile[app] = {sessions: 0, total: 0, hits: 0, lastSession: null};
  profile[app].sessions++;
  if (data.total) profile[app].total += data.total;
  if (data.hits) profile[app].hits += data.hits;
  profile[app].lastSession = Date.now();
  localStorage.setItem('p101_profile', JSON.stringify(profile));
  return profile;
}

// ─── Weekly Report ────────────────────────────────────────
function getWeeklyReport() {
  const now = Date.now();
  const weekAgo = now - (7 * 24 * 60 * 60 * 1000);
  const xp = getXp();
  const weekXp = xp.history.filter(h => h.date >= weekAgo).reduce((s, h) => s + h.amount, 0);
  const streak = getStreak();
  const level = getLevel();
  const badges = getBadges();
  const profile = getProfile();
  const totalSessions = Object.values(profile).reduce((s, a) => s + (a.sessions || 0), 0);
  const weekSessions = Object.values(profile).reduce((s, a) => s + (a.lastSession && a.lastSession >= weekAgo ? 1 : 0), 0);

  return { weekXp, totalSessions, weekSessions, streak, level, badgesCount: badges.length, totalBadges: BADGES.length };
}

// ─── Weekly Recap ("Wrapped"-style, v1.9.0) ───────────────
const RECAP_SOURCE_META = {
  'card-guess': { icon: '🃏', key: 'card-title' },
  'zener': { icon: '⭕', key: 'zener-title' },
  'rv-trainer': { icon: '🔮', key: 'rv-trainer-title' },
  'random-viewer': { icon: '🌍', key: 'random-viewer-title' },
  'partner': { icon: '👥', key: 'partner-title' },
  'clair-id': { icon: '👁', key: 'clair-title' },
  'clair-id-training': { icon: '👁', key: 'clair-title' },
  'dial-trainer': { icon: '🎯', key: 'dial-title' },
  'intuition-dice': { icon: '🎲', key: 'dice-title' },
  'color-sense': { icon: '🎨', key: 'color-title' },
  'mind-reader': { icon: '🧠', key: 'mind-title' },
  'focus-orb': { icon: '🔵', key: 'orb-title' },
  'energy-pulse': { icon: '⚡', key: 'pulse-title' },
  'dream-catcher': { icon: '🌙', key: 'catcher-title' },
  'telepathy-game': { icon: '📡', key: 'tele-title' },
  'journal': { icon: '📓', key: 'journal-title' },
  'dream-tracker': { icon: '🌙', key: 'dream-title' },
  'grounding': { icon: '🌳', key: 'grounding-title' }
};

function getWeekRecap() {
  const xp = getXp();
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const recent = (xp.history || []).filter(h => h && h.date >= weekAgo && h.source && String(h.source).indexOf('badge-') !== 0);
  const daySet = {};
  const bySource = {};
  let dayCount = 0;
  for (const h of recent) {
    const d = new Date(h.date).toISOString().slice(0, 10);
    if (!daySet[d]) { daySet[d] = true; dayCount++; }
    bySource[h.source] = (bySource[h.source] || 0) + 1;
  }
  let topSource = null, topCount = 0;
  for (const src of Object.keys(bySource)) {
    if (bySource[src] > topCount) { topCount = bySource[src]; topSource = src; }
  }
  const report = getWeeklyReport();
  const streak = getStreak();
  return {
    daysPracticed: dayCount,
    weekXp: report.weekXp,
    weekSessions: report.weekSessions,
    topSource,
    streak,
    streakAlive: isStreakAlive(streak),
    freezes: getFreezeTokens(),
    level: report.level
  };
}

// ─── Session Scoring ────────────────────────────────────────
// Calculate a numerical score for a session based on trial results
function calculateSessionScore(trials, appType, sessionStreak = 0) {
  if (!trials || !trials.length) return 0;

  const total = trials.length;
  // For card-guess: correct = 'exact' result; for dice/zener: correct = true boolean
  const correct = trials.filter(t => t.correct === true || t.result === 'exact').length;
  const accuracy = (correct / total) * 100;

  // Base points: 1 per trial
  let score = total;

  // Correct hit: +9 per correct (total 10 per correct including base)
  score += correct * 9;

  // Additional points for same-suit/same-color in card-guess
  if (appType === 'card-guess') {
    const sameSuit = trials.filter(t => t.result === 'same-suit').length;
    const sameColor = trials.filter(t => t.result === 'same-color').length;
    score += sameSuit * 3;
    score += sameColor * 2;
  }

  // Over-chance bonus: +20 if accuracy exceeds chance by 5%+
  const chanceRate = appType === 'zener' ? 20 : appType === 'card-guess' ? 25 : 17;
  if (accuracy > chanceRate + 5) score += 20;

  // Perfect session bonus
  if (correct === total && total > 0) score += 50;

  // Streak bonus
  score += sessionStreak * 2;

  return score;
}

// ─── Onboarding / Welcome Flow ────────────────────────────
function hasSeenOnboarding() {
  return localStorage.getItem('p101_onboarded') === 'true';
}

function completeOnboarding() {
  localStorage.setItem('p101_onboarded', 'true');
}

function renderOnboarding() {
  if (hasSeenOnboarding()) return;
  const container = document.getElementById('onboarding-overlay');
  if (!container) return;

  const t = window.t || ((k) => k);
  container.innerHTML = `
    <div class="onboarding-modal">
      <button class="onboard-close btn-sm" aria-label="${t('onboard-close') || 'Close onboarding'}">✕</button>
      <div class="onboarding-content">
        <h2>${t('onboard-title') || '🔮 Welcome to Psychic101'}</h2>
        <p>${t('onboard-desc') || 'Your journey into psychic exploration starts here. Here\'s how to get the most out of this experience:'}</p>
        <div class="onboard-steps">
          <div class="onboard-step">
            <span class="step-icon" aria-hidden="true">🎯</span>
            <span>${t('onboard-step1') || 'Start with the apps that interest you most'}</span>
          </div>
          <div class="onboard-step">
            <span class="step-icon" aria-hidden="true">📅</span>
            <span>${t('onboard-step2') || 'Practice a little every day — consistency is key'}</span>
          </div>
          <div class="onboard-step">
            <span class="step-icon" aria-hidden="true">📖</span>
            <span>${t('onboard-step3') || 'Journal your experiences to track your growth'}</span>
          </div>
          <div class="onboard-step">
            <span class="step-icon" aria-hidden="true">🏆</span>
            <span>${t('onboard-step4') || 'Earn badges and XP as you explore'}</span>
          </div>
        </div>
        <button class="btn-primary" onclick="document.getElementById('onboarding-overlay').remove(); completeOnboarding();">${t('onboard-start') || 'Let\'s Begin!'}</button>
      </div>
    </div>`;
}

// ─── Render Level / XP Bar ────────────────────────────────
function renderLevelBar(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const level = getLevel();
  const t = window.t || ((k) => k);
  el.innerHTML = `
    <div class="level-bar">
      <div class="level-info">
        <span class="level-name">${level.name}</span>
        <span class="level-num">Lv. ${level.level + 1}</span>
      </div>
      <div class="xp-bar">
        <div class="xp-fill" style="width:${level.progress}%"></div>
      </div>
      <div class="xp-text">${level.xp} / ${level.nextThreshold} XP</div>
    </div>`;
}

// ─── Render Badges Grid ───────────────────────────────────
function renderBadges(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const unlocked = getBadges();
  const t = window.t || ((k) => k);
  const unlockedCount = unlocked.length;
  const totalCount = BADGES.length;

  el.innerHTML = `
    <div class="badges-header">
      <span>${t('badges-title') || '🏆 Badges'}</span>
      <span class="badges-count">${unlockedCount} / ${totalCount}</span>
    </div>
    <div class="badges-grid">
      ${BADGES.map(badge => {
        const isUnlocked = unlocked.includes(badge.id);
        return `
          <div class="badge-item ${isUnlocked ? 'unlocked' : 'locked'}" title="${badge.desc}">
            <span class="badge-icon">${badge.icon}</span>
            <span class="badge-name">${badge.name}</span>
            ${isUnlocked ? '' : '<span class="badge-lock">🔒</span>'}
          </div>`;
      }).join('')}
    </div>`;
}

// ─── Phase 4: Sound Effects ───────────────────────────────
let soundEnabled = localStorage.getItem('p101_sound') !== 'off';

function toggleSound() {
  soundEnabled = !soundEnabled;
  localStorage.setItem('p101_sound', soundEnabled ? 'on' : 'off');
}

function playSound(type) {
  if (!soundEnabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    gain.gain.value = 0.08;
    if (type === 'hit') {
      osc.frequency.value = 523;
      osc.type = 'sine';
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.3);
      // Second tone for chord
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.connect(gain2); gain2.connect(ctx.destination);
      gain2.gain.value = 0.06;
      osc2.frequency.value = 659;
      osc2.type = 'sine';
      gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc2.start(ctx.currentTime + 0.05);
      osc2.stop(ctx.currentTime + 0.4);
    } else if (type === 'miss') {
      osc.frequency.value = 220;
      osc.type = 'sine';
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.4);
    } else if (type === 'near') {
      osc.frequency.value = 330;
      osc.type = 'triangle';
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.25);
    } else if (type === 'badge') {
      osc.frequency.value = 440;
      osc.type = 'sine';
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.6);
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.connect(gain2); gain2.connect(ctx.destination);
      gain2.gain.value = 0.05;
      osc2.frequency.value = 554;
      osc2.type = 'sine';
      gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.7);
      osc2.start(ctx.currentTime + 0.15);
      osc2.stop(ctx.currentTime + 0.85);
    } else if (type === 'click') {
      osc.frequency.value = 800;
      osc.type = 'sine';
      gain.gain.value = 0.03;
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.05);
    }
  } catch(e) { /* Audio not supported */ }
}

// ─── Phase 4: Shareable Results ───────────────────────────
function shareResult(text, url) {
  const btn = document.querySelector('[data-share-btn]');
  const originalLabel = btn ? btn.textContent : '';
  const flash = (msgKey) => {
    if (!btn) return;
    const tf = window.t || ((k) => k);
    btn.textContent = tf(msgKey);
    setTimeout(() => { btn.textContent = originalLabel || tf('share-copy') || 'Copy to Clipboard'; }, 2000);
  };
  // Native share sheet (mobile) — includes the URL when provided
  if (navigator.share) {
    const payload = { title: 'Psychic101', text };
    if (url) payload.url = url;
    navigator.share(payload).catch(() => {}); // user cancelled — no feedback needed
    return;
  }
  // Fallback: copy the shareable link (or text) to clipboard
  const toCopy = url || text;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(toCopy).then(() => flash('share-copied'));
  }
}

function generateShareText(app, result) {
  const base = window.location.origin;
  return `${result}\n\n🔮 Psychic101 — ${app}\n${base}`;
}

// ─── Challenge Links: share a score, friends try to beat it ─
function buildChallengeUrl(score, total) {
  const p = new URLSearchParams();
  p.set('beat', score + '-' + total);
  p.set('d', new Date().toISOString().slice(0, 10));
  // Keep the ?lang= preference in the shared link
  const lang = currentLang;
  if (lang && lang !== 'en') p.set('lang', lang);
  return window.location.origin + window.location.pathname + '?' + p.toString();
}

function showChallengeBanner() {
  const p = new URLSearchParams(window.location.search);
  const beat = p.get('beat');
  if (!beat || document.getElementById('challenge-banner')) return;
  const [score, total] = beat.split('-');
  if (!score || !total || isNaN(score) || isNaN(total)) return;
  let dateStr = '';
  if (p.get('d')) {
    const dt = new Date(p.get('d') + 'T00:00:00');
    if (!isNaN(dt.getTime())) dateStr = dt.toLocaleDateString();
  }
  const banner = document.createElement('div');
  banner.id = 'challenge-banner';
  banner.innerHTML = `<span class="challenge-text">🏆 <strong>${t('beat-challenge')}</strong> ${score}/${total}${dateStr ? ' · ' + dateStr : ''}</span>` +
    `<button class="challenge-cta" onclick="typeof window.startSession === 'function' && window.startSession()">${t('challenge-beat')}</button>` +
    `<button class="challenge-close" onclick="this.parentElement.remove()" aria-label="${t('close')}">✕</button>`;
  const main = document.querySelector('main');
  if (main) main.insertBefore(banner, main.firstChild);
}

// ─── Animation helper: restart a CSS animation on an element ─
function retriggerAnimation(el) {
  el.style.animation = 'none';
  void el.offsetWidth;
  el.style.animation = '';
}

// ─── Phase 4: Card Flip Animation ─────────────────────────
function flipCard(element, revealContent) {
  element.style.transition = 'transform 0.6s';
  element.style.transform = 'rotateY(90deg)';
  setTimeout(() => {
    element.innerHTML = revealContent;
    element.style.transform = 'rotateY(0deg)';
  }, 300);
}

// ─── Phase 4: Progress Ring ───────────────────────────────
function renderProgressRing(containerId, progress, size = 60) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const r = (size - 8) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (progress / 100) * circ;
  el.innerHTML = `
    <svg width="${size}" height="${size}" style="display:block;margin:0 auto">
      <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--surface2)" stroke-width="4"/>
      <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--accent)" stroke-width="4"
        stroke-dasharray="${circ}" stroke-dashoffset="${offset}"
        stroke-linecap="round" transform="rotate(-90 ${size/2} ${size/2})"/>
    </svg>`;
}

// ─── Phase 4: Streak Flame Animation ──────────────────────
function renderStreakFlame(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const streak = getStreak();
  const s = getStreak();
  const flames = s.current >= 30 ? '🔥🔥🔥' : s.current >= 7 ? '🔥🔥' : s.current >= 1 ? '🔥' : '';
  el.innerHTML = flames ? `<span class="streak-flame">${flames}</span> <span class="streak-count">${s.current}</span>` : '';
}

// ─── Theme (light / mystic dark) ───────────────────────────
function getTheme() {
  try { return localStorage.getItem('psychic101_theme') || 'light'; } catch (e) { return 'light'; }
}
function setTheme(theme) {
  if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
  else document.documentElement.removeAttribute('data-theme');
  try { localStorage.setItem('psychic101_theme', theme); } catch (e) {}
}
function initThemeToggle() {
  const header = document.querySelector('header');
  if (!header || document.getElementById('theme-toggle')) return;
  const btn = document.createElement('button');
  btn.className = 'nav-btn';
  btn.id = 'theme-toggle';
  btn.setAttribute('aria-label', t('theme-toggle'));
  btn.textContent = getTheme() === 'dark' ? '☀️' : '🌙';
  btn.onclick = () => {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    setTheme(next);
    btn.textContent = next === 'dark' ? '☀️' : '🌙';
  };
  const langWrap = header.querySelector('#lang-selector');
  if (langWrap) langWrap.parentElement.insertBefore(btn, langWrap);
  else header.appendChild(btn);
}

// Apply saved theme as early as utils.js loads (before first paint in most browsers)
setTheme(getTheme());

// ─── Challenge Banner (shared score links) ─────────────────
document.addEventListener('DOMContentLoaded', () => {
  showChallengeBanner();
  initThemeToggle();
});