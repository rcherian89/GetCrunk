import { useState, useEffect } from "react";
import { initializeApp, getApps } from "firebase/app";
import { getDatabase, ref, set, update, onValue, off, get } from "firebase/database";

// ── FONTS ─────────────────────────────────────────────────────────────────
function InjectFonts() {
  useEffect(() => {
    if (document.getElementById("gc-fonts")) return;
    const l = document.createElement("link");
    l.id = "gc-fonts"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(l);
  }, []);
  return null;
}
const DISPLAY = "'Bebas Neue', Georgia, serif";
const BODY = "'Outfit', sans-serif";

// ── DATA ──────────────────────────────────────────────────────────────────
const HOT_SEAT_QUESTIONS = [
  "What is the weirdest thing you'd find in [NAME]'s browser history?",
  "What is definitely in [NAME]'s drawer that they'd never admit to?",
  "What would [NAME]'s villain origin story be?",
  "What is [NAME]'s most likely cause of death?",
  "What app on [NAME]'s phone would surprise everyone the most?",
  "If [NAME] had a secret talent nobody knows about, what would it be?",
  "What would [NAME]'s OnlyFans content be?",
  "What crime is [NAME] most likely to commit and get away with?",
  "What is [NAME] definitely lying about?",
  "Write [NAME]'s Tinder bio honestly.",
  "What would [NAME] be arrested for?",
  "What is [NAME]'s most toxic trait in a relationship?",
  "What does [NAME] do when nobody is watching?",
  "What would [NAME]'s therapist say about them?",
  "What is [NAME] most insecure about but pretends not to be?",
  "If [NAME] was a villain in a film, what would their evil plan be?",
  "What TV show character is [NAME] most like and why?",
  "If [NAME] wrote a memoir, what would the title be?",
  "What would [NAME]'s parents be most disappointed to find out?",
  "What is [NAME] definitely doing at 2am on a Tuesday?",
  "What is [NAME]'s biggest red flag that everyone ignores?",
  "If [NAME] had a warning label, what would it say?",
  "What would [NAME] sell on eBay if they were desperate for money?",
  "What conspiracy theory does [NAME] secretly believe?",
  "If [NAME] ghosted you, what would their excuse be?",
  "What would [NAME] do with £1000 that they'd never tell anyone about?",
  "What food is [NAME] basically in a relationship with?",
  "If [NAME] had a reality TV show, what would it be called?",
  "What is [NAME]'s most embarrassing guilty pleasure?",
  "If [NAME] was a cocktail, what would be in it and why?",
  "What has [NAME] definitely cried about that they'd never admit?",
  "What would [NAME]'s dating profile say if it was brutally honest?",
  "What would [NAME]'s spirit animal be and why is it embarrassing?",
  "If [NAME] could only eat one thing forever, what is it?",
  "What is [NAME] definitely terrible in bed at?",
];

const ID_QUESTIONS = [
  "Most likely to be the loudest during sex 🔊",
  "Most likely to cheat 💔",
  "Most vanilla person in the group 🍦",
  "Most likely to commit… to a relationship 💍",
  "Most likely to get with someone of the same sex 🏳️‍🌈",
  "Most likely to get stood up on a date 💀",
  "Biggest simp in the group 🥺",
  "Most likely to spark a random member of the public 👊",
  "Most likely to flip a car 🚗💥",
  "Most likely to join a cult 🧎",
  "Most likely to date 2 people at once 😈",
  "Most likely to forget the name of someone they hooked up with 😬",
  "Most likely to have a threesome 🔥",
  "Most likely to make a sex tape 🎬",
  "Most likely to get with someone over 60 👴",
  "Most likely to give money to a homeless person… then take it back 💸",
  "Most likely to become famous 🌟",
  "Most likely to live the longest 🧓",
  "Most likely to marry a celebrity 💅",
  "Most likely to have plastic surgery 💉",
  "Most likely to become a drug lord 💊",
  "Most likely to drop out of uni 🎓💨",
  "Most likely to sleep with their boss for a raise 😏",
  "Most likely to get a sugar daddy/mummy 💰",
  "Most likely to get pregnant / get someone pregnant first 🍼",
  "Most likely to end up in prison 🔒",
  "Most likely to scam an old person 😈",
  "Most likely to get a face tattoo 😵",
  "Most likely to remain single forever 🐱",
  "Most likely to join the mafia 🤌",
  "Most likely to have a psychotic breakdown and flee the country ✈️",
  "Most likely to still be living with their parents at 30 🏠",
  "Most likely to be a MILF/DILF at 50 🔥",
  "Most likely to get pushed around in a relationship 😔",
  "Most likely to get hurt by THIS game 😭",
  "Most likely to have a sex dungeon 🪝",
  "Most likely to turn to TikTok for income 📱",
  "Most 'pick me' energy 🙋",
  "Most feisty 🐍",
  "Most bossy 👑",
  "Most likely to get divorced first 💍➡️🗑️",
  "Most likely to become emotionally dependent on a partner 🥹",
  "Biggest arsehole in the group (lovingly) 🍑",
  "Most likely to ghost someone after one date 👻",
  "Most likely to go viral for the wrong reasons 😂",
  "Who has the best chat when trying to pull? 😏",
  "Most likely to get with someone just for a laugh 😂",
];

const IMPOSTER_ROUNDS = [
  { real: "Beach", imposter: "Swimming pool" },
  { real: "Netflix", imposter: "YouTube" },
  { real: "Tequila", imposter: "Vodka" },
  { real: "McDonald's", imposter: "Burger King" },
  { real: "Tattoo parlour", imposter: "Hair salon" },
  { real: "Prison", imposter: "School" },
  { real: "First date", imposter: "Job interview" },
  { real: "Gym", imposter: "Swimming pool" },
  { real: "Festival", imposter: "Theme park" },
  { real: "Casino", imposter: "Arcade" },
  { real: "Hospital", imposter: "Dentist" },
  { real: "Wedding", imposter: "Prom" },
  { real: "Airport", imposter: "Train station" },
  { real: "Hot tub", imposter: "Bath" },
  { real: "Strip club", imposter: "Nightclub" },
  { real: "Camping", imposter: "Caravan holiday" },
  { real: "Hangover", imposter: "Food poisoning" },
  { real: "One night stand", imposter: "Holiday romance" },
];

// ── FIREBASE ──────────────────────────────────────────────────────────────
const fbConfigured = !!import.meta.env.VITE_FIREBASE_API_KEY;
let db = null;

if (fbConfigured) {
  try {
    const fbApp = getApps().length === 0
      ? initializeApp({
          apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
          authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
          databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
          projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
          storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
          messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
          appId: import.meta.env.VITE_FIREBASE_APP_ID,
        })
      : getApps()[0];
    db = getDatabase(fbApp);
  } catch (e) { console.error("Firebase init failed:", e); }
}

const genCode = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
};

// players stored as { name: joinOrder } — sorted by value = join order
const getPlayers = (roomData) => {
  if (!roomData?.players) return [];
  return Object.entries(roomData.players).sort(([, a], [, b]) => a - b).map(([n]) => n);
};

const writeRoom = (code, updates) => {
  if (!db) return;
  update(ref(db, `rooms/${code}`), updates);
};

function useRoom(code) {
  const [data, setData] = useState(null);
  useEffect(() => {
    if (!code || !db) return;
    const r = ref(db, `rooms/${code}`);
    onValue(r, (snap) => setData(snap.val()));
    return () => off(r);
  }, [code]);
  return data;
}

