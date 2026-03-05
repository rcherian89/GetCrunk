import { useState, useEffect } from "react";

function InjectFonts() {
  useEffect(() => {
    if (document.getElementById("crunk-fonts")) return;
    const l = document.createElement("link");
    l.id = "crunk-fonts";
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(l);
  }, []);
  return null;
}

const DISPLAY = "'Bebas Neue', Georgia, serif";
const BODY = "'Outfit', sans-serif";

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
  "If [NAME] could only eat one thing forever, what is it definitely going to be?",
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

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const S = {
  bg: "#080810", card: "#10101e", cardBorder: "rgba(255,255,255,0.07)",
  accent1: "#f97316", accent2: "#e040fb", accent3: "#00e5a0",
  text: "#f0f0f0", muted: "rgba(255,255,255,0.4)", danger: "#ff4d6d",
};

function Screen({ children }) {
  return (
    <div style={{
      minHeight: "100vh", background: S.bg, display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", fontFamily: BODY,
      padding: "24px", position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "fixed", inset: 0, opacity: 0.018,
        backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
        backgroundSize: "28px 28px", pointerEvents: "none",
      }} />
      {children}
    </div>
  );
}

function GlowOrb({ color }) {
  return (
    <div style={{
      position: "fixed", top: "8%", left: "50%", transform: "translateX(-50%)",
      width: 520, height: 340, borderRadius: "50%",
      background: `radial-gradient(ellipse, ${color}16 0%, transparent 68%)`,
      pointerEvents: "none", transition: "background 0.7s ease",
    }} />
  );
}

function BackBtn({ onClick }) {
  return (
    <button onClick={onClick} style={{
      position: "absolute", top: -52, left: 0, background: "none", border: "none",
      color: S.muted, cursor: "pointer", fontSize: 13, letterSpacing: 1,
      padding: 0, fontFamily: BODY, display: "flex", alignItems: "center", gap: 6,
    }}>← Back</button>
  );
}

function Btn({ children, onClick, color = S.accent1, style = {}, disabled = false }) {
  const [hov, setHov] = useState(false);
  return (
    <button onClick={!disabled ? onClick : undefined}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: hov && !disabled ? `${color}25` : `${color}12`,
        border: `1px solid ${disabled ? "rgba(255,255,255,0.08)" : color + "55"}`,
        color: disabled ? "rgba(255,255,255,0.2)" : color,
        borderRadius: 12, padding: "13px 26px", fontSize: 14, fontWeight: 600,
        letterSpacing: 0.5, cursor: disabled ? "not-allowed" : "pointer",
        fontFamily: BODY, transition: "all 0.2s", ...style,
      }}
    >{children}</button>
  );
}

function Tag({ children, color }) {
  return (
    <span style={{
      background: `${color}12`, border: `1px solid ${color}35`,
      color, fontSize: 12, fontWeight: 500, padding: "4px 12px",
      borderRadius: 20, fontFamily: BODY,
    }}>{children}</span>
  );
}

function StepList({ steps, color }) {
  return (
    <div style={{ textAlign: "left" }}>
      {steps.map((t, i) => (
        <div key={i} style={{ display: "flex", gap: 12, marginBottom: 11 }}>
          <div style={{
            width: 22, height: 22, borderRadius: "50%", flexShrink: 0,
            background: `${color}18`, border: `1px solid ${color}38`,
            color, fontSize: 11, fontWeight: 700,
            display: "flex", alignItems: "center", justifyContent: "center", fontFamily: BODY,
          }}>{i + 1}</div>
          <span style={{ color: S.muted, fontSize: 13, lineHeight: 1.65, fontFamily: BODY }}>{t}</span>
        </div>
      ))}
    </div>
  );
}

