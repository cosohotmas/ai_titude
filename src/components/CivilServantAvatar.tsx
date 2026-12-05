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
  const getBodyMotion = () => {
    switch (mood) {
      case 'celebrate':
        return { y: [0, -8, 0, -5, 0], rotate: [0, -2, 2, 0] };
      case 'shield':
      case 'search':
        return { y: [0, -3, 0], rotate: [-1.5, 1.5, -1.5] };
      default:
        return { y: [0, -4, 0] };
    }
  };

  return (
    <div className={`relative select-none ${className}`}>
      <motion.svg
        viewBox="0 0 220 240"
        className="w-full h-full drop-shadow-sm"
        animate={getBodyMotion()}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="사원증을 멘 신입 주무관 챗봇 캐릭터"
        role="img"
      >
        <defs>
          <linearGradient id="suitGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#172554" />
          </linearGradient>
          <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffedd5" />
            <stop offset="100%" stopColor="#fed7aa" />
          </linearGradient>
          <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="badgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f1f5f9" />
          </linearGradient>
        </defs>

        {/* Soft Ambient Halo Circle */}
        <circle cx="110" cy="118" r="96" fill="#dbeafe" opacity="0.55" />

        {/* Torso / Blazer & White Shirt */}
        <g>
          {/* Shoulders / Suit Jacket */}
          <path
            d="M 48 228 C 48 184, 72 168, 110 168 C 148 168, 172 184, 172 228 Z"
            fill="url(#suitGrad)"
          />
          {/* White Shirt V-neck */}
          <polygon points="90,168 130,168 110,214" fill="#ffffff" />
          {/* Tie / Collar Accent */}
          <polygon points="104,174 116,174 113,204 110,210 107,204" fill="#2563eb" />
          <polygon points="102,168 118,168 114,177 106,177" fill="#1d4ed8" />

          {/* ID Lanyard Strap around Neck */}
          <path
            d="M 88 167 L 106 206 L 114 206 L 132 167"
            fill="none"
            stroke="#0284c7"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Silver Clip */}
          <rect x="106" y="203" width="8" height="6" rx="2" fill="#94a3b8" />

          {/* Employee ID Card / Name Badge */}
          <g transform="translate(91, 208)">
            <rect
              x="0"
              y="0"
              width="38"
              height="24"
              rx="4"
              fill="url(#badgeGrad)"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            {/* Top Blue Header Stripe on Badge */}
            <rect x="0" y="0" width="38" height="6" rx="3" fill="#1d4ed8" />
            {/* Mini Photo Square */}
            <rect x="4" y="9" width="9" height="10" rx="1.5" fill="#bfdbfe" />
            <circle cx="8.5" cy="12.5" r="2.2" fill="#1d4ed8" />
            <path d="M 5.5 18 C 5.5 15.8, 11.5 15.8, 11.5 18" fill="#1d4ed8" />
            {/* Name & Title Lines */}
            <rect x="16" y="10" width="17" height="3" rx="1.2" fill="#334155" />
            <rect x="16" y="15.5" width="13" height="2.5" rx="1.2" fill="#94a3b8" />
          </g>
        </g>

        {/* Neck */}
        <rect x="99" y="150" width="22" height="22" rx="8" fill="#fed7aa" />

        {/* Ears */}
        <circle cx="57" cy="108" r="10" fill="#fed7aa" />
        <circle cx="163" cy="108" r="10" fill="#fed7aa" />

        {/* Back Hair */}
        <path
          d="M 54 102 C 52 54, 168 54, 166 102 C 166 122, 160 128, 155 128 L 65 128 C 60 128, 54 122, 54 102 Z"
          fill="url(#hairGrad)"
        />

        {/* Head / Face */}
        <rect
          x="61"
          y="58"
          width="98"
          height="98"
          rx="44"
          fill="url(#skinGrad)"
        />

        {/* Front Bangs / Hair */}
        <path
          d="M 57 96 C 58 46, 162 46, 163 96 C 154 78, 138 74, 125 83 C 115 70, 96 72, 85 83 C 73 76, 63 82, 57 96 Z"
          fill="url(#hairGrad)"
        />
        {/* Cute Ahoge / Top Hair Sprout */}
        <path
          d="M 108 51 Q 114 34 126 42 Q 115 47 112 53"
          fill="none"
          stroke="#0f172a"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Cheek Blushes */}
        <ellipse cx="77" cy="119" rx="8" ry="4.5" fill="#fb7185" opacity="0.35" />
        <ellipse cx="143" cy="119" rx="8" ry="4.5" fill="#fb7185" opacity="0.35" />

        {/* Facial Expressions by Mood */}
        {(mood === 'wave' || mood === 'celebrate') && (
          <g>
            {/* Happy curved eyes */}
            <path d="M 80 107 Q 88 97 96 107" fill="none" stroke="#0f172a" strokeWidth="3.8" strokeLinecap="round" />
            <path d="M 124 107 Q 132 97 140 107" fill="none" stroke="#0f172a" strokeWidth="3.8" strokeLinecap="round" />
            {/* Cheerful open smile */}
            <path d="M 99 125 Q 110 137 121 125 Z" fill="#f43f5e" stroke="#0f172a" strokeWidth="2.2" strokeLinejoin="round" />
          </g>
        )}

        {(mood === 'explain' || mood === 'format' || mood === 'polish') && (
          <g>
            {/* Friendly bright eyes */}
            <circle cx="88" cy="105" r="5.5" fill="#0f172a" />
            <circle cx="90" cy="103" r="1.8" fill="#ffffff" />
            <circle cx="132" cy="105" r="5.5" fill="#0f172a" />
            <circle cx="134" cy="103" r="1.8" fill="#ffffff" />
            {/* Eyebrows */}
            <path d="M 81 94 Q 88 91 95 94" fill="none" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M 125 94 Q 132 91 139 94" fill="none" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
            {/* Warm smile */}
            <path d="M 101 126 Q 110 134 119 126" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {(mood === 'focus' || mood === 'quiz') && (
          <g>
            {/* Concentrated eyes + cute glasses */}
            <circle cx="88" cy="106" r="5" fill="#0f172a" />
            <circle cx="90" cy="104" r="1.6" fill="#ffffff" />
            <circle cx="132" cy="106" r="5" fill="#0f172a" />
            <circle cx="134" cy="104" r="1.6" fill="#ffffff" />
            {/* Glasses */}
            <rect x="74" y="96" width="28" height="20" rx="6" fill="rgba(255,255,255,0.22)" stroke="#334155" strokeWidth="2.5" />
            <rect x="118" y="96" width="28" height="20" rx="6" fill="rgba(255,255,255,0.22)" stroke="#334155" strokeWidth="2.5" />
            <line x1="102" y1="105" x2="118" y2="105" stroke="#334155" strokeWidth="2.5" />
            {/* Determined mouth */}
            <path d="M 103 128 Q 110 125 117 128" fill="none" stroke="#0f172a" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        )}

        {mood === 'shield' && (
          <g>
            {/* Alert attentive eyes */}
            <circle cx="88" cy="105" r="5.5" fill="#0f172a" />
            <circle cx="90" cy="103" r="1.8" fill="#ffffff" />
            <circle cx="132" cy="105" r="5.5" fill="#0f172a" />
            <circle cx="134" cy="103" r="1.8" fill="#ffffff" />
            <line x1="81" y1="93" x2="95" y2="95" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="125" y1="95" x2="139" y2="93" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="110" cy="128" r="3.5" fill="#0f172a" />
            {/* Mini Shield Prop */}
            <path
              d="M 164 150 L 184 156 L 184 174 C 184 186, 164 196, 164 196 C 164 196, 144 186, 144 174 L 144 156 Z"
              fill="#1d4ed8"
              stroke="#ffffff"
              strokeWidth="2.5"
            />
            <path
              d="M 157 172 L 162 177 L 172 166"
              fill="none"
              stroke="#ffffff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {mood === 'heart' && (
          <g>
            {/* Warm empathetic eyes */}
            <path d="M 80 106 Q 88 99 96 106" fill="none" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 124 106 Q 132 99 140 106" fill="none" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 101 126 Q 110 134 119 126" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
            {/* Floating Small Heart */}
            <motion.path
              d="M 172 86 C 169 80, 161 81, 161 87 C 161 93, 172 99, 172 99 C 172 99, 183 93, 183 87 C 183 81, 175 80, 172 86 Z"
              fill="#e11d48"
              animate={{ y: [0, -5, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              style={{ originX: '172px', originY: '90px' }}
            />
          </g>
        )}

        {mood === 'search' && (
          <g>
            {/* Inspecting eyes */}
            <circle cx="88" cy="105" r="6" fill="#0f172a" />
            <circle cx="90" cy="103" r="2" fill="#ffffff" />
            <circle cx="132" cy="105" r="5" fill="#0f172a" />
            <circle cx="134" cy="103" r="1.6" fill="#ffffff" />
            <path d="M 102 127 Q 110 124 118 127" fill="none" stroke="#0f172a" strokeWidth="2.8" strokeLinecap="round" />
            {/* Magnifying glass */}
            <circle cx="164" cy="138" r="15" fill="rgba(219, 234, 254, 0.55)" stroke="#1d4ed8" strokeWidth="3.5" />
            <line x1="175" y1="149" x2="188" y2="164" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
          </g>
        )}

        {/* Waving Hand on Wave / Celebrate */}
        {(mood === 'wave' || mood === 'celebrate') && (
          <motion.g
            animate={{ rotate: [-12, 16, -12] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '44px', originY: '185px' }}
          >
            <circle cx="34" cy="158" r="13" fill="#fed7aa" stroke="#fdba74" strokeWidth="1.5" />
            <rect x="29" y="168" width="12" height="22" rx="5" fill="#1e3a8a" />
          </motion.g>
        )}

        {/* Explaining / Pointing Hand on other moods */}
        {mood !== 'wave' && mood !== 'celebrate' && (
          <motion.g
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="42" cy="182" r="11" fill="#fed7aa" stroke="#fdba74" strokeWidth="1.5" />
          </motion.g>
        )}
      </motion.svg>
    </div>
  );
};