// ── THEME ─────────────────────────────────────────────────────────────────
const S = {
  bg: "#080810", card: "#10101e", cardBorder: "rgba(255,255,255,0.07)",
  accent1: "#f97316", accent2: "#e040fb", accent3: "#00e5a0",
  text: "#f0f0f0", muted: "rgba(255,255,255,0.4)", danger: "#ff4d6d",
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ── SHARED UI ─────────────────────────────────────────────────────────────
function Screen({ children }) {
  return (
    <div style={{ minHeight: "100vh", background: S.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: BODY, padding: "24px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "fixed", inset: 0, opacity: 0.018, backgroundImage: "radial-gradient(circle,#fff 1px,transparent 1px)", backgroundSize: "28px 28px", pointerEvents: "none" }} />
      {children}
    </div>
  );
}

function GlowOrb({ color }) {
  return <div style={{ position: "fixed", top: "8%", left: "50%", transform: "translateX(-50%)", width: 520, height: 340, borderRadius: "50%", background: `radial-gradient(ellipse,${color}16 0%,transparent 68%)`, pointerEvents: "none", transition: "background 0.7s" }} />;
}

function BackBtn({ onClick }) {
  return <button onClick={onClick} style={{ position: "absolute", top: -52, left: 0, background: "none", border: "none", color: S.muted, cursor: "pointer", fontSize: 13, padding: 0, fontFamily: BODY }}>← Back</button>;
}

function Btn({ children, onClick, color = S.accent1, style = {}, disabled = false }) {
  const [h, setH] = useState(false);
  return (
    <button onClick={!disabled ? onClick : undefined} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ background: h && !disabled ? `${color}25` : `${color}12`, border: `1px solid ${disabled ? "rgba(255,255,255,0.08)" : color + "55"}`, color: disabled ? "rgba(255,255,255,0.2)" : color, borderRadius: 12, padding: "13px 26px", fontSize: 14, fontWeight: 600, cursor: disabled ? "not-allowed" : "pointer", fontFamily: BODY, transition: "all 0.2s", ...style }}>
      {children}
    </button>
  );
}

function Tag({ children, color }) {
  return <span style={{ background: `${color}12`, border: `1px solid ${color}35`, color, fontSize: 12, fontWeight: 500, padding: "4px 12px", borderRadius: 20, fontFamily: BODY }}>{children}</span>;
}

function StepList({ steps, color }) {
  return (
    <div style={{ textAlign: "left" }}>
      {steps.map((t, i) => (
        <div key={i} style={{ display: "flex", gap: 12, marginBottom: 11 }}>
          <div style={{ width: 22, height: 22, borderRadius: "50%", flexShrink: 0, background: `${color}18`, border: `1px solid ${color}38`, color, fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: BODY }}>{i + 1}</div>
          <span style={{ color: S.muted, fontSize: 13, lineHeight: 1.65, fontFamily: BODY }}>{t}</span>
        </div>
      ))}
    </div>
  );
}

function Logo({ size = 80 }) {
  return <h1 style={{ fontFamily: DISPLAY, fontSize: size, color: S.text, margin: "0 0 2px", letterSpacing: 6, lineHeight: 1 }}>GETCRUNK</h1>;
}

function PlayerChip({ name, color = S.accent2 }) {
  return <span style={{ background: `${color}12`, border: `1px solid ${color}28`, color: `${color}cc`, fontSize: 12, fontWeight: 500, padding: "4px 12px", borderRadius: 20, fontFamily: BODY }}>{name}</span>;
}

// ── DISCLAIMER ────────────────────────────────────────────────────────────
function Disclaimer({ onAccept }) {
  const [ticked, setTicked] = useState(false);
  return (
    <Screen>
      <GlowOrb color={S.accent1} />
      <div style={{ textAlign: "center", maxWidth: 360, position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 52, marginBottom: 10 }}>🍺</div>
        <Logo />
        <p style={{ color: S.muted, fontSize: 12, letterSpacing: 4, marginBottom: 32, fontWeight: 500 }}>THE DRINKING GAME</p>
        <div style={{ background: S.card, border: `1px solid ${S.cardBorder}`, borderRadius: 16, padding: "22px 24px", marginBottom: 22, textAlign: "left" }}>
          <p style={{ color: S.text, fontSize: 14, lineHeight: 1.85, margin: 0, fontFamily: BODY }}>
            This game contains <strong style={{ color: S.accent1 }}>adult content</strong> and crude humour, designed for consenting adults.<br /><br />
            Please drink <strong style={{ color: S.accent2 }}>responsibly</strong>. Know your limits. Never drink and drive. Skipping is always okay.
          </p>
        </div>
        <label style={{ display: "flex", gap: 12, alignItems: "flex-start", cursor: "pointer", marginBottom: 24, justifyContent: "center" }}>
          <div onClick={() => setTicked(t => !t)} style={{ width: 22, height: 22, borderRadius: 6, flexShrink: 0, marginTop: 2, border: `2px solid ${ticked ? S.accent1 : "rgba(255,255,255,0.18)"}`, background: ticked ? `${S.accent1}22` : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}>
            {ticked && <span style={{ color: S.accent1, fontSize: 13, fontWeight: 700 }}>✓</span>}
          </div>
          <span style={{ color: S.muted, fontSize: 13, textAlign: "left", fontFamily: BODY, lineHeight: 1.5 }}>I'm 18+, I'll drink responsibly, and I consent to this chaos</span>
        </label>
        <Btn onClick={onAccept} style={{ width: "100%", opacity: ticked ? 1 : 0.3, pointerEvents: ticked ? "auto" : "none", fontSize: 15 }}>Let's Go 🔥</Btn>
      </div>
    </Screen>
  );
}

// ── PLAY MODE SELECT ──────────────────────────────────────────────────────
function PlayModeSelect({ onSelect, onBack }) {
  return (
    <Screen>
      <GlowOrb color={S.accent1} />
      <div style={{ maxWidth: 410, width: "100%", position: "relative", zIndex: 1 }}>
        <BackBtn onClick={onBack} />
        <h2 style={{ fontFamily: DISPLAY, color: S.text, textAlign: "center", fontSize: 46, letterSpacing: 3, marginBottom: 4 }}>HOW ARE YOU PLAYING?</h2>
        <p style={{ color: S.muted, textAlign: "center", fontSize: 13, marginBottom: 30, fontFamily: BODY }}>Choose your setup</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <ModePickCard emoji="📱" title="ONE PHONE" color={S.accent1}
            desc="Pass the phone around the group. Everyone takes turns on the same device."
            onClick={() => onSelect("passaround")} />
          <ModePickCard emoji="🌐" title="JOIN A LOBBY" color={S.accent2}
            desc="Everyone joins on their own phone with a room code. Vote and answer privately."
            onClick={() => onSelect("lobby")}
            disabled={!fbConfigured}
            badge={!fbConfigured ? "SETUP REQUIRED" : null} />
        </div>
      </div>
    </Screen>
  );
}

function ModePickCard({ emoji, title, desc, onClick, color, disabled, badge }) {
  const [h, setH] = useState(false);
  return (
    <div onClick={!disabled ? onClick : undefined}
      onMouseEnter={() => !disabled && setH(true)} onMouseLeave={() => setH(false)}
      style={{ background: h ? `${color}0e` : S.card, border: `1px solid ${h ? color + "45" : disabled ? "rgba(255,255,255,0.05)" : S.cardBorder}`, borderRadius: 18, padding: "24px 22px", cursor: disabled ? "default" : "pointer", transition: "all 0.22s", opacity: disabled ? 0.5 : 1, position: "relative", overflow: "hidden" }}>
      {badge && <div style={{ position: "absolute", top: 14, right: 14, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, padding: "3px 10px", color: "rgba(255,255,255,0.35)", fontSize: 10, letterSpacing: 2, fontFamily: BODY, fontWeight: 600 }}>{badge}</div>}
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <div style={{ fontSize: 28, width: 54, height: 54, borderRadius: 14, flexShrink: 0, background: `${color}12`, border: `1px solid ${color}28`, display: "flex", alignItems: "center", justifyContent: "center" }}>{emoji}</div>
        <div>
          <div style={{ fontFamily: DISPLAY, color: disabled ? "rgba(255,255,255,0.35)" : color, fontSize: 26, letterSpacing: 2 }}>{title}</div>
          <div style={{ color: disabled ? "rgba(255,255,255,0.22)" : S.muted, fontSize: 13, marginTop: 3, lineHeight: 1.5, fontFamily: BODY }}>{desc}</div>
        </div>
      </div>
    </div>
  );
}

// ── ONE PHONE: NAME SETUP ─────────────────────────────────────────────────
function NameSetup({ onDone, onBack }) {
  const [names, setNames] = useState(["", ""]);
  const valid = names.filter(n => n.trim()).length >= 2;
  return (
    <Screen>
      <GlowOrb color={S.accent2} />
      <div style={{ width: "100%", maxWidth: 380, position: "relative", zIndex: 1 }}>
        <BackBtn onClick={onBack} />
        <h2 style={{ fontFamily: DISPLAY, color: S.text, textAlign: "center", fontSize: 46, letterSpacing: 3, marginBottom: 2 }}>WHO'S PLAYING?</h2>
        <p style={{ color: S.muted, textAlign: "center", fontSize: 12, letterSpacing: 2, marginBottom: 28, fontWeight: 500 }}>2–10 PLAYERS</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 14 }}>
          {names.map((name, i) => (
            <div key={i} style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ width: 30, height: 30, borderRadius: "50%", flexShrink: 0, background: `${S.accent2}12`, border: `1px solid ${S.accent2}28`, display: "flex", alignItems: "center", justifyContent: "center", color: S.accent2, fontSize: 12, fontWeight: 600 }}>{i + 1}</div>
              <input value={name} onChange={e => setNames(n => n.map((x, idx) => idx === i ? e.target.value : x))} placeholder={`Player ${i + 1}`} maxLength={14}
                style={{ flex: 1, background: S.card, border: `1px solid ${S.cardBorder}`, borderRadius: 10, padding: "11px 14px", color: S.text, fontSize: 15, fontFamily: BODY, outline: "none" }}
                onFocus={e => e.target.style.borderColor = `${S.accent2}50`}
                onBlur={e => e.target.style.borderColor = S.cardBorder} />
              {names.length > 2 && <button onClick={() => setNames(n => n.filter((_, idx) => idx !== i))} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.18)", cursor: "pointer", fontSize: 20, padding: "2px 6px" }}>×</button>}
            </div>
          ))}
        </div>
        {names.length < 10 && <button onClick={() => setNames(n => [...n, ""])} style={{ width: "100%", background: "none", border: "1px dashed rgba(255,255,255,0.1)", borderRadius: 10, padding: 11, color: S.muted, cursor: "pointer", fontSize: 13, marginBottom: 20, fontFamily: BODY }}>+ Add Player</button>}
        <Btn onClick={() => onDone(names.filter(n => n.trim()))} style={{ width: "100%" }} disabled={!valid}>Continue →</Btn>
      </div>
    </Screen>
  );
}