// ─── DISCLAIMER ──────────────────────────────────────────────────────────────
function Disclaimer({ onAccept }) {
  const [ticked, setTicked] = useState(false);
  return (
    <Screen>
      <GlowOrb color={S.accent1} />
      <div style={{ textAlign: "center", maxWidth: 360, position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 54, marginBottom: 10 }}>🍺</div>
        <h1 style={{ fontFamily: DISPLAY, fontSize: 80, color: S.text, margin: "0 0 2px", letterSpacing: 6, lineHeight: 1 }}>CRUNK</h1>
        <p style={{ color: S.muted, fontSize: 12, letterSpacing: 4, marginBottom: 32, fontWeight: 500 }}>THE DRINKING GAME</p>
        <div style={{ background: S.card, border: `1px solid ${S.cardBorder}`, borderRadius: 16, padding: "22px 24px", marginBottom: 22, textAlign: "left" }}>
          <p style={{ color: S.text, fontSize: 14, lineHeight: 1.85, margin: 0, fontFamily: BODY }}>
            This game contains <strong style={{ color: S.accent1 }}>adult content</strong> and crude humour, designed for consenting adults who know each other well.<br /><br />
            Please drink <strong style={{ color: S.accent2 }}>responsibly</strong>. Know your limits. Never drink and drive. Skipping is always okay.
          </p>
        </div>
        <label style={{ display: "flex", gap: 12, alignItems: "flex-start", cursor: "pointer", marginBottom: 24, justifyContent: "center" }}>
          <div onClick={() => setTicked(t => !t)} style={{
            width: 22, height: 22, borderRadius: 6, flexShrink: 0, marginTop: 2,
            border: `2px solid ${ticked ? S.accent1 : "rgba(255,255,255,0.18)"}`,
            background: ticked ? `${S.accent1}22` : "transparent",
            display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s",
          }}>
            {ticked && <span style={{ color: S.accent1, fontSize: 13, fontWeight: 700 }}>✓</span>}
          </div>
          <span style={{ color: S.muted, fontSize: 13, textAlign: "left", fontFamily: BODY, lineHeight: 1.5 }}>
            I'm 18+, I'll drink responsibly, and I consent to this chaos
          </span>
        </label>
        <Btn onClick={onAccept} style={{ width: "100%", opacity: ticked ? 1 : 0.3, pointerEvents: ticked ? "auto" : "none", fontSize: 15 }}>
          Let's Go 🔥
        </Btn>
      </div>
    </Screen>
  );
}

// ─── NAME SETUP ──────────────────────────────────────────────────────────────
function NameSetup({ onDone }) {
  const [names, setNames] = useState(["", ""]);
  const valid = names.filter(n => n.trim()).length >= 2;
  return (
    <Screen>
      <GlowOrb color={S.accent2} />
      <div style={{ width: "100%", maxWidth: 380, position: "relative", zIndex: 1 }}>
        <BackBtn onClick={() => onDone(null)} />
        <h2 style={{ fontFamily: DISPLAY, color: S.text, textAlign: "center", fontSize: 46, letterSpacing: 3, marginBottom: 2 }}>WHO'S PLAYING?</h2>
        <p style={{ color: S.muted, textAlign: "center", fontSize: 12, letterSpacing: 2, marginBottom: 28, fontWeight: 500 }}>2–10 PLAYERS</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 14 }}>
          {names.map((name, i) => (
            <div key={i} style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{
                width: 30, height: 30, borderRadius: "50%", flexShrink: 0,
                background: `${S.accent2}12`, border: `1px solid ${S.accent2}28`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: S.accent2, fontSize: 12, fontWeight: 600, fontFamily: BODY,
              }}>{i + 1}</div>
              <input value={name}
                onChange={e => setNames(n => n.map((x, idx) => idx === i ? e.target.value : x))}
                placeholder={`Player ${i + 1}`} maxLength={14}
                style={{
                  flex: 1, background: S.card, border: `1px solid ${S.cardBorder}`,
                  borderRadius: 10, padding: "11px 14px", color: S.text,
                  fontSize: 15, fontFamily: BODY, outline: "none",
                }}
                onFocus={e => e.target.style.borderColor = `${S.accent2}50`}
                onBlur={e => e.target.style.borderColor = S.cardBorder}
              />
              {names.length > 2 && (
                <button onClick={() => setNames(n => n.filter((_, idx) => idx !== i))} style={{
                  background: "none", border: "none", color: "rgba(255,255,255,0.18)",
                  cursor: "pointer", fontSize: 20, padding: "2px 6px", fontFamily: BODY,
                }}>×</button>
              )}
            </div>
          ))}
        </div>
        {names.length < 10 && (
          <button onClick={() => setNames(n => [...n, ""])} style={{
            width: "100%", background: "none", border: "1px dashed rgba(255,255,255,0.1)",
            borderRadius: 10, padding: 11, color: S.muted, cursor: "pointer",
            fontSize: 13, letterSpacing: 1, marginBottom: 20, fontFamily: BODY, fontWeight: 500,
          }}>+ Add Player</button>
        )}
        <Btn onClick={() => onDone(names.filter(n => n.trim()))} style={{ width: "100%" }} disabled={!valid}>
          Continue →
        </Btn>
      </div>
    </Screen>
  );
}

