import { useState, useEffect, useRef } from "react";

// ─────────────────────────────────────────────
//  DATA
// ─────────────────────────────────────────────
const VIDEOS = [
  "/videos/video1.mp4",
  "/videos/video2.mp4",
  "/videos/video3.mp4",
];

const SONGS = [
  { title: "Iris", artist: "moon", src: "/audio/iris.mpeg", emoji: "🌧️", color: ["#818cf8", "#c084fc"] },
  { title: "Love", artist: "is", src: "/audio/i_think_they_call_this_love.mpeg", emoji: "🌙", color: ["#f472b6", "#fb7185"] },
  { title: "Blue", artist: "beautiful", src: "/audio/blue.mpeg", emoji: "💗", color: ["#f9a8d4", "#fb923c"] },
  { title: "Found You", artist: "isn't it", src: "/audio/until_i_found_you.mpeg", emoji: "✨", color: ["#a78bfa", "#f472b6"] },
];

const GHAZAL_LINES = [
  "koī sham.a aur koī parvāna hogā",
  "jahāñ meñ ishq kā afsāna hogā",
  "",
  "junūn-e-ishq se hai lutf-e-hastī",
  "vo dīvāna hai jo farāzānā hogā",
  "",
  "tire mastoñ kā ai kausar ke saaqī",
  "vahī paimāñ vahī paimāna hogā",
  "",
  "ḳharābāt-e-jahāñ vaqf-e-fanā hai",
  "magar baaqī tirā mai-ḳhāna hogā",
  "",
  "ravāñ haiñ kārvāñ jis kī taraf sab",
  "yahī vo kūcha-e-jānāna hogā",
  "",
  "vo dil hī kyā ki raqs-e-mauj jis kā",
  "harīf-e-jumbish-e-dariyā na hogā",
  "",
  "vabāl-e-dosh hai vo sar ki jis meñ",
  "kisī ke ishq kā saudā na hogā",
  "",
  "jise shahd-o-shakar kī aarzū hai",
  "lab-e-noshīñ kā vo rasiyā na hogā",
  "",
  "mohabbat ke haiñ rañgā-rañg nairañg",
  "kahīñ afsūñ kahīñ afsāna hogā",
  "",
  "parastārī hai tīnat meñ bashar kī",
  "jahāñ ka.aba nahīñ but-ḳhāna hogā",
  "",
  "payāmī se kisī ne kah diyā hai",
  "ki 'nāzir' se koī parvāna hogā"
];

const STORY_PARAS = [
  { icon: "🌑", text: `It was the midnight of March 5th — the kind of night that holds its breath. I was there, trying my best to look indifferent, to be the nonchalant boy I'd convinced myself I was. And then I saw her.` },
  { icon: "✨", text: `She looked heavenly. There's no other word for it. Something in the air shifted the moment she appeared — like the stars leaned in a little closer. I wanted to talk to her, desperately, yet I stood there pretending I didn't.` },
  { icon: "💬", text: `Somehow, the universe was kind that night. We talked. And then we kept talking — the way you do when you forget that time exists. Somewhere in that conversation, I lost the silver ring I'd worn for three years. But I didn't notice. I didn't care. I was too busy being lost in something far more precious.` },
  { icon: "💍", text: `The next morning, I had somewhere to be — a wedding, a crowd, a day full of obligations. But all day long, I could only think of one thing: I wanted to see her again. So I left early. I drove back. Just for her.` },
  { icon: "🌃", text: `We sat on a rooftop that second night, under an open sky, talking until the world went quiet. When she finally left for Surat, she took something with her — a piece of a quietness I hadn't known I needed. (And yes — "Surat" means beauty. I thought of both every single day.)` },
  { icon: "👁️", text: `Her eyes. Her voice. There is a peace in them I have never found anywhere else — not in any crowd, not in any prayer. Being near her felt like finally exhaling after years of holding your breath.` },
  { icon: "🌿", text: `She turned a reckless boy into something gentler. Without trying. Without asking. She simply existed — and somehow, that was enough to make me want to be better. More patient. More human.` },
  { icon: "💫", text: `Even if I became Ghajini and forgot the whole world — I would still remember her. Because she is not written in my memory. She is written in my soul. And when I look at her, I understand — for the first time — what Bhagwan Krishna must have felt when He looked at Radha Rani.` },
];

