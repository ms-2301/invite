import React, { useState, useMemo } from "react";
import envelopeImage from "../asset/stamp.png";

/**
 * WeddingEnvelopeReveal
 * A traditional Indian wedding-invitation envelope. Tapping the wax seal
 * unfolds the flap and lifts the card out from inside, revealing an
 * "Open Invitation" button that calls onUnlock.
 */
const WeddingEnvelopeReveal = ({ onUnlock }) => {
  const [stage, setStage] = useState("closed"); // closed -> opening -> open

  const handleTap = () => {
    if (stage !== "closed") return;
    setStage("opening");
    setTimeout(() => {
      setStage("open");
      if (onUnlock) onUnlock();
    }, 350);
  };

  const stars = useMemo(
    () =>
      Array.from({ length: 20 }).map((_, i) => ({
        left: (i * 13) % 100,
        top: (i * 9) % 80,
        size: 1 + (i % 3),
        opacity: 0.4 + ((i % 4) * 0.15),
        delay: (i * 0.1) % 10,
      })),
    []
  );

  const snowflakes = useMemo(
    () =>
      Array.from({ length: 16 }).map((_, i) => ({
        left: (i * 11) % 100,
        delay: (i * 1.2) % 8,
        duration: 8 + ((i * 2) % 6),
        size: 4 + (i % 4),
        opacity: 0.45 + ((i % 3) * 0.15),
      })),
    []
  );

  return (
    <div className="wer-scene">
      <div className="wer-bg" />
      <div className="wer-vignette" />

      <div className="wer-stars" aria-hidden="true">
        {stars.map((s, i) => (
          <span
            key={i}
            className="wer-star"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              opacity: s.opacity,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="wer-snow" aria-hidden="true">
        {snowflakes.map((f, i) => (
          <span
            key={i}
            className="wer-snowflake"
            style={{
              left: `${f.left}%`,
              animationDelay: `${f.delay}s`,
              animationDuration: `${f.duration}s`,
              width: `${f.size}px`,
              height: `${f.size}px`,
              opacity: f.opacity,
            }}
          />
        ))}
      </div>

      <div className={`wer-prompt ${stage !== "closed" ? "wer-prompt-hide" : ""}`}>
        <div className="wer-prompt-sub">Tap the seal to open your invitation</div>
      </div>

      <div className="wer-stage">
        <div
          className={`wer-envelope wer-${stage}`}
          onClick={handleTap}
          role="button"
          tabIndex={0}
          aria-label="Open wedding invitation"
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleTap()}
        >
          {/* envelope back panel */}
          <div className="wer-back">
            <svg viewBox="0 0 10 10" className="wer-corner wer-corner-tl" preserveAspectRatio="none">
              <path d="M0 3 Q3 3 3 0" fill="none" />
            </svg>
            <span className="wer-motif wer-motif-tl">❦</span>
            <span className="wer-motif wer-motif-tr">❦</span>
            <span className="wer-motif wer-motif-bl">❦</span>
            <span className="wer-motif wer-motif-br">❦</span>
          </div>

          {/* card that lifts out */}
          <div className="wer-card">
            <div className="wer-card-border">
              <div className="wer-card-glyph">✦</div>
            
              <div className="wer-card-name" y-axis="80">
                — M & K —
              </div>
              {stage === "open" && (
                <button
                  className="wer-unlock-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onUnlock && onUnlock();
                  }}
                >
                  Open Invitation
                </button>
              )}
            </div>
          </div>

          {/* side pockets */}
          <div className="wer-pocket wer-pocket-left" />
          <div className="wer-pocket wer-pocket-right" />
          <div className="wer-pocket wer-pocket-bottom" />

          {/* flap */}
          <div className="wer-flap">
            <div className="wer-flap-inner" />
          </div>

          {/* wax seal */}
          <div className="wer-seal" role="img" aria-label="Ganesha seal">
            <img src={envelopeImage} alt="Ganesha seal artwork" className="wer-seal-img" />
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,700;1,600&family=Poppins:wght@300;400;500&display=swap');

        * { box-sizing: border-box; }

        .wer-scene {
          position: relative;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          background: #2b0509;
          font-family: 'Poppins', sans-serif;
        }

        .wer-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 18% 18%, rgba(255, 225, 235, 0.28), transparent 18%),
            radial-gradient(circle at 82% 12%, rgba(255, 245, 190, 0.22), transparent 18%),
            radial-gradient(circle at 50% 78%, rgba(248, 190, 210, 0.14), transparent 26%),
            radial-gradient(circle at 50% 40%, rgba(255, 235, 225, 0.08), transparent 20%),
            linear-gradient(160deg, #2b162a 0%, #372240 35%, #1d1220 100%);
        }

        .wer-vignette {
          position: absolute;
          inset: 0;
          box-shadow: inset 0 0 18vw rgba(0, 0, 0, 0.52);
          pointer-events: none;
        }

        .wer-stars,
        .wer-snow {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .wer-star,
        .wer-snowflake {
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.85);
          box-shadow: 0 0 10px rgba(255, 238, 180, 0.5);
        }

        .wer-star {
          background: rgba(255, 248, 220, 0.95);
          box-shadow: 0 0 12px rgba(255, 242, 180, 0.8);
          filter: blur(0.4px);
          animation: wer-twinkle 4s infinite ease-in-out;
        }

        .wer-snowflake {
          background: rgba(255, 255, 255, 0.9);
          width: 6px;
          height: 6px;
          box-shadow: 0 0 12px rgba(255, 255, 255, 0.55);
          animation-name: wer-snow-fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        @keyframes wer-twinkle {
          0%, 100% { opacity: 0.4; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.2); }
        }

        @keyframes wer-snow-fall {
          0% { transform: translateY(-10vh); opacity: 0; }
          10% { opacity: 0.7; }
          90% { opacity: 0.3; }
          100% { transform: translateY(112vh); opacity: 0; }
        }

        .wer-prompt {
          position: absolute;
          top: clamp(20px, 6vh, 56px);
          left: 50%;
          transform: translateX(-50%);
          text-align: center;
          color: #f2d379;
          pointer-events: none;
          transition: opacity 0.4s ease;
          z-index: 5;
        }
        .wer-prompt-hide { opacity: 0; }
        .wer-prompt-hindi {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(20px, 4vw, 30px);
          letter-spacing: 0.06em;
          text-shadow: 0 2px 12px rgba(0,0,0,0.6);
        }
        .wer-prompt-sub {
          margin-top: 6px;
          font-size: clamp(11px, 2vw, 14px);
          font-weight: 300;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #e8cfa0;
          opacity: 0.85;
        }

        .wer-stage {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          perspective: 1400px;
        }

        .wer-envelope {
          position: relative;
          width: 100%;
          height: 100%;
          cursor: pointer;
          transform-style: preserve-3d;
        }

        .wer-back {
          position: absolute;
          inset: 0;
          background: linear-gradient(155deg, #7a1f2b 0%, #5a0f1b 100%);
          border: 1.5px solid #d4af37;
          border-radius: 6px;
          box-shadow: 0 25px 60px rgba(0,0,0,0.55), 0 0 0 4px rgba(212,175,55,0.08) inset;
        }

        .wer-motif {
          position: absolute;
          color: rgba(212,175,55,0.55);
          font-size: 16px;
          line-height: 1;
        }
        .wer-motif-tl { top: 8px; left: 10px; }
        .wer-motif-tr { top: 8px; right: 10px; transform: scaleX(-1); }
        .wer-motif-bl { bottom: 8px; left: 10px; transform: scaleY(-1); }
        .wer-motif-br { bottom: 8px; right: 10px; transform: scale(-1,-1); }
        .wer-corner { display: none; }

        .wer-pocket {
          position: absolute;
          background: linear-gradient(155deg, #6b1220, #4a0c16);
          border: 1px solid rgba(212,175,55,0.55);
        }
        .wer-pocket-left {
          left: 0; top: 0; bottom: 0; width: 52%;
          clip-path: polygon(0 0, 100% 50%, 0 100%);
        }
        .wer-pocket-right {
          right: 0; top: 0; bottom: 0; width: 52%;
          clip-path: polygon(100% 0, 0 50%, 100% 100%);
        }
        .wer-pocket-bottom {
          left: 0; right: 0; bottom: 0; height: 62%;
          clip-path: polygon(0 100%, 50% 25%, 100% 100%);
          background: linear-gradient(0deg, #6b1220, #55101c);
        }

        .wer-card {
          position: absolute;
          left: 6%;
          right: 6%;
          top: 10%;
          height: 75%;
          display: flex;
          justify-content: center;
          transform: translateY(6%);
          transition: transform 0.85s cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 2;
        }
        .wer-opening .wer-card,
        .wer-open .wer-card {
          transform: translateY(-58%);
        }

        .wer-card-border {
          width: 100%;
          height: 100%;
          background: rgba(255, 255, 255, 0.14);
          border: 1px solid rgba(255, 230, 170, 0.3);
          border-radius: 18px;
          padding: 24px 18px 22px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          box-shadow: 0 24px 80px rgba(0, 0, 0, 0.25);
          backdrop-filter: blur(16px);
          position: relative;
          overflow: hidden;
        }
        .wer-seal-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
        }
        .wer-seal {
          position: absolute;
          top: 60%;
          bottom: 90%;
          left: 50%;
          width: 50%;
          height: 50%;
          transform: translate(-50%, -50%) scale(1);
          border-radius: 50%;
          background: radial-gradient(circle at 35% 30%, #f2d379, #c9962f 55%, #8a5a2a 100%);
          border: 2px solid #f2d379;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 6px 16px rgba(0,0,0,0.5), 0 0 0 3px rgba(212,175,55,0.15);
          z-index: 15;
          transition: opacity 0.45s ease, transform 0.45s ease;
          animation: wer-seal-pulse 2.6s ease-in-out infinite;
        }
        .wer-card-art {
          width: 100%;
          max-height: 140px;
          object-fit: contain;
          border-radius: 4px;
          margin-bottom: 12px;
          box-shadow: inset 0 0 0 1px rgba(0,0,0,0.05);
        }
        .wer-card-border::before {
          content: "";
          position: absolute;
          inset: 5px;
          border: 1px solid rgba(212,175,55,0.5);
          border-radius: 2px;
          pointer-events: none;
        }

        .wer-card-glyph {
          color: #f4d77b;
          font-size: 14px;
          margin-bottom: 4px;
        }
        .wer-card-heading {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          font-weight: 600;
          font-size: clamp(15px, 2.6vw, 20px);
          color: #fbe2a5;
          text-shadow: 0 2px 12px rgba(255, 215, 115, 0.25);
        }
        .wer-card-sub {
          margin-top: 3px;
          font-size: clamp(9px, 1.5vw, 11px);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #8a5a2a;
        }
        .wer-card-name {
          margin-top: 150px;
          font-family: 'Cormorant Garamond', serif;
          font-weight: 700;
          font-size: clamp(37px, 7vw, 40px);
          letter-spacing: 0.08em;
          color: #a8781f;
        }

        .wer-unlock-btn {
          margin-top: 14px;
          padding: 10px 22px;
          font-family: 'Poppins', sans-serif;
          font-size: clamp(11px, 1.8vw, 13px);
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #fff8e7;
          background: linear-gradient(135deg, #c9962f 0%, #8a5a2a 100%);
          border: none;
          border-radius: 999px;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(201,150,47,0.5);
          animation: wer-fadein 0.5s ease-in, wer-btn-pulse 2.4s ease-in-out infinite 0.5s;
        }

        @keyframes wer-fadein {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes wer-btn-pulse {
          0%, 100% { box-shadow: 0 8px 24px rgba(201,150,47,0.5); }
          50%      { box-shadow: 0 8px 34px rgba(201,150,47,0.85); }
        }

        .wer-flap {
          position: absolute;
          left: -1.5px;
          right: -1.5px;
          top: -1.5px;
          height: 62%;
          clip-path: polygon(0 0, 100% 0, 50% 78%);
          transform-origin: top center;
          transform-style: preserve-3d;
          transition: transform 0.35s cubic-bezier(0.45, 0, 0.2, 1);
          z-index: 4;
          backface-visibility: hidden;
        }
        .wer-flap-inner {
          width: 100%;
          height: 100%;
          background: linear-gradient(160deg, #8a2536 0%, #601020 100%);
          border: 1.5px solid #d4af37;
        }
        .wer-opening .wer-flap,
        .wer-open .wer-flap {
          transform: rotateX(-172deg);
        }

        .wer-seal {
          position: absolute;
          top: 45%;
          left: 50%;
          width: clamp(150px, 8vw, 80px);
          height: clamp(150px, 8vw, 100px);
          transform: translate(-50%, -50%) scale(1);
          border-radius: 50%;
          background: radial-gradient(circle at 35% 30%, #f2d379, #c9962f 55%, #8a5a2a 100%);
          border: 2px solid #f2d379;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 6px 16px rgba(0,0,0,0.5), 0 0 0 3px rgba(212,175,55,0.15);
          z-index: 5;
          transition: opacity 0.45s ease, transform 0.45s ease;
          animation: wer-seal-pulse 2.6s ease-in-out infinite;
        }
        .wer-seal-glyph {
          color: #601020;
          font-size: clamp(18px, 3.2vw, 24px);
          font-weight: 700;
        }
        @keyframes wer-seal-pulse {
          0%, 100% { box-shadow: 0 6px 16px rgba(0,0,0,0.5), 0 0 0 3px rgba(212,175,55,0.15); }
          50%      { box-shadow: 0 6px 22px rgba(0,0,0,0.5), 0 0 0 8px rgba(212,175,55,0.08); }
        }
        .wer-opening .wer-seal,
        .wer-open .wer-seal {
          opacity: 0;
          transform: translate(-50%, -50%) scale(0.4);
        }

        @media (prefers-reduced-motion: reduce) {
          .wer-star, .wer-snowflake, .wer-seal, .wer-unlock-btn { animation: none !important; }
          .wer-flap, .wer-card, .wer-seal { transition-duration: 0.3s !important; }
        }
      `}</style>
    </div>
  );
};

export default WeddingEnvelopeReveal;