// ── ONE PHONE: MAIN MENU ──────────────────────────────────────────────────
function MainMenu({ players, onSelect, onChangePlayers }) {
  return (
    <Screen>
      <GlowOrb color={S.accent1} />
      <div style={{ textAlign: "center", maxWidth: 420, width: "100%", position: "relative", zIndex: 1 }}>
        <Logo />
        <p style={{ color: S.muted, fontSize: 12, letterSpacing: 2, marginBottom: 4, fontWeight: 500 }}>📱 One Phone · {players.length} Players</p>
        <button onClick={onChangePlayers} style={{ background: "none", border: "none", color: S.accent2, fontSize: 12, cursor: "pointer", textDecoration: "underline", marginBottom: 28, fontFamily: BODY }}>Change players / mode</button>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            { emoji: "🕵️", title: "IMPOSTER", color: S.accent1, key: "imposter", desc: "One person gets a different word. Find them — or bluff your way out." },
            { emoji: "☠️", title: "ID GAME", color: S.accent2, key: "id", desc: "Draw a card, secretly pick who it fits, the group guesses which question you drew." },
            { emoji: "🔥", title: "HOT SEAT", color: S.accent3, key: "hotseat", desc: "Everyone writes an answer about someone. Group votes. Winner gives out 2, last drinks 2." },
          ].map(m => {
            const [hov, setHov] = useState(false);
            return (
              <div key={m.key} onClick={() => onSelect(m.key)} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
                style={{ background: hov ? `${m.color}0e` : S.card, border: `1px solid ${hov ? m.color + "42" : S.cardBorder}`, borderRadius: 16, padding: "18px 20px", cursor: "pointer", transition: "all 0.2s", textAlign: "left" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ fontSize: 26, width: 50, height: 50, borderRadius: 12, flexShrink: 0, background: `${m.color}12`, border: `1px solid ${m.color}28`, display: "flex", alignItems: "center", justifyContent: "center" }}>{m.emoji}</div>
                  <div>
                    <div style={{ fontFamily: DISPLAY, color: m.color, fontSize: 24, letterSpacing: 2 }}>{m.title}</div>
                    <div style={{ color: S.muted, fontSize: 13, marginTop: 2, lineHeight: 1.5, fontFamily: BODY }}>{m.desc}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <p style={{ color: "rgba(255,255,255,0.08)", fontSize: 11, marginTop: 20, fontFamily: BODY }}>{players.join(" · ")}</p>
      </div>
    </Screen>
  );
}

// ── ONE PHONE: IMPOSTER ───────────────────────────────────────────────────
function ImposterGame({ players, onBack }) {
  const [phase, setPhase] = useState("intro");
  const [round, setRound] = useState(null);
  const [imposterIdx, setImposterIdx] = useState(null);
  const [curIdx, setCurIdx] = useState(0);
  const [seen, setSeen] = useState(false);
  const [showWord, setShowWord] = useState(false);
  const [used, setUsed] = useState([]);

  const startRound = () => {
    const pool = IMPOSTER_ROUNDS.filter((_, i) => !used.includes(i));
    const arr = pool.length ? pool : IMPOSTER_ROUNDS;
    const pick = arr[Math.floor(Math.random() * arr.length)];
    setRound(pick); setUsed(u => [...u, IMPOSTER_ROUNDS.indexOf(pick)]);
    setImposterIdx(Math.floor(Math.random() * players.length));
    setCurIdx(0); setSeen(false); setShowWord(false); setPhase("deal");
  };

  if (phase === "intro") return (
    <Screen><GlowOrb color={S.accent1} />
      <div style={{ maxWidth: 360, textAlign: "center", position: "relative", zIndex: 1 }}>
        <BackBtn onClick={onBack} />
        <div style={{ fontSize: 44, marginBottom: 10 }}>🕵️</div>
        <h2 style={{ fontFamily: DISPLAY, color: S.text, fontSize: 48, letterSpacing: 3, marginBottom: 20 }}>IMPOSTER</h2>
        <div style={{ background: S.card, borderRadius: 16, padding: 22, marginBottom: 22 }}>
          <StepList color={S.accent1} steps={["Pass the phone — each player sees their card privately", "Everyone gets the SAME word… except the Imposter", "Take turns giving ONE clue about your word", "Group votes on who the Imposter is", "Caught → Imposter drinks 3    Survived → everyone else drinks 2"]} />
        </div>
        <Btn onClick={startRound} style={{ width: "100%", fontSize: 15 }}>Start Round 🔥</Btn>
      </div>
    </Screen>
  );

  if (phase === "deal") {
    if (curIdx >= players.length) { setPhase("discuss"); return null; }
    const isImp = curIdx === imposterIdx;
    return (
      <Screen><GlowOrb color={S.accent1} />
        <div style={{ maxWidth: 340, textAlign: "center", position: "relative", zIndex: 1 }}>
          {!seen ? (
            <>
              <p style={{ color: S.muted, fontSize: 12, letterSpacing: 2, marginBottom: 16, fontWeight: 500 }}>PASS TO</p>
              <div style={{ background: S.card, border: `1px solid ${S.accent1}38`, borderRadius: 20, padding: "42px 24px", marginBottom: 22 }}>
                <div style={{ fontSize: 36, marginBottom: 10 }}>👤</div>
                <div style={{ fontFamily: DISPLAY, color: S.accent1, fontSize: 44, letterSpacing: 2 }}>{players[curIdx]}</div>
                <p style={{ color: S.muted, fontSize: 13, marginTop: 8, fontFamily: BODY }}>Only you should be looking</p>
              </div>
              <Btn onClick={() => setSeen(true)} style={{ width: "100%" }}>I'm ready 👀</Btn>
            </>
          ) : (
            <>
              <p style={{ color: S.muted, fontSize: 11, letterSpacing: 2, marginBottom: 14, fontWeight: 500 }}>YOUR CARD — {players[curIdx].toUpperCase()}</p>
              <div style={{ background: isImp ? `${S.danger}0e` : `${S.accent1}08`, border: `1px solid ${(isImp ? S.danger : S.accent1)}40`, borderRadius: 18, padding: "34px 22px", marginBottom: 14 }}>
                <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 11, letterSpacing: 3, color: isImp ? S.danger : S.accent1, marginBottom: 14 }}>{isImp ? "🚨 YOU ARE THE IMPOSTER" : "✅ YOU ARE A CIVILIAN"}</div>
                {!showWord
                  ? <button onClick={() => setShowWord(true)} style={{ background: "none", border: `1px dashed ${(isImp ? S.danger : S.accent1)}38`, borderRadius: 10, padding: "13px 26px", color: S.muted, cursor: "pointer", fontSize: 13, fontFamily: BODY }}>Tap to reveal word</button>
                  : <div style={{ fontFamily: DISPLAY, color: S.text, fontSize: 48, letterSpacing: 2 }}>{isImp ? round.imposter : round.real}</div>}
              </div>
              {showWord && <>
                <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 12, marginBottom: 14, fontFamily: BODY }}>{isImp ? "Bluff hard. Don't get caught." : "Give a clue. Don't make it obvious."}</p>
                <Btn onClick={() => { setShowWord(false); setSeen(false); setCurIdx(i => i + 1); }} style={{ width: "100%" }}>Done — pass it on →</Btn>
              </>}
            </>
          )}
        </div>
      </Screen>
    );
  }

  if (phase === "discuss") return (
    <Screen><GlowOrb color={S.accent1} />
      <div style={{ maxWidth: 360, textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 40, marginBottom: 10 }}>🗣️</div>
        <h2 style={{ fontFamily: DISPLAY, color: S.text, fontSize: 40, letterSpacing: 2, marginBottom: 12 }}>EVERYONE'S IN</h2>
        <p style={{ color: S.muted, marginBottom: 20, lineHeight: 1.7, fontSize: 14, fontFamily: BODY }}>Each person gives <strong style={{ color: S.accent1 }}>one clue</strong>. Then vote who the Imposter is.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginBottom: 22 }}>
          {players.map((p, i) => <PlayerChip key={i} name={p} color={S.accent1} />)}
        </div>
        <Btn onClick={() => setPhase("result")} style={{ width: "100%", fontSize: 15 }}>Reveal Imposter 🎭</Btn>
      </div>
    </Screen>
  );

  if (phase === "result") return (
    <Screen><GlowOrb color={S.danger} />
      <div style={{ maxWidth: 360, textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 48, marginBottom: 10 }}>🚨</div>
        <p style={{ color: S.muted, fontSize: 11, letterSpacing: 3, marginBottom: 6, fontWeight: 600 }}>THE IMPOSTER WAS</p>
        <h2 style={{ fontFamily: DISPLAY, color: S.danger, fontSize: 58, letterSpacing: 3, margin: "0 0 14px" }}>{players[imposterIdx]}</h2>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 18 }}>
          <Tag color={S.accent1}>Their word: {round.imposter}</Tag>
          <Tag color="#555">Real: {round.real}</Tag>
        </div>
        <div style={{ background: S.card, borderRadius: 14, border: `1px solid ${S.cardBorder}`, padding: 18, marginBottom: 18 }}>
          <p style={{ color: S.muted, fontSize: 14, margin: 0, lineHeight: 1.9, fontFamily: BODY }}>
            👥 Caught → <strong style={{ color: S.danger }}>{players[imposterIdx]} drinks 3</strong><br />
            🎭 Survived → <strong style={{ color: S.accent2 }}>everyone else drinks 2</strong>
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <Btn onClick={onBack} color="#666" style={{ flex: 1 }}>Menu</Btn>
          <Btn onClick={startRound} style={{ flex: 1 }}>Next Round →</Btn>
        </div>
      </div>
    </Screen>
  );
  return null;
}

// ── ONE PHONE: ID GAME ────────────────────────────────────────────────────
function IDGame({ players, onBack }) {
  const [deck, setDeck] = useState(() => shuffle([...ID_QUESTIONS]));
  const [phase, setPhase] = useState("draw");
  const [question, setQuestion] = useState(null);
  const [options, setOptions] = useState([]);
  const [picked, setPicked] = useState(null);
  const [drawerIdx, setDrawerIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [round, setRound] = useState(0);
  const [showQ, setShowQ] = useState(false);
  const drawer = players[drawerIdx % players.length];

  const drawCard = () => {
    const pool = deck.length > 0 ? deck : shuffle([...ID_QUESTIONS]);
    const q = pool[0];
    const decoys = shuffle(ID_QUESTIONS.filter(x => x !== q)).slice(0, 2);
    setQuestion(q); setDeck(pool.slice(1));
    setOptions(shuffle([{ text: q, real: true }, ...decoys.map(d => ({ text: d, real: false }))]));
    setPicked(null); setSelected(null); setRevealed(false); setShowQ(false); setPhase("secret");
  };

  if (phase === "draw") return (
    <Screen><GlowOrb color={S.accent2} />
      <div style={{ maxWidth: 360, textAlign: "center", position: "relative", zIndex: 1 }}>
        <BackBtn onClick={onBack} />
        {round === 0 && <div style={{ background: S.card, borderRadius: 16, padding: 20, marginBottom: 18 }}>
          <StepList color={S.accent2} steps={[`${drawer} draws a card — only they see the question`, `${drawer} secretly picks who it applies to`, "Everyone sees WHO was picked — not the question", "3 options — group guesses the real question", "Right → drawer drinks 3    Wrong → everyone else drinks 2"]} />
        </div>}
        <div style={{ background: S.card, border: `1px solid ${S.accent2}38`, borderRadius: 18, padding: "40px 26px", marginBottom: 22 }}>
          <p style={{ color: S.muted, fontSize: 11, letterSpacing: 2, marginBottom: 10, fontWeight: 600 }}>ROUND {round + 1} — DRAWING</p>
          <div style={{ fontFamily: DISPLAY, color: S.accent2, fontSize: 48, letterSpacing: 2 }}>{drawer}</div>
          <p style={{ color: "rgba(255,255,255,0.18)", fontSize: 12, marginTop: 8, fontFamily: BODY }}>Everyone else look away 👀</p>
        </div>
        <Btn onClick={drawCard} color={S.accent2} style={{ width: "100%", fontSize: 15 }}>Draw my card 🃏</Btn>
      </div>
    </Screen>
  );

  if (phase === "secret") return (
    <Screen><GlowOrb color={S.accent2} />
      <div style={{ maxWidth: 360, textAlign: "center", position: "relative", zIndex: 1 }}>
        <p style={{ color: S.muted, fontSize: 11, letterSpacing: 2, marginBottom: 16, fontWeight: 600 }}>ONLY YOU, {drawer.toUpperCase()}</p>
        {!showQ ? (
          <div style={{ background: S.card, border: `1px solid ${S.accent2}38`, borderRadius: 18, padding: "48px 22px", marginBottom: 18 }}>
            <div style={{ fontSize: 38, marginBottom: 12 }}>☠️</div>
            <p style={{ color: S.muted, fontSize: 13, marginBottom: 18, fontFamily: BODY }}>Only you should be looking</p>
            <Btn onClick={() => setShowQ(true)} color={S.accent2} style={{ width: "100%" }}>I'm alone — show me 👀</Btn>
          </div>
        ) : (
          <>
            <div style={{ background: `${S.accent2}08`, border: `1px solid ${S.accent2}35`, borderRadius: 16, padding: "24px 20px", marginBottom: 14 }}>
              <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 10, letterSpacing: 3, marginBottom: 10, fontWeight: 600 }}>YOUR QUESTION</p>
              <p style={{ color: S.text, fontSize: "clamp(15px,4vw,19px)", lineHeight: 1.7, margin: 0, fontFamily: BODY }}>{question}</p>
            </div>
            <p style={{ color: S.muted, fontSize: 13, marginBottom: 14, fontFamily: BODY }}>Pick who this fits best. Don't say the question!</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 14 }}>
              {players.filter(p => p !== drawer).map((p, i) => (
                <div key={i} onClick={() => setPicked(p)} style={{ background: picked === p ? `${S.accent2}18` : S.card, border: `1px solid ${picked === p ? S.accent2 : S.cardBorder}`, borderRadius: 11, padding: "13px 17px", cursor: "pointer", color: picked === p ? S.accent2 : S.text, fontFamily: BODY, fontSize: 16, fontWeight: 500, transition: "all 0.18s" }}>
                  {picked === p ? "✓  " : ""}{p}
                </div>
              ))}
            </div>
            <Btn onClick={() => setPhase("guess")} color={S.accent2} style={{ width: "100%" }} disabled={!picked}>Lock in {picked || "someone"} →</Btn>
          </>
        )}
      </div>
    </Screen>
  );

  if (phase === "guess") return (
    <Screen><GlowOrb color={S.accent2} />
      <div style={{ maxWidth: 390, width: "100%", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 18 }}>
          <p style={{ color: S.muted, fontSize: 11, letterSpacing: 2, marginBottom: 10, fontWeight: 600 }}>EVERYONE LOOK NOW</p>
          <div style={{ background: `${S.accent2}08`, border: `1px solid ${S.accent2}35`, borderRadius: 14, padding: "16px 22px", marginBottom: 8 }}>
            <p style={{ color: S.muted, fontSize: 12, margin: "0 0 4px", fontFamily: BODY }}>{drawer} chose…</p>
            <div style={{ fontFamily: DISPLAY, color: S.accent2, fontSize: 42, letterSpacing: 2 }}>{picked}</div>
          </div>
          <p style={{ color: "rgba(255,255,255,0.22)", fontSize: 13, fontFamily: BODY }}>Which question made {drawer} pick {picked}?</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 18 }}>
          {options.map((opt, i) => {
            const isSel = selected === i;
            const col = revealed ? (opt.real ? "#22c55e" : isSel ? S.danger : "rgba(255,255,255,0.07)") : (isSel ? S.accent2 : S.cardBorder);
            return (
              <div key={i} onClick={() => !revealed && setSelected(i)} style={{ background: revealed ? (opt.real ? "#22c55e0e" : isSel ? `${S.danger}0e` : S.card) : (isSel ? `${S.accent2}12` : S.card), border: `1px solid ${col}`, borderRadius: 13, padding: "14px 17px", cursor: revealed ? "default" : "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 27, height: 27, borderRadius: "50%", flexShrink: 0, background: `${col}18`, border: `1px solid ${col}45`, display: "flex", alignItems: "center", justifyContent: "center", color: col, fontSize: 12, fontFamily: BODY, fontWeight: 700 }}>
                  {revealed ? (opt.real ? "✓" : isSel ? "✗" : ["A", "B", "C"][i]) : ["A", "B", "C"][i]}
                </div>
                <span style={{ color: revealed ? (opt.real ? "#22c55e" : isSel ? S.danger : "rgba(255,255,255,0.22)") : (isSel ? S.text : S.muted), fontSize: 14, lineHeight: 1.5, fontFamily: BODY }}>{opt.text}</span>
              </div>
            );
          })}
        </div>
        {!revealed && <Btn onClick={() => setRevealed(true)} color={S.accent2} style={{ width: "100%" }} disabled={selected === null}>Reveal 🎭</Btn>}
        {revealed && (
          <div style={{ textAlign: "center" }}>
            <div style={{ background: options[selected]?.real ? "#22c55e0e" : `${S.danger}0e`, border: `1px solid ${options[selected]?.real ? "#22c55e" : S.danger}38`, borderRadius: 14, padding: 18, marginBottom: 14 }}>
              <div style={{ fontSize: 26, marginBottom: 6 }}>{options[selected]?.real ? "🎯" : "💀"}</div>
              <p style={{ color: options[selected]?.real ? "#22c55e" : S.danger, fontSize: 16, fontWeight: 600, margin: "0 0 4px", fontFamily: BODY }}>{options[selected]?.real ? "Correct!" : "Wrong!"}</p>
              <p style={{ color: S.muted, fontSize: 14, margin: 0, fontFamily: BODY }}>{options[selected]?.real ? <><strong style={{ color: S.accent2 }}>{drawer}</strong> drinks 3 🍺</> : <>Everyone except <strong style={{ color: S.accent2 }}>{drawer}</strong> drinks 2 🍺</>}</p>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <Btn onClick={onBack} color="#666" style={{ flex: 1 }}>Menu</Btn>
              <Btn onClick={() => { setDrawerIdx(i => i + 1); setRound(c => c + 1); setPhase("draw"); }} color={S.accent2} style={{ flex: 1 }}>Next →</Btn>
            </div>
          </div>
        )}
      </div>
    </Screen>
  );
  return null;
}