// ─────────────────────────────────────────────
//  RESPONSIVE HOOK
// ─────────────────────────────────────────────
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return isMobile;
}

// ─────────────────────────────────────────────
//  CLOUD SVG
// ─────────────────────────────────────────────
function Cloud({ style, size = 120, opacity = 0.85 }) {
  return (
    <svg width={size} height={size * 0.6} viewBox="0 0 200 120"
      style={{ position: "absolute", ...style, opacity, pointerEvents: "none" }}>
      <ellipse cx="100" cy="90" rx="90" ry="40" fill="white" />
      <ellipse cx="70" cy="70" rx="50" ry="40" fill="white" />
      <ellipse cx="130" cy="65" rx="45" ry="38" fill="white" />
      <ellipse cx="100" cy="55" rx="40" ry="35" fill="white" />
    </svg>
  );
}

// ─────────────────────────────────────────────
//  FLOATING HEARTS
// ─────────────────────────────────────────────
function FloatingHearts() {
  const items = ["💕", "🌸", "✨", "🌷", "💗", "🌙", "⭐", "🦋", "🌺", "💫", "🎵", "🌹"];
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 0 }}>
      {items.map((h, i) => (
        <span key={i} style={{
          position: "absolute",
          left: `${5 + i * 8}%`,
          bottom: "-50px",
          fontSize: `${12 + (i % 3) * 5}px`,
          animation: `floatUp ${7 + (i % 4)}s ease-in infinite`,
          animationDelay: `${i * 1.1}s`,
          opacity: 0.55,
        }}>{h}</span>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────
//  JUGGLING GIRL (PNG REPLACEMENT)
// ─────────────────────────────────────────────
function JugglingGirl({ size = 200 }) {
  return (
    <img
      src="/images/juggling.png"
      alt="Juggling girl"
      style={{
        width: size,
        height: "auto",
        filter: "drop-shadow(0 8px 24px #f9a8d480)",
        objectFit: "contain",
      }}
    />
  );
}

// ─────────────────────────────────────────────
//  SONG CARDS
// ─────────────────────────────────────────────
function SongCards({ pauseAllRef }) {
  const isMobile = useIsMobile();
  const [playing, setPlaying] = useState(null);
  const [progress, setProgress] = useState({});
  const audioRefs = useRef([]);

  useEffect(() => {
    if (pauseAllRef) {
      pauseAllRef.current = () => {
        if (playing !== null) {
          audioRefs.current[playing]?.pause();
          setPlaying(null);
        }
      };
    }
  });

  const handleCard = (i) => {
    if (playing === i) {
      audioRefs.current[i]?.pause();
      setPlaying(null);
    } else {
      if (playing !== null) audioRefs.current[playing]?.pause();
      audioRefs.current[i]?.play();
      setPlaying(i);
    }
  };

  const onTimeUpdate = (i) => {
    const a = audioRefs.current[i];
    if (!a) return;
    setProgress(p => ({ ...p, [i]: (a.currentTime / a.duration) * 100 || 0 }));
  };

  // On mobile: 2 columns. On desktop: 4 in a row.
  const cardW = isMobile ? "calc(50% - 10px)" : "180px";

  return (
    <div style={{
      display: "flex", flexWrap: "wrap", gap: "16px",
      justifyContent: "center",
      maxWidth: isMobile ? "100%" : "820px",
      margin: "0 auto",
      padding: isMobile ? "0 4px" : "0",
    }}>
      {SONGS.map((song, i) => {
        const on = playing === i;
        const pct = progress[i] || 0;
        return (
          <div key={i} onClick={() => handleCard(i)} style={{
            width: cardW,
            background: on
              ? `linear-gradient(145deg,${song.color[0]},${song.color[1]})`
              : "rgba(255,255,255,0.65)",
            backdropFilter: "blur(16px)",
            borderRadius: "24px",
            padding: isMobile ? "20px 14px 18px" : "26px 18px 22px",
            cursor: "pointer",
            boxShadow: on ? `0 12px 40px ${song.color[0]}60` : "0 4px 20px #f9a8d428",
            border: on ? "2px solid rgba(255,255,255,0.45)" : "1.5px solid rgba(249,168,212,0.3)",
            transition: "all 0.35s cubic-bezier(.34,1.56,.64,1)",
            transform: on ? "scale(1.04) translateY(-5px)" : "scale(1)",
            textAlign: "center", userSelect: "none",
            WebkitTapHighlightColor: "transparent",
          }}>
            {/* vinyl */}
            <div style={{
              width: isMobile ? "56px" : "64px",
              height: isMobile ? "56px" : "64px",
              borderRadius: "50%",
              background: on
                ? "rgba(255,255,255,0.22)"
                : `linear-gradient(145deg,${song.color[0]},${song.color[1]})`,
              margin: "0 auto 12px",
              display: "flex", alignItems: "center", justifyContent: "center",
              animation: on ? "spin 3s linear infinite" : "none",
              boxShadow: on ? "0 0 0 6px rgba(255,255,255,0.18)" : "none",
              transition: "all 0.3s", flexShrink: 0,
            }}>
              <div style={{
                width: "18px", height: "18px", borderRadius: "50%",
                background: on ? "white" : "rgba(255,255,255,0.85)",
              }} />
            </div>

            <div style={{
              fontSize: isMobile ? "20px" : "22px", marginBottom: "6px",
              animation: on ? "starPop 1.5s ease-in-out infinite" : "none"
            }}>
              {song.emoji}
            </div>

            <div style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: isMobile ? "13px" : "14px",
              fontWeight: "700",
              color: on ? "white" : "#9d174d",
              marginBottom: "2px", lineHeight: 1.3,
            }}>{song.title}</div>

            <div style={{
              fontSize: "10px", letterSpacing: "0.6px",
              color: on ? "rgba(255,255,255,0.75)" : "#db2777",
              marginBottom: "13px",
            }}>{song.artist}</div>

            <div style={{
              background: on ? "rgba(255,255,255,0.22)" : "#fce7f3",
              borderRadius: "99px", height: "3px", overflow: "hidden", marginBottom: "12px",
            }}>
              <div style={{
                width: `${pct}%`, height: "100%", borderRadius: "99px",
                background: on ? "white" : `linear-gradient(90deg,${song.color[0]},${song.color[1]})`,
                transition: "width 0.5s",
              }} />
            </div>

            <div style={{ fontSize: "16px", color: on ? "white" : song.color[0] }}>
              {on ? "⏸" : "▶"}
            </div>

            <audio
              ref={el => audioRefs.current[i] = el}
              src={song.src}
              onTimeUpdate={() => onTimeUpdate(i)}
              onEnded={() => setPlaying(null)}
            />
          </div>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────
//  VIDEO GALLERY WITH CURTAIN EFFECT
// ─────────────────────────────────────────────
function VideoGallery() {
  const isMobile = useIsMobile();
  const [openVideo, setOpenVideo] = useState(null);
  const videoRefs = useRef([]);

  const cardW = isMobile ? "min(280px, 85vw)" : "210px";
  const cardH = isMobile ? "min(340px, 105vw)" : "265px";
  const angles = isMobile ? [0, 0, 0] : [-3, 1.5, -2.2];

  // Handle video playback when curtains open/close
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (video) {
        if (openVideo === index) {
          video.play().catch(() => { });
        } else {
          video.pause();
          video.currentTime = 0;
        }
      }
    });
  }, [openVideo]);

  const toggleVideo = (index) => {
    if (openVideo === index) {
      setOpenVideo(null);
    } else {
      setOpenVideo(index);
    }
  };

  return (
    <section style={{ padding: isMobile ? "60px 16px" : "80px 24px", position: "relative", zIndex: 1 }}>
      <h2 style={{
        fontFamily: "'Playfair Display',serif", textAlign: "center",
        fontSize: isMobile ? "28px" : "clamp(28px,5vw,46px)",
        color: "#9d174d", marginBottom: "8px",
      }}>moments i treasure 📸</h2>
      <p style={{ textAlign: "center", color: "#db2777", opacity: 0.55, fontStyle: "italic", marginBottom: "12px", fontSize: "14px" }}>
        tap to open curtain 🌸
      </p>
      <p style={{ textAlign: "center", color: "#9d174d", opacity: 0.48, fontStyle: "italic", marginBottom: "36px", fontSize: "13px", fontFamily: "'Playfair Display',serif" }}>
        "open doors to memories in my heart"
      </p>
      <div style={{
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        flexWrap: isMobile ? "nowrap" : "wrap",
        gap: isMobile ? "20px" : "28px",
        justifyContent: "center",
        alignItems: "center",
        maxWidth: "780px", margin: "0 auto",
      }}>
        {VIDEOS.map((src, i) => (
          <div key={i} style={{
            width: cardW, height: cardH,
            borderRadius: "20px", overflow: "hidden",
            boxShadow: "0 8px 32px #f9a8d448",
            cursor: "pointer",
            border: "4px solid rgba(255,255,255,0.92)",
            transform: `rotate(${angles[i]}deg)`,
            transition: "transform 0.3s, box-shadow 0.3s",
            background: "#fce7f3",
            flexShrink: 0,
            WebkitTapHighlightColor: "transparent",
            position: "relative",
          }}
            onClick={() => toggleVideo(i)}
            onTouchStart={e => {
              if (openVideo !== i) {
                e.currentTarget.style.transform = "rotate(0) scale(1.03)";
                e.currentTarget.style.boxShadow = "0 20px 50px #f9a8d460";
              }
            }}
            onTouchEnd={e => {
              if (openVideo !== i) {
                e.currentTarget.style.transform = `rotate(${angles[i]}deg)`;
                e.currentTarget.style.boxShadow = "0 8px 32px #f9a8d448";
              }
            }}
            onMouseEnter={e => {
              if (openVideo !== i) {
                e.currentTarget.style.transform = "rotate(0) scale(1.06)";
                e.currentTarget.style.boxShadow = "0 20px 50px #f9a8d460";
              }
            }}
            onMouseLeave={e => {
              if (openVideo !== i) {
                e.currentTarget.style.transform = `rotate(${angles[i]}deg)`;
                e.currentTarget.style.boxShadow = "0 8px 32px #f9a8d448";
              }
            }}
          >
            {/* Video */}
            <video
              ref={el => videoRefs.current[i] = el}
              muted
              loop
              playsInline
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            >
              <source src={src} type="video/mp4" />
            </video>

            {/* Left Curtain */}
            <div style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "50%",
              height: "100%",
              background: "linear-gradient(90deg, #c41e3a 0%, #8b1428 100%)",
              transition: "transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
              transform: openVideo === i ? "translateX(-100%)" : "translateX(0)",
              zIndex: 10,
              boxShadow: "inset -2px 0 8px rgba(0,0,0,0.4)",
            }} />

            {/* Right Curtain */}
            <div style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: "50%",
              height: "100%",
              background: "linear-gradient(270deg, #c41e3a 0%, #8b1428 100%)",
              transition: "transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
              transform: openVideo === i ? "translateX(100%)" : "translateX(0)",
              zIndex: 10,
              boxShadow: "inset 2px 0 8px rgba(0,0,0,0.4)",
            }} />

            {/* Play Icon when curtains closed */}
            {openVideo !== i && (
              <div style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                fontSize: "48px",
                zIndex: 5,
                animation: "heroBob 1.5s ease-in-out infinite",
              }}>
                ▶️
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
//  OUR STORY
// ─────────────────────────────────────────────
function OurStory({ pauseCardsRef }) {
  const isMobile = useIsMobile();
  const audioRef = useRef(null);
  const sectionRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setPlaying(true);
    const handlePause = () => setPlaying(false);
    const handleEnded = () => setPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  const handlePlayClick = () => {
    if (audioRef.current) {
      if (playing) {
        audioRef.current.pause();
        setPlaying(false);
      } else {
        pauseCardsRef?.current?.();
        audioRef.current.play().catch(() => { });
        setPlaying(true);
      }
    }
  };

  return (
    <section ref={sectionRef} style={{ padding: isMobile ? "60px 16px 80px" : "80px 24px 110px", position: "relative", zIndex: 1 }}>
      <Cloud style={{ top: "3%", left: "0", animation: "cloudDrift 20s ease-in-out infinite" }} size={isMobile ? 110 : 155} opacity={0.25} />
      <Cloud style={{ bottom: "3%", right: "0", animation: "cloudDrift 16s ease-in-out infinite reverse" }} size={isMobile ? 100 : 140} opacity={0.25} />

      <h2 style={{
        fontFamily: "'Playfair Display',serif", textAlign: "center",
        fontSize: isMobile ? "28px" : "clamp(28px,5vw,46px)",
        color: "#9d174d", marginBottom: "8px",
      }}>our story 🌙</h2>
      <p style={{ textAlign: "center", fontStyle: "italic", color: "#db2777", opacity: 0.55, marginBottom: "32px", fontSize: "14px" }}>
        march 5 · midnight · a rooftop · and you
      </p>

      {/* Play Button to Unlock Story */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "44px", flexDirection: "column", alignItems: "center", gap: "12px" }}>
        <button
          onClick={handlePlayClick}
          style={{
            padding: isMobile ? "12px 28px" : "14px 36px",
            borderRadius: "30px",
            border: "2px solid rgba(249,168,212,0.5)",
            background: playing
              ? "linear-gradient(145deg, #f472b6, #a78bfa)"
              : "rgba(255,255,255,0.6)",
            backdropFilter: "blur(16px)",
            cursor: "pointer",
            fontSize: isMobile ? "14px" : "16px",
            color: playing ? "white" : "#9d174d",
            fontWeight: "600",
            fontFamily: "'Playfair Display',serif",
            transition: "all 0.4s ease",
            boxShadow: playing ? "0 8px 24px rgba(244,114,182,0.4)" : "0 4px 12px rgba(249,168,212,0.2)",
            letterSpacing: "1px",
          }}
        >
          {playing ? "⏸ PAUSE STORY" : "▶ PLAY TO UNLOCK STORY"}
        </button>

        {/* Now-playing pill */}
        <div style={{
          display: "flex", alignItems: "center", gap: "8px",
          padding: "10px 20px", borderRadius: "99px",
          background: "rgba(255,255,255,0.55)",
          backdropFilter: "blur(16px)",
          border: "1.5px solid rgba(249,168,212,0.35)",
          boxShadow: "0 4px 16px #f9a8d425",
          opacity: playing ? 1 : 0,
          transition: "opacity 0.6s ease",
          pointerEvents: playing ? "auto" : "none",
        }}>
          {/* animated bars */}
          <div style={{ display: "flex", gap: "3px", alignItems: "flex-end", height: "16px" }}>
            {[1, 2, 3].map(n => (
              <div key={n} style={{
                width: "3px", borderRadius: "99px",
                background: "linear-gradient(180deg,#f472b6,#a78bfa)",
                animation: playing ? `barBounce${n} 0.9s ease-in-out infinite` : "none",
                height: playing ? "100%" : "4px",
                transition: "height 0.3s",
              }} />
            ))}
          </div>
          <span style={{ fontFamily: "'Lora',serif", fontSize: "12px", color: "#9d174d", fontStyle: "italic", letterSpacing: "0.5px" }}>
            The Night We Met · Lord Huron
          </span>
        </div>

        <audio ref={audioRef} src="/audio/night.mp3" loop />
      </div>

      {/* Story - Only visible when playing */}
      {playing && (
        <div style={{
          maxWidth: "680px", margin: "0 auto",
          background: "rgba(255,255,255,0.6)",
          backdropFilter: "blur(24px)",
          borderRadius: isMobile ? "24px" : "32px",
          padding: isMobile ? "28px 20px" : "clamp(32px,6vw,60px)",
          boxShadow: "0 16px 60px #f9a8d432",
          border: "1.5px solid rgba(249,168,212,0.3)",
          position: "relative",
          animation: "fadeUp 0.8s ease both",
        }}>
          <div style={{
            position: "absolute", top: "14px", left: "20px",
            fontSize: "70px", lineHeight: 1, opacity: 0.12,
            fontFamily: "'Playfair Display',serif", color: "#f9a8d4",
            pointerEvents: "none",
          }}>"</div>

          {STORY_PARAS.map((p, i) => (
            <div key={i} style={{ display: "flex", gap: "12px", marginBottom: "22px", alignItems: "flex-start" }}>
              <span style={{ fontSize: isMobile ? "18px" : "20px", marginTop: "4px", flexShrink: 0 }}>{p.icon}</span>
              <p style={{
                lineHeight: 1.9, color: "#831843",
                fontSize: isMobile ? "14px" : "clamp(14px,1.7vw,17px)",
                fontStyle: "italic",
              }}>{p.text}</p>
            </div>
          ))}

          <p style={{
            marginTop: "28px", textAlign: "right",
            fontFamily: "'Playfair Display',serif",
            fontSize: isMobile ? "16px" : "18px",
            color: "#db2777", fontStyle: "italic",
          }}>— forever yours, always ✦</p>
        </div>
      )}

      {/* Message when not playing */}
      {!playing && (
        <div style={{
          maxWidth: "680px", margin: "0 auto",
          textAlign: "center",
          padding: isMobile ? "40px 20px" : "60px 40px",
          color: "#db2777",
          opacity: 0.6,
          fontStyle: "italic",
          fontSize: isMobile ? "16px" : "18px",
          animation: "fadeUp 0.6s ease both",
        }}>
          🎵 Press play above to unlock the story 🎵
        </div>
      )}
    </section>
  );
}

// ─────────────────────────────────────────────
//  GHAZAL
// ─────────────────────────────────────────────
function GhazalSection() {
  const isMobile = useIsMobile();
  return (
    <section style={{
      padding: isMobile ? "60px 16px" : "80px 24px",
      background: "linear-gradient(180deg,transparent,rgba(237,233,254,0.45),transparent)",
      position: "relative", zIndex: 1,
    }}>
      <h2 style={{
        fontFamily: "'Playfair Display',serif", textAlign: "center",
        fontSize: isMobile ? "24px" : "clamp(26px,5vw,44px)",
        color: "#7c3aed", marginBottom: "8px",
      }}> 🌹</h2>
      <p style={{ textAlign: "center", fontStyle: "italic", color: "#9d174d", opacity: 0.55, marginBottom: "32px", fontSize: "13px" }}>
        Parwana kahe Shama se
      </p>
      <div style={{
        maxWidth: "580px", margin: "0 auto",
        background: "rgba(255,255,255,0.58)",
        backdropFilter: "blur(20px)",
        borderRadius: isMobile ? "24px" : "32px",
        padding: isMobile ? "28px 20px" : "clamp(32px,5vw,52px)",
        boxShadow: "0 12px 48px #c084fc26",
        border: "1.5px solid rgba(192,132,252,0.25)",
        textAlign: "center",
      }}>
        {GHAZAL_LINES.map((line, i) =>
          line === "" ? (
            <div key={i} style={{ height: "16px" }} />
          ) : (
            <p key={i} style={{
              fontFamily: "'Noto Serif Devanagari','Lora',serif",
              fontSize: isMobile ? "14px" : "clamp(14px,2vw,18px)",
              lineHeight: 1.9,
              color: i === GHAZAL_LINES.length - 1 ? "#db2777" : "#6b21a8",
              fontStyle: i === GHAZAL_LINES.length - 1 ? "italic" : "normal",
              marginBottom: "2px",
            }}>{line}</p>
          )
        )}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
//  APP ROOT
// ─────────────────────────────────────────────
export default function App() {
  const isMobile = useIsMobile();
  const pauseCardsRef = useRef(null);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Lora:ital@0;1&family=Noto+Serif+Devanagari:wght@400;600&display=swap');

        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        html { scroll-behavior:smooth; -webkit-text-size-adjust:100%; }
        body {
          background:linear-gradient(160deg,#fff0f6 0%,#fce7f3 30%,#ede9fe 65%,#dbeafe 100%);
          min-height:100vh;
          font-family:'Lora',serif;
          overflow-x:hidden;
        }
        /* smooth touch scrolling on iOS */
        * { -webkit-overflow-scrolling:touch; }
        /* remove tap highlight globally */
        * { -webkit-tap-highlight-color:transparent; }

        @keyframes floatUp {
          0%   { transform:translateY(0) scale(1);      opacity:0.55; }
          50%  { transform:translateY(-45vh) scale(1.1); opacity:0.35; }
          100% { transform:translateY(-95vh) scale(0.8); opacity:0;   }
        }
        @keyframes cloudDrift {
          0%,100% { transform:translateX(-40px); }
          50%     { transform:translateX(40px); }
        }
        @keyframes spin {
          from { transform:rotate(0deg); }
          to   { transform:rotate(360deg); }
        }
        @keyframes heroBob {
          0%,100% { transform:translateY(0); }
          50%     { transform:translateY(-14px); }
        }
        @keyframes starPop {
          0%,100% { transform:scale(1) rotate(0deg); }
          50%     { transform:scale(1.35) rotate(15deg); }
        }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(20px); }
          to   { opacity:1; transform:translateY(0); }
        }
      `}</style>

      <FloatingHearts />

      {/* ── HERO ── */}
      <section style={{
        minHeight: "100svh",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        position: "relative", overflow: "hidden",
        padding: isMobile ? "60px 20px 40px" : "70px 24px 50px",
      }}>
        {/* clouds — fewer & smaller on mobile */}
        <Cloud style={{ top: "5%", left: "-4%", animation: "cloudDrift 14s ease-in-out infinite" }} size={isMobile ? 130 : 190} opacity={0.4} />
        <Cloud style={{ top: "12%", right: "-3%", animation: "cloudDrift 19s ease-in-out infinite reverse" }} size={isMobile ? 100 : 155} opacity={0.36} />
        <Cloud style={{ bottom: "10%", left: "2%", animation: "cloudDrift 22s ease-in-out infinite" }} size={isMobile ? 90 : 130} opacity={0.3} />
        {!isMobile && <Cloud style={{ bottom: "8%", right: "3%", animation: "cloudDrift 17s ease-in-out infinite reverse" }} size={170} opacity={0.36} />}

        {/* juggling png */}
        <div style={{ animation: "heroBob 4s ease-in-out infinite", position: "relative", zIndex: 2, marginBottom: "8px" }}>
          <JugglingGirl size={isMobile ? 170 : 215} />
        </div>

        <p style={{
          fontFamily: "'Playfair Display',serif",
          fontSize: isMobile ? "11px" : "14px",
          color: "#db2777", letterSpacing: "6px", textTransform: "uppercase",
          opacity: 0.58, zIndex: 2, marginBottom: "8px",
          animation: "fadeUp 1s ease both",
        }}>✦ swiftie ✦</p>

        <h1 style={{
          fontFamily: "'Playfair Display',serif",
          fontSize: isMobile ? "clamp(64px,18vw,88px)" : "clamp(72px,13vw,120px)",
          color: "#9d174d",
          textAlign: "center",
          lineHeight: 1.0,
          letterSpacing: "-3px",
          position: "relative", zIndex: 2,
          textShadow: "0 6px 48px #f9a8d472",
          animation: "fadeUp 1.2s ease both",
        }}>
          Happiest Birthday
        </h1>

        <p style={{
          fontFamily: "'Playfair Display',serif", fontStyle: "italic",
          fontSize: isMobile ? "13px" : "clamp(14px,2.4vw,21px)",
          color: "#db2777", opacity: 0.62,
          marginTop: "10px", letterSpacing: isMobile ? "1px" : "2px",
          zIndex: 2, textAlign: "center",
          animation: "fadeUp 1.5s ease both",
        }}>
          chaotic · music soul · Daydreamer ✦
        </p>

        <div style={{
          position: "absolute", bottom: "22px",
          fontSize: "18px", opacity: 0.35,
          animation: "heroBob 2.2s ease-in-out infinite", zIndex: 2,
        }}>↓</div>
      </section>

      {/* ── GHAZAL ── */}
      <GhazalSection />

      {/* ── SONGS ── */}
      <section style={{ padding: isMobile ? "60px 16px" : "80px 24px", position: "relative", zIndex: 1 }}>
        <h2 style={{
          fontFamily: "'Playfair Display',serif", textAlign: "center",
          fontSize: isMobile ? "26px" : "clamp(28px,5vw,46px)",
          color: "#7c3aed", marginBottom: "10px",
        }}>our songs 🎵</h2>
        <p style={{ textAlign: "center", color: "#9d174d", opacity: 0.55, fontStyle: "italic", marginBottom: "36px", fontSize: "13px" }}>
          60 playlists strong — but these ones live closest to my heart
        </p>
        <SongCards pauseAllRef={pauseCardsRef} />
      </section>

      {/* ── VIDEOS ── */}
      <VideoGallery />

      {/* ── STORY ── */}
      <OurStory pauseCardsRef={pauseCardsRef} />

      {/* ── FOOTER ── */}
      <footer style={{
        textAlign: "center",
        padding: isMobile ? "32px 20px" : "40px 24px",
        fontSize: "12px", color: "#db2777", opacity: 0.4,
        letterSpacing: "1.5px", fontStyle: "italic",
      }}>
        made with every bit of love i have<br />
        for the girl who belongs on clouds 💕
      </footer>
    </>
  );
}