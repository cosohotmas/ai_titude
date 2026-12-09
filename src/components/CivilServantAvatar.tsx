import React from 'react';
import { motion } from 'motion/react';

export type JuniorMood =
  | 'wave'
  | 'explain'
  | 'focus'
  | 'shield'
  | 'heart'
  | 'format'
  | 'search'
  | 'polish'
  | 'quiz'
  | 'celebrate';

interface CivilServantAvatarProps {
  mood: JuniorMood;
  className?: string;
}

export const CivilServantAvatar: React.FC<CivilServantAvatarProps> = ({
  mood,
  className = '',
}) => {
  const getCharacterMotion = () => {
    switch (mood) {
      case 'celebrate':
        return { y: [0, -5, 0, -3, 0] };
      case 'shield':
      case 'search':
        return { y: [0, -2, 0] };
      default:
        return { y: [0, -2.5, 0] };
    }
  };

  const isWaving = mood === 'wave' || mood === 'explain' || mood === 'polish';
  const isCelebrating = mood === 'celebrate';

  return (
    <div className={`relative select-none ${className}`}>
      <svg
        viewBox="0 0 260 260"
        className="w-full h-full overflow-visible"
        aria-label="노트북 책상 앞에서 AI 도우미와 함께 안내하는 신입 주무관 일러스트"
        role="img"
      >
        <defs>
          <radialGradient id="warmBackdrop" cx="50%" cy="46%" r="50%">
            <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.85" />
            <stop offset="65%" stopColor="#e0f2fe" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#f8fafc" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="suitNavy" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e40af" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </linearGradient>
          <linearGradient id="skinWarm" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffedd5" />
            <stop offset="100%" stopColor="#fed7aa" />
          </linearGradient>
          <linearGradient id="hairDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3f2e26" />
            <stop offset="100%" stopColor="#271c17" />
          </linearGradient>
          <linearGradient id="deskOak" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#eab377" />
            <stop offset="100%" stopColor="#d99b56" />
          </linearGradient>
        </defs>

        {/* Soft Warm Cream & Sky Ambient Halo */}
        <circle cx="130" cy="128" r="114" fill="url(#warmBackdrop)" />

        {/* Decorative Gentle Stars / Sparkles (matching flat editorial warmth) */}
        <path
          d="M 38 78 L 41 85 L 48 88 L 41 91 L 38 98 L 35 91 L 28 88 L 35 85 Z"
          fill="#fbbf24"
          opacity="0.85"
        />
        <circle cx="226" cy="144" r="3.5" fill="#93c5fd" />
        <circle cx="34" cy="150" r="2.8" fill="#86efac" />

        {/* Seated Character Group */}
        <motion.g
          animate={getCharacterMotion()}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Left Arm (Viewer Left - Resting or Raised on Celebrate) */}
          {isCelebrating ? (
            <motion.g
              animate={{ rotate: [-6, 8, -6] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '92px', originY: '154px' }}
            >
              <path
                d="M 92 154 L 62 126"
                stroke="url(#suitNavy)"
                strokeWidth="17"
                strokeLinecap="round"
              />
              <circle cx="58" cy="122" r="9" fill="#fed7aa" stroke="#f59e0b" strokeOpacity="0.25" />
            </motion.g>
          ) : (
            <g>
              <path
                d="M 92 154 Q 76 172 80 192"
                fill="none"
                stroke="url(#suitNavy)"
                strokeWidth="17"
                strokeLinecap="round"
              />
              <circle cx="82" cy="193" r="8.5" fill="#fed7aa" />
            </g>
          )}

          {/* Right Arm (Viewer Right - Friendly Wave / Point / Rest) */}
          {(isWaving || isCelebrating) ? (
            <motion.g
              animate={{ rotate: [-8, 12, -8] }}
              transition={{ duration: 1.0, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '152px', originY: '154px' }}
            >
              <path
                d="M 152 154 L 184 128"
                stroke="url(#suitNavy)"
                strokeWidth="17"
                strokeLinecap="round"
              />
              <path
                d="M 176 135 L 182 130"
                stroke="#ffffff"
                strokeWidth="15"
                strokeLinecap="butt"
              />
              <circle cx="189" cy="123" r="9.5" fill="#fed7aa" stroke="#fdba74" strokeWidth="1" />
              <path
                d="M 200 113 Q 205 119 202 126"
                fill="none"
                stroke="#60a5fa"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </motion.g>
          ) : (
            <g>
              <path
                d="M 152 154 Q 168 172 162 192"
                fill="none"
                stroke="url(#suitNavy)"
                strokeWidth="17"
                strokeLinecap="round"
              />
              <circle cx="160" cy="193" r="8.5" fill="#fed7aa" />
            </g>
          )}

          {/* Upper Torso / Navy Suit Jacket + White Shirt + Blue Tie + ID Lanyard */}
          <path
            d="M 84 156 C 84 143, 98 138, 122 138 C 146 138, 160 143, 160 156 L 164 206 L 80 206 Z"
            fill="url(#suitNavy)"
          />
          {/* White Shirt Collar & Front */}
          <polygon points="104,138 140,138 122,190" fill="#ffffff" />
          <polygon points="104,138 122,152 110,155" fill="#f1f5f9" />
          <polygon points="140,138 122,152 134,155" fill="#f1f5f9" />
          {/* Blue Tie */}
          <polygon points="118,145 126,145 125,176 122,182 119,176" fill="#2563eb" />
          <polygon points="116,139 128,139 125,147 119,147" fill="#1d4ed8" />
          {/* Blazer Lapels */}
          <polygon points="104,138 92,142 102,178 120,190" fill="#1d4ed8" opacity="0.45" />
          <polygon points="140,138 152,142 142,178 124,190" fill="#1d4ed8" opacity="0.45" />

          {/* Blue ID Lanyard */}
          <path
            d="M 104 139 L 119 180 L 125 180 L 140 139"
            fill="none"
            stroke="#0284c7"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="119" y="177" width="6" height="4.5" rx="1.5" fill="#94a3b8" />
          {/* Mini Employee ID Card peeking above laptop */}
          <rect
            x="111"
            y="181"
            width="22"
            height="16"
            rx="3"
            fill="#ffffff"
            stroke="#cbd5e1"
            strokeWidth="1.2"
          />
          <rect x="111" y="181" width="22" height="4.5" rx="2" fill="#1d4ed8" />

          {/* Neck */}
          <rect x="113" y="126" width="18" height="15" rx="6" fill="#fed7aa" />

          {/* Ears */}
          <circle cx="74" cy="91" r="9" fill="#fed7aa" />
          <circle cx="170" cy="91" r="9" fill="#fed7aa" />

          {/* Full Hair Crown & Back */}
          <path
            d="M 67 88 C 65 28, 179 28, 177 88 C 177 104, 171 110, 165 110 L 79 110 C 73 110, 67 104, 67 88 Z"
            fill="url(#hairDark)"
          />

          {/* Face */}
          <rect
            x="77"
            y="45"
            width="90"
            height="87"
            rx="42"
            fill="url(#skinWarm)"
          />

          {/* Soft Natural Bangs Framing Forehead */}
          <path
            d="M 70 88 C 68 30, 176 30, 174 88 C 170 76, 164 67, 155 64 C 147 71, 139 72, 132 65 C 123 73, 108 75, 90 71 C 81 69, 75 78, 70 88 Z"
            fill="url(#hairDark)"
          />
          <path
            d="M 92 44 Q 112 35 134 40"
            fill="none"
            stroke="#57433a"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Rosy Cheeks */}
          <ellipse cx="92" cy="101" rx="8" ry="4.8" fill="#fda4af" opacity="0.7" />
          <ellipse cx="152" cy="101" rx="8" ry="4.8" fill="#fda4af" opacity="0.7" />

          {/* Expressions by Mood */}
          {(mood === 'wave' || mood === 'explain' || mood === 'format' || mood === 'polish') && (
            <g>
              <circle cx="102" cy="90" r="5" fill="#1c1917" />
              <circle cx="104" cy="88" r="1.8" fill="#ffffff" />
              <circle cx="142" cy="90" r="5" fill="#1c1917" />
              <circle cx="144" cy="88" r="1.8" fill="#ffffff" />
              <path d="M 96 79 Q 102 76 108 79" fill="none" stroke="#1c1917" strokeWidth="2.1" strokeLinecap="round" />
              <path d="M 136 79 Q 142 76 148 79" fill="none" stroke="#1c1917" strokeWidth="2.1" strokeLinecap="round" />
              <path d="M 113 107 Q 122 115 131 107" fill="none" stroke="#1c1917" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          )}

          {mood === 'celebrate' && (
            <g>
              <path d="M 96 90 Q 102 82 108 90" fill="none" stroke="#1c1917" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 136 90 Q 142 82 148 90" fill="none" stroke="#1c1917" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 113 106 Q 122 118 131 106 Z" fill="#f43f5e" stroke="#1c1917" strokeWidth="2" strokeLinejoin="round" />
            </g>
          )}

          {(mood === 'focus' || mood === 'quiz') && (
            <g>
              <circle cx="102" cy="90" r="4.6" fill="#1c1917" />
              <circle cx="103.5" cy="88" r="1.6" fill="#ffffff" />
              <circle cx="142" cy="90" r="4.6" fill="#1c1917" />
              <circle cx="143.5" cy="88" r="1.6" fill="#ffffff" />
              <rect x="90" y="81" width="24" height="18" rx="5.5" fill="rgba(255,255,255,0.22)" stroke="#334155" strokeWidth="2.2" />
              <rect x="130" y="81" width="24" height="18" rx="5.5" fill="rgba(255,255,255,0.22)" stroke="#334155" strokeWidth="2.2" />
              <line x1="114" y1="90" x2="130" y2="90" stroke="#334155" strokeWidth="2.2" />
              <path d="M 115 109 Q 122 113 129 109" fill="none" stroke="#1c1917" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          )}

          {mood === 'shield' && (
            <g>
              <circle cx="102" cy="90" r="5" fill="#1c1917" />
              <circle cx="104" cy="88" r="1.8" fill="#ffffff" />
              <circle cx="142" cy="90" r="5" fill="#1c1917" />
              <circle cx="144" cy="88" r="1.8" fill="#ffffff" />
              <line x1="95" y1="78" x2="108" y2="80" stroke="#1c1917" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="136" y1="80" x2="149" y2="78" stroke="#1c1917" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M 116 109 Q 122 106 128 109" fill="none" stroke="#1c1917" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          )}

          {mood === 'heart' && (
            <g>
              <path d="M 96 90 Q 102 84 108 90" fill="none" stroke="#1c1917" strokeWidth="3" strokeLinecap="round" />
              <path d="M 136 90 Q 142 84 148 90" fill="none" stroke="#1c1917" strokeWidth="3" strokeLinecap="round" />
              <path d="M 113 107 Q 122 115 131 107" fill="none" stroke="#1c1917" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          )}

          {mood === 'search' && (
            <g>
              <circle cx="102" cy="90" r="5" fill="#1c1917" />
              <circle cx="104" cy="88" r="1.8" fill="#ffffff" />
              <circle cx="142" cy="90" r="5" fill="#1c1917" />
              <circle cx="144" cy="88" r="1.8" fill="#ffffff" />
              <path d="M 115 109 Q 122 106 129 109" fill="none" stroke="#1c1917" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          )}
        </motion.g>

        {/* Warm Wooden Desk Foreground (Image 3 style) */}
        <g>
          <rect x="24" y="204" width="212" height="12" rx="6" fill="url(#deskOak)" />
          <rect x="34" y="216" width="192" height="18" rx="4" fill="#c28344" opacity="0.3" />

          {/* Small Green Desk Plant on Left */}
          <g transform="translate(38, 173)">
            <path d="M 12 20 Q 4 8 10 2 Q 16 10 14 20 Z" fill="#22c55e" />
            <path d="M 15 20 Q 15 4 21 0 Q 25 10 18 20 Z" fill="#16a34a" />
            <path d="M 18 20 Q 26 9 25 16 Q 23 22 18 20 Z" fill="#4ade80" />
            <polygon points="8,19 24,19 21,32 11,32" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          </g>

          {/* Cozy Blue Coffee Mug on Right */}
          <g transform="translate(192, 180)">
            <path d="M 20 7 Q 27 7 27 13 Q 27 19 20 19" fill="none" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round" />
            <rect x="2" y="3" width="19" height="22" rx="4" fill="#2563eb" />
            <rect x="4" y="3" width="15" height="3" rx="1.5" fill="#60a5fa" opacity="0.6" />
          </g>

          {/* Silver Laptop in Center */}
          <g transform="translate(82, 158)">
            {/* Laptop Lid */}
            <rect
              x="0"
              y="0"
              width="82"
              height="46"
              rx="6"
              fill="#e2e8f0"
              stroke="#94a3b8"
              strokeWidth="1.6"
            />
            <rect x="5" y="4" width="72" height="36" rx="3" fill="#f8fafc" />
            {/* Mood Emblem on Laptop Lid */}
            {mood === 'heart' ? (
              <path
                d="M 41 18 C 38.5 14, 33 15, 33 19.5 C 33 24, 41 28.5, 41 28.5 C 41 28.5, 49 24, 49 19.5 C 49 15, 43.5 14, 41 18 Z"
                fill="#f43f5e"
              />
            ) : mood === 'shield' ? (
              <path
                d="M 41 13 L 49 16 L 49 23 C 49 28, 41 31.5, 41 31.5 C 41 31.5, 33 28, 33 23 L 33 16 Z"
                fill="#1d4ed8"
              />
            ) : (
              <circle cx="41" cy="22" r="6" fill="#2563eb" opacity="0.85" />
            )}
            {/* Laptop Base */}
            <rect x="-4" y="45" width="90" height="5" rx="2.5" fill="#94a3b8" />
          </g>
        </g>

        {/* Floating Friendly Mini AI Helper Robot (Inspired by Image 1 & Image 3) */}
        <motion.g
          transform="translate(178, 34)"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Soft halo */}
          <circle cx="28" cy="30" r="28" fill="#dbeafe" opacity="0.7" />
          {/* Antenna */}
          <line x1="28" y1="7" x2="28" y2="14" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="28" cy="5.5" r="3.5" fill="#60a5fa" />
          {/* Robot Body */}
          <rect x="11" y="14" width="34" height="27" rx="11" fill="#ffffff" stroke="#2563eb" strokeWidth="2.4" />
          {/* Robot Screen Face */}
          <rect x="16" y="19" width="24" height="16" rx="6" fill="#0f172a" />
          <circle cx="23" cy="26" r="2.2" fill="#38bdf8" />
          <circle cx="33" cy="26" r="2.2" fill="#38bdf8" />
          <path d="M 24.5 30.5 Q 28 33 31.5 30.5" fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" />
          {/* Cute Mini Arms */}
          <path d="M 10 28 Q 4 25 5 20" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
          <path d="M 46 28 Q 52 24 51 19" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
          {/* AI Tag or Mood Prop beside Mini Robot */}
          {mood === 'search' && (
            <g transform="translate(-8, 38)">
              <circle cx="8" cy="8" r="7" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2.5" />
              <line x1="13" y1="13" x2="18" y2="18" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
            </g>
          )}
          {mood === 'format' && (
            <g transform="translate(-6, 38)">
              <rect x="0" y="0" width="16" height="20" rx="3" fill="#ffffff" stroke="#16a34a" strokeWidth="2" />
              <line x1="4" y1="6" x2="12" y2="6" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" />
              <line x1="4" y1="11" x2="12" y2="11" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          )}
          {mood === 'heart' && (
            <path
              d="M 4 46 C 2 42, -3 43, -3 47 C -3 51, 4 55, 4 55 C 4 55, 11 51, 11 47 C 11 43, 6 42, 4 46 Z"
              fill="#e11d48"
            />
          )}
        </motion.g>
      </svg>
    </div>
  );
};