// ── ONE PHONE: HOT SEAT ───────────────────────────────────────────────────
function HotSeatGame({ players, onBack }) {
  const [phase, setPhase] = useState("intro");
  const [deck, setDeck] = useState(() => shuffle([...HOT_SEAT_QUESTIONS]));
  const [question, setQuestion] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [curAns, setCurAns] = useState(0);
  const [input, setInput] = useState("");
  const [ansReady, setAnsReady] = useState(false);
  const [votes, setVotes] = useState({});
  const [curVoter, setCurVoter] = useState(0);
  const [voterReady, setVoterReady] = useState(false);
  const [selVote, setSelVote] = useState(null);
  const [subIdx, setSubIdx] = useState(0);
  const [shuffAns, setShuffAns] = useState([]);

  const startRound = () => {
    const pool = deck.length > 0 ? deck : shuffle([...HOT_SEAT_QUESTIONS]);
    const sub = players[subIdx % players.length];
    setQuestion(pool[0].replace("[NAME]", sub)); setDeck(pool.slice(1));
    setAnswers([]); setCurAns(0); setInput(""); setAnsReady(false);
    setVotes({}); setCurVoter(0); setVoterReady(false); setSelVote(null); setShuffAns([]);
    setPhase("answering");
  };

  const submitAnswer = () => {
    if (!input.trim()) return;
    const newAns = [...answers, { player: players[curAns], text: input.trim() }];
    setAnswers(newAns); setInput(""); setAnsReady(false);
    if (curAns + 1 >= players.length) { setShuffAns(shuffle(newAns)); setPhase("voting"); setCurVoter(0); }
    else setCurAns(i => i + 1);
  };

  const submitVote = () => {
    if (!selVote) return;
    const newV = { ...votes, [players[curVoter]]: selVote };
    setVotes(newV); setSelVote(null); setVoterReady(false);
    if (curVoter + 1 >= players.length) setPhase("results");
    else setCurVoter(i => i + 1);
  };

  const tally = () => {
    const c = {}; answers.forEach(a => { c[a.player] = 0; });
    Object.values(votes).forEach(v => { c[v] = (c[v] || 0) + 1; });
    return c;
  };

  if (phase === "intro") return (
    <Screen><GlowOrb color={S.accent3} />
      <div style={{ maxWidth: 360, textAlign: "center", position: "relative", zIndex: 1 }}>
        <BackBtn onClick={onBack} />
        <div style={{ fontSize: 44, marginBottom: 10 }}>🔥</div>
        <h2 style={{ fontFamily: DISPLAY, color: S.text, fontSize: 48, letterSpacing: 3, marginBottom: 20 }}>HOT SEAT</h2>
        <div style={{ background: S.card, borderRadius: 16, padding: 22, marginBottom: 22 }}>
          <StepList color={S.accent3} steps={[`A question about ${players[subIdx % players.length]} is revealed`, "Pass the phone — everyone writes their answer privately", "Pass again — everyone votes for their favourite", "Most votes → gives out 2 sips", "Fewest votes → drinks 2"]} />
        </div>
        <p style={{ color: S.accent3, fontSize: 14, fontWeight: 600, marginBottom: 20, fontFamily: BODY }}>🔥 <strong>{players[subIdx % players.length]}</strong> is in the Hot Seat</p>
        <Btn onClick={startRound} color={S.accent3} style={{ width: "100%", fontSize: 15 }}>Start Round 🔥</Btn>
      </div>
    </Screen>
  );

  if (phase === "answering") {
    const cur = players[curAns];
    return (
      <Screen><GlowOrb color={S.accent3} />
        <div style={{ maxWidth: 390, width: "100%", position: "relative", zIndex: 1 }}>
          <p style={{ color: S.muted, fontSize: 11, letterSpacing: 2, textAlign: "center", marginBottom: 14, fontWeight: 600 }}>PASS TO — {curAns + 1} of {players.length}</p>
          {!ansReady ? (
            <div style={{ background: S.card, border: `1px solid ${S.accent3}35`, borderRadius: 18, padding: "44px 24px", textAlign: "center" }}>
              <div style={{ fontSize: 34, marginBottom: 10 }}>✍️</div>
              <div style={{ fontFamily: DISPLAY, color: S.accent3, fontSize: 44, letterSpacing: 2, marginBottom: 6 }}>{cur}</div>
              <p style={{ color: S.muted, fontSize: 13, fontFamily: BODY }}>Only you should be looking</p>
              <Btn onClick={() => setAnsReady(true)} color={S.accent3} style={{ marginTop: 18 }}>I'm ready 👀</Btn>
            </div>
          ) : (
            <>
              <div style={{ background: `${S.accent3}06`, border: `1px solid ${S.accent3}28`, borderRadius: 14, padding: "18px 16px", marginBottom: 14 }}>
                <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 10, letterSpacing: 3, margin: "0 0 8px", fontWeight: 600 }}>THE QUESTION</p>
                <p style={{ color: S.text, fontSize: "clamp(14px,3.5vw,17px)", lineHeight: 1.7, margin: 0, fontFamily: BODY }}>{question}</p>
              </div>
              <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="Type your answer…" maxLength={120} rows={3} style={{ width: "100%", background: S.card, border: `1px solid ${S.accent3}38`, borderRadius: 11, padding: "13px 15px", color: S.text, fontSize: 15, fontFamily: BODY, outline: "none", resize: "none", marginBottom: 10, boxSizing: "border-box" }} />
              <p style={{ color: "rgba(255,255,255,0.14)", fontSize: 11, textAlign: "right", marginBottom: 14 }}>{input.length}/120</p>
              <Btn onClick={submitAnswer} color={S.accent3} style={{ width: "100%" }} disabled={!input.trim()}>Submit →</Btn>
            </>
          )}
        </div>
      </Screen>
    );
  }

  if (phase === "voting") {
    const voter = players[curVoter];
    return (
      <Screen><GlowOrb color={S.accent3} />
        <div style={{ maxWidth: 390, width: "100%", position: "relative", zIndex: 1 }}>
          <p style={{ color: S.muted, fontSize: 11, letterSpacing: 2, textAlign: "center", marginBottom: 14, fontWeight: 600 }}>VOTE — PASS TO {curVoter + 1} of {players.length}</p>
          {!voterReady ? (
            <div style={{ background: S.card, border: `1px solid ${S.accent3}35`, borderRadius: 18, padding: "44px 24px", textAlign: "center" }}>
              <div style={{ fontSize: 34, marginBottom: 10 }}>🗳️</div>
              <div style={{ fontFamily: DISPLAY, color: S.accent3, fontSize: 44, letterSpacing: 2, marginBottom: 6 }}>{voter}</div>
              <p style={{ color: S.muted, fontSize: 13, fontFamily: BODY }}>Only you should be looking</p>
              <Btn onClick={() => setVoterReady(true)} color={S.accent3} style={{ marginTop: 18 }}>I'm ready 👀</Btn>
            </div>
          ) : (
            <>
              <p style={{ color: S.muted, fontSize: 13, textAlign: "center", marginBottom: 14, fontFamily: BODY }}>Vote for the best answer. You can vote for yourself.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 14 }}>
                {shuffAns.map((a, i) => (
                  <div key={i} onClick={() => setSelVote(a.player)} style={{ background: selVote === a.player ? `${S.accent3}12` : S.card, border: `1px solid ${selVote === a.player ? S.accent3 : S.cardBorder}`, borderRadius: 13, padding: "15px 17px", cursor: "pointer", transition: "all 0.18s" }}>
                    <p style={{ color: S.text, fontSize: 14, lineHeight: 1.6, margin: 0, fontFamily: BODY }}>{a.text}</p>
                  </div>
                ))}
              </div>
              <Btn onClick={submitVote} color={S.accent3} style={{ width: "100%" }} disabled={!selVote}>Lock in vote →</Btn>
            </>
          )}
        </div>
      </Screen>
    );
  }

  if (phase === "results") {
    const counts = tally();
    const sorted = [...answers].sort((a, b) => (counts[b.player] || 0) - (counts[a.player] || 0));
    const maxV = counts[sorted[0]?.player] || 0;
    const minV = counts[sorted[sorted.length - 1]?.player] ?? 0;
    const winners = sorted.filter(a => counts[a.player] === maxV);
    const losers = sorted.filter(a => counts[a.player] === minV && minV < maxV);
    return (
      <Screen><GlowOrb color={S.accent3} />
        <div style={{ maxWidth: 410, width: "100%", position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: 40, textAlign: "center", marginBottom: 6 }}>🏆</div>
          <h2 style={{ fontFamily: DISPLAY, color: S.text, textAlign: "center", fontSize: 48, letterSpacing: 3, marginBottom: 18 }}>RESULTS</h2>
          <div style={{ background: `${S.accent3}06`, border: `1px solid ${S.accent3}22`, borderRadius: 13, padding: "13px 17px", marginBottom: 16 }}>
            <p style={{ color: S.muted, fontSize: 13, margin: 0, lineHeight: 1.6, fontFamily: BODY }}>{question}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 16 }}>
            {sorted.map((a, i) => {
              const v = counts[a.player] || 0; const isW = v === maxV; const isL = v === minV && minV < maxV;
              const col = isW ? S.accent3 : isL ? S.danger : S.muted;
              return (
                <div key={i} style={{ background: isW ? `${S.accent3}0e` : isL ? `${S.danger}0a` : S.card, border: `1px solid ${isW ? S.accent3 : isL ? S.danger : S.cardBorder}35`, borderRadius: 13, padding: "13px 17px", display: "flex", alignItems: "flex-start", gap: 13 }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", flexShrink: 0, background: `${col}12`, border: `1px solid ${col}28`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>{isW ? "🏆" : isL ? "💀" : i + 1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: col, fontSize: 12, fontWeight: 600, letterSpacing: 1, marginBottom: 4, fontFamily: BODY }}>{a.player} · {v} vote{v !== 1 ? "s" : ""}</div>
                    <div style={{ color: S.text, fontSize: 14, lineHeight: 1.5, fontFamily: BODY }}>{a.text}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ background: S.card, border: `1px solid ${S.cardBorder}`, borderRadius: 14, padding: 17, marginBottom: 16 }}>
            {winners.length > 0 && <p style={{ color: S.accent3, fontSize: 14, fontWeight: 600, margin: "0 0 6px", lineHeight: 1.7, fontFamily: BODY }}>🏆 {winners.map(w => w.player).join(" & ")} — give out 2 sips!</p>}
            {losers.length > 0 ? <p style={{ color: S.danger, fontSize: 14, fontWeight: 600, margin: 0, lineHeight: 1.7, fontFamily: BODY }}>💀 {losers.map(l => l.player).join(" & ")} — drink 2!</p>
              : <p style={{ color: S.muted, fontSize: 13, margin: 0, fontFamily: BODY }}>It's a tie — everyone gives out 1 🤝</p>}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Btn onClick={onBack} color="#666" style={{ flex: 1 }}>Menu</Btn>
            <Btn onClick={() => { setSubIdx(i => i + 1); setPhase("intro"); }} color={S.accent3} style={{ flex: 1 }}>Next Round →</Btn>
          </div>
        </div>
      </Screen>
    );
  }
  return null;
}

// ═══════════════════════════════════════════════════════════════════════════
// LOBBY FLOW
// ═══════════════════════════════════════════════════════════════════════════

// ── LOBBY HOME ────────────────────────────────────────────────────────────
function LobbyHome({ onBack, onCreated, onJoined }) {
  return (
    <Screen>
      <GlowOrb color={S.accent2} />
      <div style={{ maxWidth: 380, width: "100%", position: "relative", zIndex: 1 }}>
        <BackBtn onClick={onBack} />
        <h2 style={{ fontFamily: DISPLAY, color: S.text, textAlign: "center", fontSize: 46, letterSpacing: 3, marginBottom: 4 }}>LOBBY</h2>
        <p style={{ color: S.muted, textAlign: "center", fontSize: 13, marginBottom: 30, fontFamily: BODY }}>Create a room or join one with a code</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <ModePickCard emoji="✨" title="CREATE ROOM" color={S.accent2} desc="Start a new game and share the room code with your friends." onClick={onCreated} />
          <ModePickCard emoji="🔑" title="JOIN ROOM" color={S.accent1} desc="Enter a room code to join a game someone else has created." onClick={onJoined} />
        </div>
      </div>
    </Screen>
  );
}

// ── LOBBY CREATE ──────────────────────────────────────────────────────────
function LobbyCreate({ onBack, onCreated }) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const create = async () => {
    if (!name.trim()) return;
    setLoading(true); setError("");
    try {
      let code = genCode();
      // ensure unique
      const existing = await get(ref(db, `rooms/${code}`));
      if (existing.exists()) code = genCode();
      await set(ref(db, `rooms/${code}`), {
        host: name.trim(),
        createdAt: Date.now(),
        players: { [name.trim()]: 0 },
        phase: "lobby",
        mode: null,
      });
      onCreated(code, name.trim());
    } catch (e) {
      setError("Failed to create room. Check your connection."); setLoading(false);
    }
  };

  return (
    <Screen>
      <GlowOrb color={S.accent2} />
      <div style={{ maxWidth: 360, textAlign: "center", position: "relative", zIndex: 1 }}>
        <BackBtn onClick={onBack} />
        <div style={{ fontSize: 40, marginBottom: 10 }}>✨</div>
        <h2 style={{ fontFamily: DISPLAY, color: S.text, fontSize: 44, letterSpacing: 3, marginBottom: 24 }}>CREATE ROOM</h2>
        <input value={name} onChange={e => setName(e.target.value)} onKeyDown={e => e.key === "Enter" && create()} placeholder="Your name" maxLength={14}
          style={{ width: "100%", background: S.card, border: `1px solid ${S.accent2}40`, borderRadius: 12, padding: "14px 16px", color: S.text, fontSize: 17, fontFamily: BODY, outline: "none", marginBottom: 14, boxSizing: "border-box" }} />
        {error && <p style={{ color: S.danger, fontSize: 13, marginBottom: 12, fontFamily: BODY }}>{error}</p>}
        <Btn onClick={create} color={S.accent2} style={{ width: "100%", fontSize: 15 }} disabled={!name.trim() || loading}>
          {loading ? "Creating…" : "Create Room →"}
        </Btn>
      </div>
    </Screen>
  );
}