// ─── PLAY MODE SELECT ────────────────────────────────────────────────────────
function PlayModeSelect({ players, onSelect, onBack }) {
  return (
    <Screen>
      <GlowOrb color={S.accent1} />
      <div style={{ maxWidth: 410, width: "100%", position: "relative", zIndex: 1 }}>
        <BackBtn onClick={onBack} />
        <h2 style={{ fontFamily: DISPLAY, color: S.text, textAlign: "center", fontSize: 46, letterSpacing: 3, marginBottom: 4 }}>HOW ARE YOU PLAYING?</h2>
        <p style={{ color: S.muted, textAlign: "center", fontSize: 13, marginBottom: 30, fontFamily: BODY }}>
          {players.length} players: <span style={{ color: "rgba(255,255,255,0.7)" }}>{players.join(", ")}</span>
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

          {/* One Phone */}
          <div onClick={() => onSelect("passaround")} style={{
            background: S.card, border: `1px solid ${S.accent1}40`,
            borderRadius: 18, padding: "24px 22px", cursor: "pointer", transition: "all 0.22s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = `${S.accent1}0e`; e.currentTarget.style.boxShadow = `0 0 30px ${S.accent1}14`; }}
            onMouseLeave={e => { e.currentTarget.style.background = S.card; e.currentTarget.style.boxShadow = "none"; }}
          >
            <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <div style={{
                fontSize: 28, width: 54, height: 54, borderRadius: 14, flexShrink: 0,
                background: `${S.accent1}12`, border: `1px solid ${S.accent1}28`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>📱</div>
              <div>
                <div style={{ fontFamily: DISPLAY, color: S.accent1, fontSize: 26, letterSpacing: 2 }}>ONE PHONE</div>
                <div style={{ color: S.muted, fontSize: 13, marginTop: 3, lineHeight: 1.5, fontFamily: BODY }}>
                  Pass the phone around. Everyone takes turns on the same device.
                </div>
              </div>
            </div>
          </div>

          {/* Lobby — coming soon */}
          <div style={{
            background: S.card, border: `1px solid rgba(255,255,255,0.05)`,
            borderRadius: 18, padding: "24px 22px", opacity: 0.45,
            position: "relative", overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", top: 14, right: 14,
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 20, padding: "3px 10px",
              color: "rgba(255,255,255,0.35)", fontSize: 10, letterSpacing: 2,
              fontFamily: BODY, fontWeight: 600,
            }}>COMING SOON</div>
            <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <div style={{
                fontSize: 28, width: 54, height: 54, borderRadius: 14, flexShrink: 0,
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>🌐</div>
              <div>
                <div style={{ fontFamily: DISPLAY, color: "rgba(255,255,255,0.35)", fontSize: 26, letterSpacing: 2 }}>JOIN A LOBBY</div>
                <div style={{ color: "rgba(255,255,255,0.22)", fontSize: 13, marginTop: 3, lineHeight: 1.5, fontFamily: BODY }}>
                  Everyone joins on their own phone with a room code. Vote and answer privately. Live results on all screens.
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </Screen>
  );
}

// ─── MAIN MENU ───────────────────────────────────────────────────────────────
function MainMenu({ players, playMode, onSelect, onChangePlayers }) {
  return (
    <Screen>
      <GlowOrb color={S.accent1} />
      <div style={{ textAlign: "center", maxWidth: 420, width: "100%", position: "relative", zIndex: 1 }}>
        <h1 style={{ fontFamily: DISPLAY, fontSize: 80, color: S.text, margin: "0 0 2px", letterSpacing: 6, lineHeight: 1 }}>CRUNK</h1>
        <p style={{ color: S.muted, fontSize: 12, letterSpacing: 2, marginBottom: 4, fontWeight: 500 }}>
          {playMode === "passaround" ? "📱 One Phone" : "🌐 Lobby"} · {players.length} Players
        </p>
        <button onClick={onChangePlayers} style={{
          background: "none", border: "none", color: S.accent2,
          fontSize: 12, letterSpacing: 1, cursor: "pointer",
          textDecoration: "underline", marginBottom: 30, fontFamily: BODY, fontWeight: 500,
        }}>Change players / mode</button>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            { emoji: "🕵️", title: "IMPOSTER", color: S.accent1, key: "imposter", desc: "One person gets a different word. Find them — or bluff your way out." },
            { emoji: "☠️", title: "ID GAME", color: S.accent2, key: "id", desc: "Draw a card, secretly pick who it fits, the group guesses which question you drew." },
            { emoji: "🔥", title: "HOT SEAT", color: S.accent3, key: "hotseat", desc: "Everyone writes an answer about someone. Group votes. Winner gives out 2, last place drinks 2." },
          ].map(m => {
            const [hov, setHov] = useState(false);
            return (
              <div key={m.key} onClick={() => onSelect(m.key)}
                onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
                style={{
                  background: hov ? `${m.color}0e` : S.card,
                  border: `1px solid ${hov ? m.color + "42" : S.cardBorder}`,
                  borderRadius: 16, padding: "18px 20px", cursor: "pointer",
                  transition: "all 0.2s", textAlign: "left",
                  boxShadow: hov ? `0 0 28px ${m.color}12` : "none",
                }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{
                    fontSize: 26, width: 50, height: 50, borderRadius: 12, flexShrink: 0,
                    background: `${m.color}12`, border: `1px solid ${m.color}28`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>{m.emoji}</div>
                  <div>
                    <div style={{ fontFamily: DISPLAY, color: m.color, fontSize: 24, letterSpacing: 2 }}>{m.title}</div>
                    <div style={{ color: S.muted, fontSize: 13, marginTop: 2, lineHeight: 1.5, fontFamily: BODY }}>{m.desc}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <p style={{ color: "rgba(255,255,255,0.08)", fontSize: 11, marginTop: 20, letterSpacing: 1, fontFamily: BODY }}>
          {players.join(" · ")}
        </p>
      </div>
    </Screen>
  );
}

// ─── IMPOSTER ────────────────────────────────────────────────────────────────
function ImposterGame({ players, playMode, onBack }) {
  const pass = playMode === "passaround";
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
          <StepList color={S.accent1} steps={[
            pass ? "Pass the phone — each player sees their card privately" : "Each player opens their card on their own phone",
            "Everyone gets the SAME word… except the Imposter",
            "Take turns giving ONE clue about your word",
            "Group votes on who the Imposter is",
            "Caught → Imposter drinks 3    Survived → everyone else drinks 2",
          ]} />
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
              {pass && <p style={{ color: S.muted, fontSize: 12, letterSpacing: 2, marginBottom: 16, fontWeight: 500 }}>PASS TO</p>}
              <div style={{
                background: S.card, border: `1px solid ${S.accent1}38`,
                borderRadius: 20, padding: "42px 24px", marginBottom: 22, boxShadow: `0 0 50px ${S.accent1}12`,
              }}>
                <div style={{ fontSize: 36, marginBottom: 10 }}>👤</div>
                <div style={{ fontFamily: DISPLAY, color: S.accent1, fontSize: 44, letterSpacing: 2 }}>{players[curIdx]}</div>
                <p style={{ color: S.muted, fontSize: 13, marginTop: 8, fontFamily: BODY }}>
                  {pass ? "Only you should be looking" : "Look at your screen privately"}
                </p>
              </div>
              <Btn onClick={() => setSeen(true)} style={{ width: "100%" }}>I'm ready 👀</Btn>
            </>
          ) : (
            <>
              <p style={{ color: S.muted, fontSize: 11, letterSpacing: 2, marginBottom: 14, fontWeight: 500 }}>
                YOUR CARD — {players[curIdx].toUpperCase()}
              </p>
              <div style={{
                background: isImp ? `${S.danger}0e` : `${S.accent1}08`,
                border: `1px solid ${(isImp ? S.danger : S.accent1)}40`,
                borderRadius: 18, padding: "34px 22px", marginBottom: 14,
                boxShadow: `0 0 40px ${(isImp ? S.danger : S.accent1)}16`,
              }}>
                <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 11, letterSpacing: 3, color: isImp ? S.danger : S.accent1, marginBottom: 14 }}>
                  {isImp ? "🚨 YOU ARE THE IMPOSTER" : "✅ YOU ARE A CIVILIAN"}
                </div>
                {!showWord
                  ? <button onClick={() => setShowWord(true)} style={{ background: "none", border: `1px dashed ${(isImp ? S.danger : S.accent1)}38`, borderRadius: 10, padding: "13px 26px", color: S.muted, cursor: "pointer", fontSize: 13, fontFamily: BODY }}>Tap to reveal word</button>
                  : <div style={{ fontFamily: DISPLAY, color: S.text, fontSize: 48, letterSpacing: 2 }}>{isImp ? round.imposter : round.real}</div>
                }
              </div>
              {showWord && <>
                <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 12, marginBottom: 14, fontFamily: BODY }}>
                  {isImp ? "Bluff hard. Don't get caught." : "Give a clue. Don't make it obvious."}
                </p>
                <Btn onClick={() => { setShowWord(false); setSeen(false); setCurIdx(i => i + 1); }} style={{ width: "100%" }}>
                  {pass ? "Done — pass it on →" : "Done →"}
                </Btn>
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
        <p style={{ color: S.muted, marginBottom: 20, lineHeight: 1.7, fontSize: 14, fontFamily: BODY }}>
          Each person gives <strong style={{ color: S.accent1 }}>one clue</strong> about their word. Then vote who the Imposter is.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginBottom: 22 }}>
          {players.map((p, i) => (
            <span key={i} style={{ background: `${S.accent1}12`, border: `1px solid ${S.accent1}28`, color: `${S.accent1}cc`, fontSize: 12, fontWeight: 500, padding: "4px 12px", borderRadius: 20, fontFamily: BODY }}>{p}</span>
          ))}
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
          <Tag color="#666">Real: {round.real}</Tag>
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

// ─── ID GAME ─────────────────────────────────────────────────────────────────
function IDGame({ players, playMode, onBack }) {
  const pass = playMode === "passaround";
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
    setPicked(null); setSelected(null); setRevealed(false); setShowQ(false);
    setPhase("secret");
  };

  if (phase === "draw") return (
    <Screen><GlowOrb color={S.accent2} />
      <div style={{ maxWidth: 360, textAlign: "center", position: "relative", zIndex: 1 }}>
        <BackBtn onClick={onBack} />
        {round === 0 && (
          <div style={{ background: S.card, borderRadius: 16, padding: 20, marginBottom: 18 }}>
            <StepList color={S.accent2} steps={[
              `${drawer} draws a card — only they see the question`,
              `${drawer} secretly picks who in the group it applies to`,
              "Everyone sees WHO was picked — but not the question",
              "3 options shown — group guesses which was the real question",
              "Right → drawer drinks 3    Wrong → everyone else drinks 2",
            ]} />
          </div>
        )}
        <div style={{ background: S.card, border: `1px solid ${S.accent2}38`, borderRadius: 18, padding: "40px 26px", marginBottom: 22, boxShadow: `0 0 44px ${S.accent2}10` }}>
          <p style={{ color: S.muted, fontSize: 11, letterSpacing: 2, marginBottom: 10, fontWeight: 600 }}>ROUND {round + 1} — DRAWING</p>
          <div style={{ fontFamily: DISPLAY, color: S.accent2, fontSize: 48, letterSpacing: 2 }}>{drawer}</div>
          {pass && <p style={{ color: "rgba(255,255,255,0.18)", fontSize: 12, marginTop: 8, fontFamily: BODY }}>Everyone else look away 👀</p>}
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
            {pass && <p style={{ color: S.muted, fontSize: 13, marginBottom: 18, fontFamily: BODY }}>Only you should be looking</p>}
            <Btn onClick={() => setShowQ(true)} color={S.accent2} style={{ width: "100%" }}>
              {pass ? "I'm alone — show me 👀" : "Show me my card 👀"}
            </Btn>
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
                <div key={i} onClick={() => setPicked(p)} style={{
                  background: picked === p ? `${S.accent2}18` : S.card,
                  border: `1px solid ${picked === p ? S.accent2 : S.cardBorder}`,
                  borderRadius: 11, padding: "13px 17px", cursor: "pointer",
                  color: picked === p ? S.accent2 : S.text, fontFamily: BODY, fontSize: 16, fontWeight: 500, transition: "all 0.18s",
                }}>{picked === p ? "✓  " : ""}{p}</div>
              ))}
            </div>
            <Btn onClick={() => setPhase("guess")} color={S.accent2} style={{ width: "100%" }} disabled={!picked}>
              Lock in {picked || "someone"} →
            </Btn>
          </>
        )}
      </div>
    </Screen>
  );

  if (phase === "guess") return (
    <Screen><GlowOrb color={S.accent2} />
      <div style={{ maxWidth: 390, width: "100%", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 18 }}>
          {pass && <p style={{ color: S.muted, fontSize: 11, letterSpacing: 2, marginBottom: 10, fontWeight: 600 }}>EVERYONE LOOK NOW</p>}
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
              <div key={i} onClick={() => !revealed && setSelected(i)} style={{
                background: revealed ? (opt.real ? "#22c55e0e" : isSel ? `${S.danger}0e` : S.card) : (isSel ? `${S.accent2}12` : S.card),
                border: `1px solid ${col}`, borderRadius: 13, padding: "14px 17px",
                cursor: revealed ? "default" : "pointer", transition: "all 0.2s",
                display: "flex", alignItems: "center", gap: 12,
              }}>
                <div style={{ width: 27, height: 27, borderRadius: "50%", flexShrink: 0, background: `${col}18`, border: `1px solid ${col}45`, display: "flex", alignItems: "center", justifyContent: "center", color: col, fontSize: 12, fontFamily: BODY, fontWeight: 700 }}>
                  {revealed ? (opt.real ? "✓" : isSel ? "✗" : ["A","B","C"][i]) : ["A","B","C"][i]}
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
              <p style={{ color: S.muted, fontSize: 14, margin: 0, fontFamily: BODY }}>
                {options[selected]?.real ? <><strong style={{ color: S.accent2 }}>{drawer}</strong> drinks 3 🍺</> : <>Everyone except <strong style={{ color: S.accent2 }}>{drawer}</strong> drinks 2 🍺</>}
              </p>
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

// ─── HOT SEAT ────────────────────────────────────────────────────────────────
function HotSeatGame({ players, playMode, onBack }) {
  const pass = playMode === "passaround";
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
    setQuestion(pool[0].replace("[NAME]", sub));
    setDeck(pool.slice(1));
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
          <StepList color={S.accent3} steps={[
            `A question about ${players[subIdx % players.length]} is revealed`,
            pass ? "Pass the phone — everyone writes their answer privately" : "Everyone types their answer on their own phone",
            pass ? "Pass again — everyone votes for their favourite" : "Everyone votes on their own phone",
            "Most votes → gives out 2 sips",
            "Fewest votes → drinks 2",
          ]} />
        </div>
        <p style={{ color: S.accent3, fontSize: 14, fontWeight: 600, marginBottom: 20, fontFamily: BODY }}>
          🔥 <strong>{players[subIdx % players.length]}</strong> is in the Hot Seat
        </p>
        <Btn onClick={startRound} color={S.accent3} style={{ width: "100%", fontSize: 15 }}>Start Round 🔥</Btn>
      </div>
    </Screen>
  );

  if (phase === "answering") {
    const cur = players[curAns];
    return (
      <Screen><GlowOrb color={S.accent3} />
        <div style={{ maxWidth: 390, width: "100%", position: "relative", zIndex: 1 }}>
          <p style={{ color: S.muted, fontSize: 11, letterSpacing: 2, textAlign: "center", marginBottom: 14, fontWeight: 600 }}>
            {pass ? "PASS TO — " : ""}{curAns + 1} of {players.length}
          </p>
          {!ansReady ? (
            <div style={{ background: S.card, border: `1px solid ${S.accent3}35`, borderRadius: 18, padding: "44px 24px", textAlign: "center", boxShadow: `0 0 40px ${S.accent3}0e` }}>
              <div style={{ fontSize: 34, marginBottom: 10 }}>✍️</div>
              <div style={{ fontFamily: DISPLAY, color: S.accent3, fontSize: 44, letterSpacing: 2, marginBottom: 6 }}>{cur}</div>
              {pass && <p style={{ color: S.muted, fontSize: 13, fontFamily: BODY }}>Only you should be looking</p>}
              <Btn onClick={() => setAnsReady(true)} color={S.accent3} style={{ marginTop: 18 }}>
                {pass ? "I'm ready 👀" : "Write my answer ✍️"}
              </Btn>
            </div>
          ) : (
            <>
              <div style={{ background: `${S.accent3}06`, border: `1px solid ${S.accent3}28`, borderRadius: 14, padding: "18px 16px", marginBottom: 14 }}>
                <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 10, letterSpacing: 3, margin: "0 0 8px", fontWeight: 600 }}>THE QUESTION</p>
                <p style={{ color: S.text, fontSize: "clamp(14px,3.5vw,17px)", lineHeight: 1.7, margin: 0, fontFamily: BODY }}>{question}</p>
              </div>
              <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="Type your answer…" maxLength={120} rows={3} style={{ width: "100%", background: S.card, border: `1px solid ${S.accent3}38`, borderRadius: 11, padding: "13px 15px", color: S.text, fontSize: 15, fontFamily: BODY, outline: "none", resize: "none", marginBottom: 10, boxSizing: "border-box" }} />
              <p style={{ color: "rgba(255,255,255,0.14)", fontSize: 11, textAlign: "right", marginBottom: 14, fontFamily: BODY }}>{input.length}/120</p>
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
          <p style={{ color: S.muted, fontSize: 11, letterSpacing: 2, textAlign: "center", marginBottom: 14, fontWeight: 600 }}>
            {pass ? "VOTE — PASS TO " : "VOTE — "}{curVoter + 1} of {players.length}
          </p>
          {!voterReady ? (
            <div style={{ background: S.card, border: `1px solid ${S.accent3}35`, borderRadius: 18, padding: "44px 24px", textAlign: "center" }}>
              <div style={{ fontSize: 34, marginBottom: 10 }}>🗳️</div>
              <div style={{ fontFamily: DISPLAY, color: S.accent3, fontSize: 44, letterSpacing: 2, marginBottom: 6 }}>{voter}</div>
              {pass && <p style={{ color: S.muted, fontSize: 13, fontFamily: BODY }}>Only you should be looking</p>}
              <Btn onClick={() => setVoterReady(true)} color={S.accent3} style={{ marginTop: 18 }}>
                {pass ? "I'm ready 👀" : "Show me the answers 👀"}
              </Btn>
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
              const v = counts[a.player] || 0;
              const isW = v === maxV; const isL = v === minV && minV < maxV;
              const col = isW ? S.accent3 : isL ? S.danger : S.muted;
              return (
                <div key={i} style={{ background: isW ? `${S.accent3}0e` : isL ? `${S.danger}0a` : S.card, border: `1px solid ${isW ? S.accent3 : isL ? S.danger : S.cardBorder}35`, borderRadius: 13, padding: "13px 17px", display: "flex", alignItems: "flex-start", gap: 13 }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", flexShrink: 0, background: `${col}12`, border: `1px solid ${col}28`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>
                    {isW ? "🏆" : isL ? "💀" : i + 1}
                  </div>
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
            {losers.length > 0
              ? <p style={{ color: S.danger, fontSize: 14, fontWeight: 600, margin: 0, lineHeight: 1.7, fontFamily: BODY }}>💀 {losers.map(l => l.player).join(" & ")} — drink 2!</p>
              : <p style={{ color: S.muted, fontSize: 13, margin: 0, fontFamily: BODY }}>It's a tie — everyone gives out 1 🤝</p>
            }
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

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("disclaimer");
  const [players, setPlayers] = useState([]);
  const [playMode, setPlayMode] = useState(null);

  return (
    <>
      <InjectFonts />
      {screen === "disclaimer" && <Disclaimer onAccept={() => setScreen("setup")} />}
      {screen === "setup" && <NameSetup onDone={names => { if (!names) { setScreen("disclaimer"); return; } setPlayers(names); setScreen("modeselect"); }} />}
      {screen === "modeselect" && <PlayModeSelect players={players} onSelect={m => { setPlayMode(m); setScreen("menu"); }} onBack={() => setScreen("setup")} />}
      {screen === "menu" && <MainMenu players={players} playMode={playMode} onSelect={setScreen} onChangePlayers={() => setScreen("setup")} />}
      {screen === "imposter" && <ImposterGame players={players} playMode={playMode} onBack={() => setScreen("menu")} />}
      {screen === "id" && <IDGame players={players} playMode={playMode} onBack={() => setScreen("menu")} />}
      {screen === "hotseat" && <HotSeatGame players={players} playMode={playMode} onBack={() => setScreen("menu")} />}
    </>
  );
}