// ── LOBBY JOIN ────────────────────────────────────────────────────────────
function LobbyJoin({ onBack, onJoined }) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const join = async () => {
    if (!name.trim() || code.length !== 4) return;
    setLoading(true); setError("");
    try {
      const snap = await get(ref(db, `rooms/${code.toUpperCase()}`));
      if (!snap.exists()) { setError("Room not found. Check the code."); setLoading(false); return; }
      const room = snap.val();
      const playerCount = room.players ? Object.keys(room.players).length : 0;
      if (room.players?.[name.trim()] !== undefined) {
        // rejoining
        onJoined(code.toUpperCase(), name.trim()); return;
      }
      await update(ref(db, `rooms/${code.toUpperCase()}/players`), { [name.trim()]: playerCount });
      onJoined(code.toUpperCase(), name.trim());
    } catch (e) {
      setError("Failed to join. Check your connection."); setLoading(false);
    }
  };

  return (
    <Screen>
      <GlowOrb color={S.accent1} />
      <div style={{ maxWidth: 360, textAlign: "center", position: "relative", zIndex: 1 }}>
        <BackBtn onClick={onBack} />
        <div style={{ fontSize: 40, marginBottom: 10 }}>🔑</div>
        <h2 style={{ fontFamily: DISPLAY, color: S.text, fontSize: 44, letterSpacing: 3, marginBottom: 24 }}>JOIN ROOM</h2>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" maxLength={14}
          style={{ width: "100%", background: S.card, border: `1px solid ${S.accent1}40`, borderRadius: 12, padding: "14px 16px", color: S.text, fontSize: 17, fontFamily: BODY, outline: "none", marginBottom: 12, boxSizing: "border-box" }} />
        <input value={code} onChange={e => setCode(e.target.value.toUpperCase().slice(0, 4))} placeholder="ROOM CODE" maxLength={4}
          style={{ width: "100%", background: S.card, border: `1px solid ${S.accent1}40`, borderRadius: 12, padding: "14px 16px", color: S.accent1, fontSize: 26, fontFamily: DISPLAY, letterSpacing: 8, outline: "none", marginBottom: 14, boxSizing: "border-box", textAlign: "center" }} />
        {error && <p style={{ color: S.danger, fontSize: 13, marginBottom: 12, fontFamily: BODY }}>{error}</p>}
        <Btn onClick={join} color={S.accent1} style={{ width: "100%", fontSize: 15 }} disabled={!name.trim() || code.length !== 4 || loading}>
          {loading ? "Joining…" : "Join Room →"}
        </Btn>
      </div>
    </Screen>
  );
}

// ── LOBBY WAITING ROOM ────────────────────────────────────────────────────
function LobbyWaiting({ roomCode, myName, onBack }) {
  const roomData = useRoom(roomCode);
  const players = getPlayers(roomData);
  const isHost = roomData?.host === myName;

  // Host picks mode and starts
  const startGame = (mode) => writeRoom(roomCode, { mode, phase: `${mode}_start` });

  if (!roomData) return (
    <Screen><GlowOrb color={S.accent2} />
      <div style={{ textAlign: "center", zIndex: 1, position: "relative" }}>
        <div style={{ fontSize: 32, marginBottom: 12 }}>⏳</div>
        <p style={{ color: S.muted, fontFamily: BODY }}>Connecting…</p>
      </div>
    </Screen>
  );

  // If game has started, hand off to game component (handled in parent)
  return (
    <Screen>
      <GlowOrb color={S.accent2} />
      <div style={{ maxWidth: 400, width: "100%", position: "relative", zIndex: 1 }}>
        <BackBtn onClick={onBack} />
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <p style={{ color: S.muted, fontSize: 11, letterSpacing: 3, marginBottom: 6, fontWeight: 600 }}>ROOM CODE</p>
          <div style={{ fontFamily: DISPLAY, color: S.accent2, fontSize: 64, letterSpacing: 8 }}>{roomCode}</div>
          <p style={{ color: S.muted, fontSize: 13, fontFamily: BODY, marginTop: 4 }}>Share this code with your friends</p>
        </div>

        <div style={{ background: S.card, border: `1px solid ${S.cardBorder}`, borderRadius: 16, padding: 20, marginBottom: 24 }}>
          <p style={{ color: S.muted, fontSize: 11, letterSpacing: 2, marginBottom: 14, fontWeight: 600 }}>PLAYERS JOINED — {players.length}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {players.map((p, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, background: `${S.accent2}12`, border: `1px solid ${S.accent2}28`, borderRadius: 20, padding: "6px 14px" }}>
                {p === roomData.host && <span style={{ fontSize: 12 }}>👑</span>}
                <span style={{ color: `${S.accent2}cc`, fontSize: 13, fontWeight: 500, fontFamily: BODY }}>{p}</span>
                {p === myName && <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 11 }}>(you)</span>}
              </div>
            ))}
          </div>
          {players.length < 2 && <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 12, marginTop: 12, fontFamily: BODY }}>Waiting for more players to join…</p>}
        </div>

        {isHost && players.length >= 2 && (
          <>
            <p style={{ color: S.muted, fontSize: 13, textAlign: "center", marginBottom: 14, fontFamily: BODY }}>Pick a game mode to start:</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { key: "imposter", emoji: "🕵️", label: "IMPOSTER", color: S.accent1 },
                { key: "id", emoji: "☠️", label: "ID GAME", color: S.accent2 },
                { key: "hotseat", emoji: "🔥", label: "HOT SEAT", color: S.accent3 },
              ].map(m => (
                <Btn key={m.key} onClick={() => startGame(m.key)} color={m.color} style={{ width: "100%", fontSize: 15 }}>
                  {m.emoji} {m.label}
                </Btn>
              ))}
            </div>
          </>
        )}
        {!isHost && <p style={{ color: S.muted, fontSize: 14, textAlign: "center", fontFamily: BODY }}>Waiting for <strong style={{ color: S.accent2 }}>{roomData.host}</strong> to start the game…</p>}
      </div>
    </Screen>
  );
}

// ── LOBBY: IMPOSTER ───────────────────────────────────────────────────────
function LobbyImposter({ roomCode, myName, onBack }) {
  const roomData = useRoom(roomCode);
  const players = getPlayers(roomData);
  const isHost = roomData?.host === myName;
  const [showMyCard, setShowMyCard] = useState(false);
  const [usedRounds, setUsedRounds] = useState([]);

  const startRound = () => {
    const pool = IMPOSTER_ROUNDS.filter((_, i) => !usedRounds.includes(i));
    const arr = pool.length ? pool : IMPOSTER_ROUNDS;
    const pick = arr[Math.floor(Math.random() * arr.length)];
    setUsedRounds(u => [...u, IMPOSTER_ROUNDS.indexOf(pick)]);
    const imposterName = players[Math.floor(Math.random() * players.length)];
    writeRoom(roomCode, {
      phase: "imposter_cards",
      imp_imposterName: imposterName,
      imp_realWord: pick.real,
      imp_imposterWord: pick.imposter,
    });
    setShowMyCard(false);
  };

  const phase = roomData?.phase;

  if (!roomData) return <Screen><GlowOrb color={S.accent1} /><p style={{ color: S.muted, fontFamily: BODY, zIndex: 1, position: "relative" }}>Connecting…</p></Screen>;

  // Intro / start
  if (phase === "imposter_start") return (
    <Screen><GlowOrb color={S.accent1} />
      <div style={{ maxWidth: 360, textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 44, marginBottom: 10 }}>🕵️</div>
        <h2 style={{ fontFamily: DISPLAY, color: S.text, fontSize: 48, letterSpacing: 3, marginBottom: 20 }}>IMPOSTER</h2>
        <div style={{ background: S.card, borderRadius: 16, padding: 22, marginBottom: 22 }}>
          <StepList color={S.accent1} steps={["Each player sees their card privately on their own phone", "Everyone gets the SAME word… except the Imposter", "Take turns giving ONE clue out loud", "Group votes on who the Imposter is", "Caught → drinks 3    Survived → everyone else drinks 2"]} />
        </div>
        {isHost
          ? <Btn onClick={startRound} style={{ width: "100%", fontSize: 15 }}>Deal Cards 🔥</Btn>
          : <p style={{ color: S.muted, fontFamily: BODY }}>Waiting for {roomData.host} to deal…</p>}
      </div>
    </Screen>
  );

  // Cards phase — each player sees their own card
  if (phase === "imposter_cards") {
    const isImp = roomData.imp_imposterName === myName;
    const myWord = isImp ? roomData.imp_imposterWord : roomData.imp_realWord;
    return (
      <Screen><GlowOrb color={S.accent1} />
        <div style={{ maxWidth: 360, textAlign: "center", position: "relative", zIndex: 1 }}>
          <p style={{ color: S.muted, fontSize: 11, letterSpacing: 2, marginBottom: 16, fontWeight: 600 }}>YOUR CARD — {myName.toUpperCase()}</p>
          <div style={{ background: isImp ? `${S.danger}0e` : `${S.accent1}08`, border: `1px solid ${(isImp ? S.danger : S.accent1)}40`, borderRadius: 18, padding: "34px 22px", marginBottom: 20 }}>
            <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 11, letterSpacing: 3, color: isImp ? S.danger : S.accent1, marginBottom: 14 }}>{isImp ? "🚨 YOU ARE THE IMPOSTER" : "✅ YOU ARE A CIVILIAN"}</div>
            {!showMyCard
              ? <button onClick={() => setShowMyCard(true)} style={{ background: "none", border: `1px dashed ${(isImp ? S.danger : S.accent1)}38`, borderRadius: 10, padding: "13px 26px", color: S.muted, cursor: "pointer", fontSize: 13, fontFamily: BODY }}>Tap to reveal your word</button>
              : <div style={{ fontFamily: DISPLAY, color: S.text, fontSize: 48, letterSpacing: 2 }}>{myWord}</div>}
          </div>
          {showMyCard && <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 12, marginBottom: 20, fontFamily: BODY }}>{isImp ? "Bluff hard. Don't get caught." : "Give a clue. Don't make it obvious."}</p>}
          {isHost && showMyCard && <Btn onClick={() => writeRoom(roomCode, { phase: "imposter_discuss" })} style={{ width: "100%" }}>Everyone's seen their card →</Btn>}
          {!isHost && <p style={{ color: S.muted, fontSize: 13, fontFamily: BODY, marginTop: 8 }}>Waiting for everyone to see their card…</p>}
        </div>
      </Screen>
    );
  }

  // Discussion
  if (phase === "imposter_discuss") return (
    <Screen><GlowOrb color={S.accent1} />
      <div style={{ maxWidth: 360, textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 40, marginBottom: 10 }}>🗣️</div>
        <h2 style={{ fontFamily: DISPLAY, color: S.text, fontSize: 40, letterSpacing: 2, marginBottom: 12 }}>DISCUSS</h2>
        <p style={{ color: S.muted, marginBottom: 20, lineHeight: 1.7, fontSize: 14, fontFamily: BODY }}>Go around — each person gives <strong style={{ color: S.accent1 }}>one clue</strong> about their word. Then vote out loud who the Imposter is.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginBottom: 22 }}>
          {players.map((p, i) => <PlayerChip key={i} name={p} color={S.accent1} />)}
        </div>
        {isHost
          ? <Btn onClick={() => writeRoom(roomCode, { phase: "imposter_result" })} style={{ width: "100%", fontSize: 15 }}>Reveal Imposter 🎭</Btn>
          : <p style={{ color: S.muted, fontFamily: BODY }}>Waiting for {roomData.host} to reveal…</p>}
      </div>
    </Screen>
  );

  // Result
  if (phase === "imposter_result") return (
    <Screen><GlowOrb color={S.danger} />
      <div style={{ maxWidth: 360, textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 48, marginBottom: 10 }}>🚨</div>
        <p style={{ color: S.muted, fontSize: 11, letterSpacing: 3, marginBottom: 6, fontWeight: 600 }}>THE IMPOSTER WAS</p>
        <h2 style={{ fontFamily: DISPLAY, color: S.danger, fontSize: 58, letterSpacing: 3, margin: "0 0 14px" }}>{roomData.imp_imposterName}</h2>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 18 }}>
          <Tag color={S.accent1}>Their word: {roomData.imp_imposterWord}</Tag>
          <Tag color="#555">Real: {roomData.imp_realWord}</Tag>
        </div>
        <div style={{ background: S.card, borderRadius: 14, border: `1px solid ${S.cardBorder}`, padding: 18, marginBottom: 18 }}>
          <p style={{ color: S.muted, fontSize: 14, margin: 0, lineHeight: 1.9, fontFamily: BODY }}>
            👥 Group caught them → <strong style={{ color: S.danger }}>{roomData.imp_imposterName} drinks 3</strong><br />
            🎭 Imposter survived → <strong style={{ color: S.accent2 }}>everyone else drinks 2</strong>
          </p>
        </div>
        {isHost && (
          <div style={{ display: "flex", gap: 10 }}>
            <Btn onClick={() => writeRoom(roomCode, { phase: "lobby", mode: null })} color="#666" style={{ flex: 1 }}>Menu</Btn>
            <Btn onClick={startRound} style={{ flex: 1 }}>Next Round →</Btn>
          </div>
        )}
        {!isHost && <p style={{ color: S.muted, fontFamily: BODY }}>Waiting for {roomData.host}…</p>}
      </div>
    </Screen>
  );

  return null;
}

// ── LOBBY: ID GAME ────────────────────────────────────────────────────────
function LobbyIDGame({ roomCode, myName, onBack }) {
  const roomData = useRoom(roomCode);
  const players = getPlayers(roomData);
  const isHost = roomData?.host === myName;
  const [usedQs, setUsedQs] = useState([]);
  const [showQ, setShowQ] = useState(false);
  const [pickedLocal, setPickedLocal] = useState(null);

  const drawerIdx = roomData?.id_drawerIdx ?? 0;
  const drawer = players[drawerIdx % Math.max(players.length, 1)];
  const isDrawer = myName === drawer;
  const phase = roomData?.phase;

  const dealCard = () => {
    const pool = ID_QUESTIONS.filter((_, i) => !usedQs.includes(i));
    const arr = pool.length ? pool : ID_QUESTIONS;
    const idx = Math.floor(Math.random() * arr.length);
    const q = arr[idx];
    setUsedQs(u => [...u, ID_QUESTIONS.indexOf(q)]);
    const decoys = shuffle(ID_QUESTIONS.filter(x => x !== q)).slice(0, 2);
    const opts = shuffle([{ text: q, real: true }, ...decoys.map(d => ({ text: d, real: false }))]);
    writeRoom(roomCode, {
      phase: "id_secret",
      id_question: q,
      id_options: Object.fromEntries(opts.map((o, i) => [i, o])),
      id_pickedPlayer: null,
      id_votes: null,
      id_revealed: false,
    });
    setShowQ(false);
    setPickedLocal(null);
  };

  const lockInPick = () => {
    if (!pickedLocal) return;
    writeRoom(roomCode, { id_pickedPlayer: pickedLocal, phase: "id_guess" });
  };

  const submitVote = (optIdx) => {
    update(ref(db, `rooms/${roomCode}/id_votes`), { [myName]: optIdx });
  };

  const revealResult = () => writeRoom(roomCode, { id_revealed: true, phase: "id_result" });

  const opts = roomData?.id_options ? Object.values(roomData.id_options) : [];
  const myVote = roomData?.id_votes?.[myName] ?? null;
  const totalVotes = roomData?.id_votes ? Object.keys(roomData.id_votes).length : 0;

  if (!roomData) return <Screen><GlowOrb color={S.accent2} /><p style={{ color: S.muted, fontFamily: BODY, zIndex: 1, position: "relative" }}>Connecting…</p></Screen>;

  if (phase === "id_start") return (
    <Screen><GlowOrb color={S.accent2} />
      <div style={{ maxWidth: 360, textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 44, marginBottom: 10 }}>☠️</div>
        <h2 style={{ fontFamily: DISPLAY, color: S.text, fontSize: 48, letterSpacing: 3, marginBottom: 20 }}>ID GAME</h2>
        <div style={{ background: S.card, borderRadius: 16, padding: 22, marginBottom: 22 }}>
          <StepList color={S.accent2} steps={[`${drawer} draws a card — only they see the question`, "They secretly pick who it applies to", "Everyone sees WHO was picked — not the question", "Vote on your own phone — 3 options, 1 is real", "Right → drawer drinks 3    Wrong → everyone else drinks 2"]} />
        </div>
        {isHost
          ? <Btn onClick={dealCard} color={S.accent2} style={{ width: "100%", fontSize: 15 }}>Deal Card to {drawer} 🃏</Btn>
          : <p style={{ color: S.muted, fontFamily: BODY }}>Waiting for {roomData.host} to deal…</p>}
      </div>
    </Screen>
  );

  if (phase === "id_secret") return (
    <Screen><GlowOrb color={S.accent2} />
      <div style={{ maxWidth: 360, textAlign: "center", position: "relative", zIndex: 1 }}>
        {isDrawer ? (
          <>
            <p style={{ color: S.muted, fontSize: 11, letterSpacing: 2, marginBottom: 16, fontWeight: 600 }}>YOUR QUESTION, {myName.toUpperCase()}</p>
            {!showQ ? (
              <div style={{ background: S.card, border: `1px solid ${S.accent2}38`, borderRadius: 18, padding: "48px 22px", marginBottom: 18 }}>
                <div style={{ fontSize: 38, marginBottom: 12 }}>☠️</div>
                <Btn onClick={() => setShowQ(true)} color={S.accent2} style={{ width: "100%" }}>Show my card 👀</Btn>
              </div>
            ) : (
              <>
                <div style={{ background: `${S.accent2}08`, border: `1px solid ${S.accent2}35`, borderRadius: 16, padding: "24px 20px", marginBottom: 14 }}>
                  <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 10, letterSpacing: 3, marginBottom: 10, fontWeight: 600 }}>YOUR QUESTION</p>
                  <p style={{ color: S.text, fontSize: "clamp(15px,4vw,18px)", lineHeight: 1.7, margin: 0, fontFamily: BODY }}>{roomData.id_question}</p>
                </div>
                <p style={{ color: S.muted, fontSize: 13, marginBottom: 14, fontFamily: BODY }}>Pick who this fits best. Don't tell anyone the question!</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 14 }}>
                  {players.filter(p => p !== myName).map((p, i) => (
                    <div key={i} onClick={() => setPickedLocal(p)} style={{ background: pickedLocal === p ? `${S.accent2}18` : S.card, border: `1px solid ${pickedLocal === p ? S.accent2 : S.cardBorder}`, borderRadius: 11, padding: "13px 17px", cursor: "pointer", color: pickedLocal === p ? S.accent2 : S.text, fontFamily: BODY, fontSize: 16, fontWeight: 500, transition: "all 0.18s" }}>
                      {pickedLocal === p ? "✓  " : ""}{p}
                    </div>
                  ))}
                </div>
                <Btn onClick={lockInPick} color={S.accent2} style={{ width: "100%" }} disabled={!pickedLocal}>Lock in {pickedLocal || "someone"} →</Btn>
              </>
            )}
          </>
        ) : (
          <div style={{ background: S.card, border: `1px solid ${S.accent2}38`, borderRadius: 18, padding: "60px 24px", textAlign: "center" }}>
            <div style={{ fontSize: 44, marginBottom: 12 }}>⏳</div>
            <div style={{ fontFamily: DISPLAY, color: S.accent2, fontSize: 36, letterSpacing: 2, marginBottom: 8 }}>{drawer}</div>
            <p style={{ color: S.muted, fontFamily: BODY }}>is choosing someone…</p>
          </div>
        )}
      </div>
    </Screen>
  );

  if (phase === "id_guess") return (
    <Screen><GlowOrb color={S.accent2} />
      <div style={{ maxWidth: 390, width: "100%", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 18 }}>
          <p style={{ color: S.muted, fontSize: 11, letterSpacing: 2, marginBottom: 10, fontWeight: 600 }}>EVERYONE</p>
          <div style={{ background: `${S.accent2}08`, border: `1px solid ${S.accent2}35`, borderRadius: 14, padding: "16px 22px", marginBottom: 8 }}>
            <p style={{ color: S.muted, fontSize: 12, margin: "0 0 4px", fontFamily: BODY }}>{drawer} chose…</p>
            <div style={{ fontFamily: DISPLAY, color: S.accent2, fontSize: 42, letterSpacing: 2 }}>{roomData.id_pickedPlayer}</div>
          </div>
          <p style={{ color: "rgba(255,255,255,0.22)", fontSize: 13, fontFamily: BODY }}>Which question made {drawer} pick {roomData.id_pickedPlayer}?</p>
          <p style={{ color: S.muted, fontSize: 12, marginTop: 4, fontFamily: BODY }}>{totalVotes} / {players.length} voted</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 18 }}>
          {opts.map((opt, i) => {
            const voted = myVote === i;
            return (
              <div key={i} onClick={() => !voted && submitVote(i)} style={{ background: voted ? `${S.accent2}12` : S.card, border: `1px solid ${voted ? S.accent2 : S.cardBorder}`, borderRadius: 13, padding: "14px 17px", cursor: voted ? "default" : "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 27, height: 27, borderRadius: "50%", flexShrink: 0, background: `${voted ? S.accent2 : S.cardBorder}18`, border: `1px solid ${voted ? S.accent2 : S.cardBorder}45`, display: "flex", alignItems: "center", justifyContent: "center", color: voted ? S.accent2 : S.muted, fontSize: 12, fontFamily: BODY, fontWeight: 700 }}>
                  {voted ? "✓" : ["A", "B", "C"][i]}
                </div>
                <span style={{ color: voted ? S.text : S.muted, fontSize: 14, lineHeight: 1.5, fontFamily: BODY }}>{opt.text}</span>
              </div>
            );
          })}
        </div>
        {myVote !== null && <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 13, textAlign: "center", fontFamily: BODY, marginBottom: 12 }}>Your vote is locked in ✓</p>}
        {isHost && totalVotes === players.length && <Btn onClick={revealResult} color={S.accent2} style={{ width: "100%", fontSize: 15 }}>Reveal Result 🎭</Btn>}
        {isHost && totalVotes < players.length && <p style={{ color: S.muted, textAlign: "center", fontSize: 13, fontFamily: BODY }}>Waiting for all votes… ({players.length - totalVotes} remaining)</p>}
      </div>
    </Screen>
  );

  if (phase === "id_result") {
    // tally votes
    const voteCounts = opts.map((_, i) => Object.values(roomData.id_votes || {}).filter(v => v === i).length);
    const winnerIdx = voteCounts.indexOf(Math.max(...voteCounts));
    const groupWasRight = opts[winnerIdx]?.real;
    return (
      <Screen><GlowOrb color={groupWasRight ? S.accent3 : S.danger} />
        <div style={{ maxWidth: 380, width: "100%", textAlign: "center", position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: 48, marginBottom: 10 }}>{groupWasRight ? "🎯" : "💀"}</div>
          <h2 style={{ fontFamily: DISPLAY, color: groupWasRight ? S.accent3 : S.danger, fontSize: 48, letterSpacing: 3, marginBottom: 20 }}>{groupWasRight ? "CORRECT!" : "WRONG!"}</h2>
          <div style={{ background: S.card, border: `1px solid ${S.cardBorder}`, borderRadius: 16, padding: 20, marginBottom: 16 }}>
            <p style={{ color: S.muted, fontSize: 12, margin: "0 0 8px", fontFamily: BODY }}>THE REAL QUESTION WAS</p>
            <p style={{ color: S.text, fontSize: "clamp(14px,3.5vw,17px)", lineHeight: 1.7, margin: 0, fontFamily: BODY }}>{roomData.id_question}</p>
          </div>
          <div style={{ background: groupWasRight ? "#22c55e0e" : `${S.danger}0e`, border: `1px solid ${groupWasRight ? "#22c55e" : S.danger}38`, borderRadius: 14, padding: 18, marginBottom: 18 }}>
            <p style={{ color: groupWasRight ? "#22c55e" : S.danger, fontSize: 16, fontWeight: 600, margin: 0, fontFamily: BODY }}>
              {groupWasRight ? <><strong>{drawer}</strong> drinks 3 🍺</> : <>Everyone except <strong>{drawer}</strong> drinks 2 🍺</>}
            </p>
          </div>
          {isHost && (
            <div style={{ display: "flex", gap: 10 }}>
              <Btn onClick={() => writeRoom(roomCode, { phase: "lobby", mode: null })} color="#666" style={{ flex: 1 }}>Menu</Btn>
              <Btn onClick={() => { writeRoom(roomCode, { phase: "id_start", id_drawerIdx: (drawerIdx + 1) % players.length }); }} color={S.accent2} style={{ flex: 1 }}>Next →</Btn>
            </div>
          )}
          {!isHost && <p style={{ color: S.muted, fontFamily: BODY }}>Waiting for {roomData.host}…</p>}
        </div>
      </Screen>
    );
  }
  return null;
}

// ── LOBBY: HOT SEAT ───────────────────────────────────────────────────────
function LobbyHotSeat({ roomCode, myName, onBack }) {
  const roomData = useRoom(roomCode);
  const players = getPlayers(roomData);
  const isHost = roomData?.host === myName;
  const [usedQs, setUsedQs] = useState([]);
  const [myAnswer, setMyAnswer] = useState("");
  const [myVote, setMyVote] = useState(null);
  const phase = roomData?.phase;

  const startRound = () => {
    const subIdx = roomData?.hs_subjectIdx ?? 0;
    const sub = players[subIdx % players.length];
    const pool = HOT_SEAT_QUESTIONS.filter((_, i) => !usedQs.includes(i));
    const arr = pool.length ? pool : HOT_SEAT_QUESTIONS;
    const qIdx = Math.floor(Math.random() * arr.length);
    const q = arr[qIdx];
    setUsedQs(u => [...u, HOT_SEAT_QUESTIONS.indexOf(q)]);
    writeRoom(roomCode, {
      phase: "hs_answering",
      hs_question: q.replace("[NAME]", sub),
      hs_subject: sub,
      hs_answers: null,
      hs_votes: null,
      hs_shuffledOrder: null,
    });
    setMyAnswer(""); setMyVote(null);
  };

  const submitAnswer = () => {
    if (!myAnswer.trim()) return;
    update(ref(db, `rooms/${roomCode}/hs_answers`), { [myName]: myAnswer.trim() });
    setMyAnswer("");
  };

  const hasSubmittedAnswer = !!roomData?.hs_answers?.[myName];
  const answersCount = roomData?.hs_answers ? Object.keys(roomData.hs_answers).length : 0;

  const startVoting = () => {
    const answers = roomData.hs_answers || {};
    const shuffled = shuffle(Object.keys(answers));
    writeRoom(roomCode, {
      phase: "hs_voting",
      hs_shuffledOrder: Object.fromEntries(shuffled.map((n, i) => [i, n])),
    });
  };

  const submitVote = (playerName) => {
    if (myVote) return;
    setMyVote(playerName);
    update(ref(db, `rooms/${roomCode}/hs_votes`), { [myName]: playerName });
  };

  const hasVoted = !!roomData?.hs_votes?.[myName];
  const votesCount = roomData?.hs_votes ? Object.keys(roomData.hs_votes).length : 0;

  const showResults = () => writeRoom(roomCode, { phase: "hs_results" });

  const shuffledOrder = roomData?.hs_shuffledOrder ? Object.values(roomData.hs_shuffledOrder) : [];
  const answers = roomData?.hs_answers || {};
  const votes = roomData?.hs_votes || {};

  const tally = () => {
    const c = {};
    Object.keys(answers).forEach(n => { c[n] = 0; });
    Object.values(votes).forEach(v => { c[v] = (c[v] || 0) + 1; });
    return c;
  };

  if (!roomData) return <Screen><GlowOrb color={S.accent3} /><p style={{ color: S.muted, fontFamily: BODY, zIndex: 1, position: "relative" }}>Connecting…</p></Screen>;

  if (phase === "hotseat_start") return (
    <Screen><GlowOrb color={S.accent3} />
      <div style={{ maxWidth: 360, textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 44, marginBottom: 10 }}>🔥</div>
        <h2 style={{ fontFamily: DISPLAY, color: S.text, fontSize: 48, letterSpacing: 3, marginBottom: 20 }}>HOT SEAT</h2>
        <div style={{ background: S.card, borderRadius: 16, padding: 22, marginBottom: 22 }}>
          <StepList color={S.accent3} steps={[`A question about someone is shown to everyone`, "Type your answer privately on your own phone", "Everyone votes for their favourite answer", "Most votes → gives out 2 sips", "Fewest votes → drinks 2"]} />
        </div>
        {isHost
          ? <Btn onClick={startRound} color={S.accent3} style={{ width: "100%", fontSize: 15 }}>Start Round 🔥</Btn>
          : <p style={{ color: S.muted, fontFamily: BODY }}>Waiting for {roomData.host} to start…</p>}
      </div>
    </Screen>
  );

  if (phase === "hs_answering") return (
    <Screen><GlowOrb color={S.accent3} />
      <div style={{ maxWidth: 390, width: "100%", position: "relative", zIndex: 1 }}>
        <div style={{ background: `${S.accent3}06`, border: `1px solid ${S.accent3}28`, borderRadius: 14, padding: "18px 16px", marginBottom: 16 }}>
          <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 10, letterSpacing: 3, margin: "0 0 8px", fontWeight: 600 }}>THE QUESTION</p>
          <p style={{ color: S.text, fontSize: "clamp(14px,3.5vw,17px)", lineHeight: 1.7, margin: 0, fontFamily: BODY }}>{roomData.hs_question}</p>
        </div>
        {!hasSubmittedAnswer ? (
          <>
            <textarea value={myAnswer} onChange={e => setMyAnswer(e.target.value)} placeholder="Type your answer privately…" maxLength={120} rows={3}
              style={{ width: "100%", background: S.card, border: `1px solid ${S.accent3}38`, borderRadius: 11, padding: "13px 15px", color: S.text, fontSize: 15, fontFamily: BODY, outline: "none", resize: "none", marginBottom: 10, boxSizing: "border-box" }} />
            <p style={{ color: "rgba(255,255,255,0.14)", fontSize: 11, textAlign: "right", marginBottom: 14 }}>{myAnswer.length}/120</p>
            <Btn onClick={submitAnswer} color={S.accent3} style={{ width: "100%" }} disabled={!myAnswer.trim()}>Submit Answer →</Btn>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>✅</div>
            <p style={{ color: S.accent3, fontFamily: BODY, fontSize: 16, fontWeight: 600 }}>Answer submitted!</p>
            <p style={{ color: S.muted, fontFamily: BODY, fontSize: 13, marginTop: 6 }}>{answersCount} / {players.length} submitted</p>
          </div>
        )}
        {isHost && answersCount > 0 && (
          <div style={{ marginTop: 20, borderTop: `1px solid ${S.cardBorder}`, paddingTop: 16 }}>
            <p style={{ color: S.muted, fontSize: 12, textAlign: "center", marginBottom: 10, fontFamily: BODY }}>{answersCount}/{players.length} answered</p>
            <Btn onClick={startVoting} color={S.accent3} style={{ width: "100%" }}>Start Voting →</Btn>
          </div>
        )}
      </div>
    </Screen>
  );

  if (phase === "hs_voting") return (
    <Screen><GlowOrb color={S.accent3} />
      <div style={{ maxWidth: 390, width: "100%", position: "relative", zIndex: 1 }}>
        <p style={{ color: S.muted, fontSize: 11, letterSpacing: 2, textAlign: "center", marginBottom: 14, fontWeight: 600 }}>VOTE FOR THE BEST ANSWER</p>
        <div style={{ background: `${S.accent3}06`, border: `1px solid ${S.accent3}22`, borderRadius: 13, padding: "12px 16px", marginBottom: 14 }}>
          <p style={{ color: S.muted, fontSize: 12, margin: 0, fontFamily: BODY }}>{roomData.hs_question}</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 14 }}>
          {shuffledOrder.map((playerName, i) => {
            const voted = myVote === playerName || (hasVoted && roomData.hs_votes?.[myName] === playerName);
            return (
              <div key={i} onClick={() => !hasVoted && submitVote(playerName)} style={{ background: voted ? `${S.accent3}12` : S.card, border: `1px solid ${voted ? S.accent3 : S.cardBorder}`, borderRadius: 13, padding: "15px 17px", cursor: hasVoted ? "default" : "pointer", transition: "all 0.18s" }}>
                <p style={{ color: S.text, fontSize: 14, lineHeight: 1.6, margin: 0, fontFamily: BODY }}>{answers[playerName]}</p>
              </div>
            );
          })}
        </div>
        {hasVoted && <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 13, textAlign: "center", fontFamily: BODY, marginBottom: 12 }}>Your vote is locked in ✓ ({votesCount}/{players.length} voted)</p>}
        {isHost && votesCount === players.length && <Btn onClick={showResults} color={S.accent3} style={{ width: "100%", fontSize: 15 }}>Show Results 🏆</Btn>}
        {isHost && votesCount < players.length && <p style={{ color: S.muted, textAlign: "center", fontSize: 13, fontFamily: BODY }}>Waiting for votes… ({players.length - votesCount} remaining)</p>}
      </div>
    </Screen>
  );

  if (phase === "hs_results") {
    const counts = tally();
    const sorted = Object.entries(answers).sort(([, ], [b]) => (counts[b] || 0) - (counts[answers[b] ? b : b] || 0))
      .sort(([a], [b]) => (counts[b] || 0) - (counts[a] || 0));
    const maxV = Math.max(...Object.values(counts));
    const minV = Math.min(...Object.values(counts));
    const winners = sorted.filter(([n]) => counts[n] === maxV);
    const losers = sorted.filter(([n]) => counts[n] === minV && minV < maxV);
    return (
      <Screen><GlowOrb color={S.accent3} />
        <div style={{ maxWidth: 410, width: "100%", position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: 40, textAlign: "center", marginBottom: 6 }}>🏆</div>
          <h2 style={{ fontFamily: DISPLAY, color: S.text, textAlign: "center", fontSize: 48, letterSpacing: 3, marginBottom: 18 }}>RESULTS</h2>
          <div style={{ background: `${S.accent3}06`, border: `1px solid ${S.accent3}22`, borderRadius: 13, padding: "13px 17px", marginBottom: 16 }}>
            <p style={{ color: S.muted, fontSize: 13, margin: 0, lineHeight: 1.6, fontFamily: BODY }}>{roomData.hs_question}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 16 }}>
            {sorted.map(([playerName, answerText], i) => {
              const v = counts[playerName] || 0; const isW = v === maxV; const isL = v === minV && minV < maxV;
              const col = isW ? S.accent3 : isL ? S.danger : S.muted;
              return (
                <div key={i} style={{ background: isW ? `${S.accent3}0e` : isL ? `${S.danger}0a` : S.card, border: `1px solid ${isW ? S.accent3 : isL ? S.danger : S.cardBorder}35`, borderRadius: 13, padding: "13px 17px", display: "flex", alignItems: "flex-start", gap: 13 }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", flexShrink: 0, background: `${col}12`, border: `1px solid ${col}28`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>{isW ? "🏆" : isL ? "💀" : i + 1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: col, fontSize: 12, fontWeight: 600, letterSpacing: 1, marginBottom: 4, fontFamily: BODY }}>{playerName} · {v} vote{v !== 1 ? "s" : ""}</div>
                    <div style={{ color: S.text, fontSize: 14, lineHeight: 1.5, fontFamily: BODY }}>{answerText}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ background: S.card, border: `1px solid ${S.cardBorder}`, borderRadius: 14, padding: 17, marginBottom: 16 }}>
            {winners.length > 0 && <p style={{ color: S.accent3, fontSize: 14, fontWeight: 600, margin: "0 0 6px", lineHeight: 1.7, fontFamily: BODY }}>🏆 {winners.map(([n]) => n).join(" & ")} — give out 2 sips!</p>}
            {losers.length > 0 ? <p style={{ color: S.danger, fontSize: 14, fontWeight: 600, margin: 0, lineHeight: 1.7, fontFamily: BODY }}>💀 {losers.map(([n]) => n).join(" & ")} — drink 2!</p>
              : <p style={{ color: S.muted, fontSize: 13, margin: 0, fontFamily: BODY }}>It's a tie — everyone gives out 1 🤝</p>}
          </div>
          {isHost && (
            <div style={{ display: "flex", gap: 10 }}>
              <Btn onClick={() => writeRoom(roomCode, { phase: "lobby", mode: null })} color="#666" style={{ flex: 1 }}>Menu</Btn>
              <Btn onClick={() => { writeRoom(roomCode, { phase: "hotseat_start", hs_subjectIdx: (roomData.hs_subjectIdx ?? 0) + 1 }); }} color={S.accent3} style={{ flex: 1 }}>Next Round →</Btn>
            </div>
          )}
          {!isHost && <p style={{ color: S.muted, fontFamily: BODY }}>Waiting for {roomData.host}…</p>}
        </div>
      </Screen>
    );
  }
  return null;
}

// ── LOBBY ROUTER ──────────────────────────────────────────────────────────
// Routes lobby game phases to correct component
function LobbyRouter({ roomCode, myName, onLeave }) {
  const roomData = useRoom(roomCode);
  const phase = roomData?.phase;

  if (!roomData) return (
    <Screen><GlowOrb color={S.accent2} />
      <div style={{ textAlign: "center", zIndex: 1, position: "relative" }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>⏳</div>
        <p style={{ color: S.muted, fontFamily: BODY }}>Connecting to room {roomCode}…</p>
        <Btn onClick={onLeave} color="#666" style={{ marginTop: 20 }}>Leave</Btn>
      </div>
    </Screen>
  );

  // Lobby waiting / mode select
  if (!phase || phase === "lobby") return <LobbyWaiting roomCode={roomCode} myName={myName} onBack={onLeave} />;

  // Game routing
  if (phase?.startsWith("imposter_")) return <LobbyImposter roomCode={roomCode} myName={myName} onBack={onLeave} />;
  if (phase?.startsWith("id_")) return <LobbyIDGame roomCode={roomCode} myName={myName} onBack={onLeave} />;
  if (phase?.startsWith("hotseat_") || phase?.startsWith("hs_")) return <LobbyHotSeat roomCode={roomCode} myName={myName} onBack={onLeave} />;

  return <LobbyWaiting roomCode={roomCode} myName={myName} onBack={onLeave} />;
}

// ── APP ROOT ──────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("disclaimer");
  const [players, setPlayers] = useState([]);
  const [playMode, setPlayMode] = useState(null);
  const [roomCode, setRoomCode] = useState(null);
  const [myName, setMyName] = useState(null);
  const [lobbyScreen, setLobbyScreen] = useState("home"); // home | create | join

  return (
    <>
      <InjectFonts />

      {screen === "disclaimer" && <Disclaimer onAccept={() => setScreen("modeselect")} />}

      {screen === "modeselect" && (
        <PlayModeSelect
          onSelect={mode => { setPlayMode(mode); setScreen(mode === "passaround" ? "namesetup" : "lobby"); setLobbyScreen("home"); }}
          onBack={() => setScreen("disclaimer")}
        />
      )}

      {/* ONE PHONE FLOW */}
      {screen === "namesetup" && (
        <NameSetup onDone={names => { setPlayers(names); setScreen("menu"); }} onBack={() => setScreen("modeselect")} />
      )}
      {screen === "menu" && <MainMenu players={players} onSelect={setScreen} onChangePlayers={() => setScreen("modeselect")} />}
      {screen === "imposter" && <ImposterGame players={players} onBack={() => setScreen("menu")} />}
      {screen === "id" && <IDGame players={players} onBack={() => setScreen("menu")} />}
      {screen === "hotseat" && <HotSeatGame players={players} onBack={() => setScreen("menu")} />}

      {/* LOBBY FLOW */}
      {screen === "lobby" && lobbyScreen === "home" && (
        <LobbyHome
          onBack={() => setScreen("modeselect")}
          onCreated={() => setLobbyScreen("create")}
          onJoined={() => setLobbyScreen("join")}
        />
      )}
      {screen === "lobby" && lobbyScreen === "create" && (
        <LobbyCreate
          onBack={() => setLobbyScreen("home")}
          onCreated={(code, name) => { setRoomCode(code); setMyName(name); setLobbyScreen("room"); }}
        />
      )}
      {screen === "lobby" && lobbyScreen === "join" && (
        <LobbyJoin
          onBack={() => setLobbyScreen("home")}
          onJoined={(code, name) => { setRoomCode(code); setMyName(name); setLobbyScreen("room"); }}
        />
      )}
      {screen === "lobby" && lobbyScreen === "room" && roomCode && myName && (
        <LobbyRouter
          roomCode={roomCode}
          myName={myName}
          onLeave={() => { setRoomCode(null); setMyName(null); setLobbyScreen("home"); }}
        />
      )}
    </>
  );
}
