import React from 'react';
import { CategoryVisualId } from '../data/bundleContent';

interface WorksheetSvgProps {
  id: CategoryVisualId;
  className?: string;
}

export const WorksheetIllustration: React.FC<WorksheetSvgProps> = ({ id, className = 'w-full h-full' }) => {
  switch (id) {
    case 'numbers':
      return (
        <svg viewBox="0 0 220 150" className={className} aria-hidden="true">
          <rect x="8" y="8" width="204" height="134" rx="10" fill="#FFFFFF" stroke="#C8E2F4" strokeWidth="2" />
          <text x="24" y="32" fontSize="12" fontWeight="700" fill="#132238" fontFamily="Outfit, sans-serif">
            COUNT AND MATCH
          </text>
          <circle cx="34" cy="56" r="8" fill="#1F7A5A" />
          <circle cx="56" cy="56" r="8" fill="#1F7A5A" />
          <circle cx="78" cy="56" r="8" fill="#1F7A5A" />
          <circle cx="100" cy="56" r="8" fill="#1F7A5A" />
          <line x1="120" y1="56" x2="164" y2="56" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="176" y="61" fontSize="16" fontWeight="800" fill="#132238">4</text>
          <circle cx="34" cy="86" r="8" fill="#D94B38" />
          <circle cx="56" cy="86" r="8" fill="#D94B38" />
          <circle cx="78" cy="86" r="8" fill="#D94B38" />
          <line x1="120" y1="86" x2="164" y2="86" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="176" y="91" fontSize="16" fontWeight="800" fill="#132238">3</text>
          <circle cx="34" cy="116" r="8" fill="#F6C445" />
          <circle cx="56" cy="116" r="8" fill="#F6C445" />
          <line x1="120" y1="116" x2="164" y2="116" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="176" y="121" fontSize="16" fontWeight="800" fill="#132238">2</text>
        </svg>
      );
    case 'tracing':
      return (
        <svg viewBox="0 0 220 150" className={className} aria-hidden="true">
          <rect x="8" y="8" width="204" height="134" rx="10" fill="#FFFFFF" stroke="#BEE2CF" strokeWidth="2" />
          <text x="24" y="32" fontSize="12" fontWeight="700" fill="#132238" fontFamily="Outfit, sans-serif">
            TRACING NUMBERS 1–10
          </text>
          <text x="28" y="74" fontSize="28" fontWeight="700" fill="none" stroke="#132238" strokeWidth="1.4" strokeDasharray="2 3" fontFamily="Outfit, sans-serif">
            1  2  3  4  5
          </text>
          <line x1="24" y1="82" x2="196" y2="82" stroke="#CBD5E1" strokeWidth="1.2" />
          <text x="26" y="118" fontSize="26" fontWeight="700" fill="none" stroke="#2B7CB3" strokeWidth="1.4" strokeDasharray="2 3" fontFamily="Outfit, sans-serif">
            6  7  8  9  10
          </text>
          <line x1="24" y1="126" x2="196" y2="126" stroke="#CBD5E1" strokeWidth="1.2" />
        </svg>
      );
    case 'alphabet':
      return (
        <svg viewBox="0 0 220 150" className={className} aria-hidden="true">
          <rect x="8" y="8" width="204" height="134" rx="10" fill="#FFFFFF" stroke="#F0DC9B" strokeWidth="2" />
          <text x="24" y="32" fontSize="12" fontWeight="700" fill="#132238" fontFamily="Outfit, sans-serif">
            A IS FOR APPLE
          </text>
          <text x="28" y="80" fontSize="42" fontWeight="800" fill="none" stroke="#132238" strokeWidth="2" fontFamily="Outfit, sans-serif">
            A a
          </text>
          <circle cx="164" cy="62" r="20" fill="#FDF0ED" stroke="#D94B38" strokeWidth="1.5" />
          <path d="M164 47 C158 47 154 54 154 62 C154 71 160 76 164 76 C168 76 174 71 174 62 C174 54 170 47 164 47 Z" fill="#D94B38" />
          <path d="M164 47 Q169 39 175 43" stroke="#1F7A5A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <text x="28" y="116" fontSize="24" fontWeight="700" fill="none" stroke="#8C5B00" strokeWidth="1.3" strokeDasharray="2 3" fontFamily="Outfit, sans-serif">
            A  A  A  a  a
          </text>
          <line x1="24" y1="124" x2="196" y2="124" stroke="#E2E8F0" strokeWidth="1.2" />
        </svg>
      );
    case 'fruitFlashcards':
      return (
        <svg viewBox="0 0 220 150" className={className} aria-hidden="true">
          <rect x="8" y="8" width="204" height="134" rx="10" fill="#FFFFFF" stroke="#F4C7C0" strokeWidth="2" />
          <text x="24" y="28" fontSize="11" fontWeight="700" fill="#132238" fontFamily="Outfit, sans-serif">
            FRUIT FLASHCARDS
          </text>
          <rect x="22" y="38" width="52" height="90" rx="6" fill="#FDF0ED" stroke="#F4C7C0" />
          <circle cx="48" cy="74" r="14" fill="#D94B38" />
          <text x="33" y="114" fontSize="9" fontWeight="700" fill="#132238">APPLE</text>
          <rect x="84" y="38" width="52" height="90" rx="6" fill="#FEF6DF" stroke="#F0DC9B" />
          <path d="M98 84 Q112 90 122 62" stroke="#F6C445" strokeWidth="7" fill="none" strokeLinecap="round" />
          <text x="91" y="114" fontSize="9" fontWeight="700" fill="#132238">BANANA</text>
          <rect x="146" y="38" width="52" height="90" rx="6" fill="#EAF4FB" stroke="#C8E2F4" />
          <circle cx="172" cy="74" r="14" fill="#F97316" />
          <text x="153" y="114" fontSize="9" fontWeight="700" fill="#132238">ORANGE</text>
        </svg>
      );
    case 'weather':
      return (
        <svg viewBox="0 0 220 150" className={className} aria-hidden="true">
          <rect x="8" y="8" width="204" height="134" rx="10" fill="#FFFFFF" stroke="#C8E2F4" strokeWidth="2" />
          <text x="24" y="30" fontSize="11" fontWeight="700" fill="#132238" fontFamily="Outfit, sans-serif">
            WEATHER & SEASONS · MATCH PAIRS
          </text>
          <circle cx="48" cy="64" r="14" fill="#F6C445" />
          <line x1="76" y1="64" x2="144" y2="64" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 3" />
          <rect x="154" y="50" width="38" height="28" rx="6" fill="#FEF6DF" />
          <text x="163" y="68" fontSize="9" fontWeight="700" fill="#8C5B00">SUN</text>
          <path d="M36 108 Q44 94 56 100 Q66 96 68 108 Z" fill="#2B7CB3" />
          <line x1="76" y1="104" x2="144" y2="104" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 3" />
          <rect x="154" y="90" width="38" height="28" rx="6" fill="#EAF4FB" />
          <text x="160" y="108" fontSize="9" fontWeight="700" fill="#1E5B88">RAIN</text>
        </svg>
      );
    case 'wordSearch':
    case 'spelling':
      return (
        <svg viewBox="0 0 220 150" className={className} aria-hidden="true">
          <rect x="8" y="8" width="204" height="134" rx="10" fill="#FFFFFF" stroke="#BEE2CF" strokeWidth="2" />
          <text x="24" y="30" fontSize="11" fontWeight="700" fill="#132238" fontFamily="Outfit, sans-serif">
            WORD SEARCH & SPELLING
          </text>
          <rect x="24" y="42" width="112" height="84" rx="6" fill="#FAF8F3" stroke="#CBD5E1" />
          <rect x="32" y="50" width="76" height="18" rx="9" fill="#E7F5EE" stroke="#1F7A5A" />
          <text x="38" y="63" fontSize="11" fontWeight="700" fill="#132238" letterSpacing="4">C A T R B</text>
          <text x="38" y="86" fontSize="11" fontWeight="700" fill="#3A4B63" letterSpacing="4">S U N O P</text>
          <text x="38" y="109" fontSize="11" fontWeight="700" fill="#3A4B63" letterSpacing="4">D O G M L</text>
          <text x="150" y="62" fontSize="10" fontWeight="700" fill="#1F7A5A">• CAT</text>
          <text x="150" y="84" fontSize="10" fontWeight="700" fill="#1E5B88">• SUN</text>
          <text x="150" y="106" fontSize="10" fontWeight="700" fill="#B23929">• DOG</text>
        </svg>
      );
    case 'farmAnimals':
      return (
        <svg viewBox="0 0 220 150" className={className} aria-hidden="true">
          <rect x="8" y="8" width="204" height="134" rx="10" fill="#FFFFFF" stroke="#F0DC9B" strokeWidth="2" />
          <text x="24" y="30" fontSize="11" fontWeight="700" fill="#132238" fontFamily="Outfit, sans-serif">
            FARM ANIMALS · COLOR & LEARN
          </text>
          <rect x="24" y="44" width="52" height="76" rx="8" fill="#FAF8F3" stroke="#132238" strokeWidth="1.2" />
          <circle cx="50" cy="72" r="14" fill="#FFFFFF" stroke="#132238" strokeWidth="1.5" />
          <circle cx="45" cy="69" r="2" fill="#132238" />
          <circle cx="55" cy="69" r="2" fill="#132238" />
          <text x="37" y="108" fontSize="9" fontWeight="700" fill="#132238">COW</text>
          <rect x="84" y="44" width="52" height="76" rx="8" fill="#FAF8F3" stroke="#132238" strokeWidth="1.2" />
          <circle cx="110" cy="72" r="14" fill="#FDF0ED" stroke="#132238" strokeWidth="1.5" />
          <text x="101" y="108" fontSize="9" fontWeight="700" fill="#132238">PIG</text>
          <rect x="144" y="44" width="52" height="76" rx="8" fill="#FAF8F3" stroke="#132238" strokeWidth="1.2" />
          <circle cx="170" cy="72" r="14" fill="#FEF6DF" stroke="#132238" strokeWidth="1.5" />
          <text x="156" y="108" fontSize="9" fontWeight="700" fill="#132238">DUCK</text>
        </svg>
      );
    case 'firefighter':
      return (
        <svg viewBox="0 0 220 150" className={className} aria-hidden="true">
          <rect x="8" y="8" width="204" height="134" rx="10" fill="#FFFFFF" stroke="#F4C7C0" strokeWidth="2" />
          <text x="24" y="30" fontSize="11" fontWeight="700" fill="#132238" fontFamily="Outfit, sans-serif">
            FIREFIGHTER RESCUE MAZE
          </text>
          <circle cx="42" cy="78" r="14" fill="#D94B38" />
          <rect x="33" y="64" width="18" height="7" rx="3" fill="#F6C445" />
          <rect x="68" y="44" width="94" height="82" rx="6" fill="#FAF8F3" stroke="#132238" strokeWidth="1.8" />
          <path d="M68 68 H134 M100 44 V102 M134 68 V112 H88" stroke="#132238" strokeWidth="1.8" fill="none" />
          <path d="M180 96 C174 84 182 70 186 64 C192 74 198 84 190 96 Z" fill="#F97316" />
          <path d="M182 96 C179 89 184 82 186 78 C189 83 192 89 188 96 Z" fill="#F6C445" />
        </svg>
      );
    case 'bodyParts':
      return (
        <svg viewBox="0 0 220 150" className={className} aria-hidden="true">
          <rect x="8" y="8" width="204" height="134" rx="10" fill="#FFFFFF" stroke="#C8E2F4" strokeWidth="2" />
          <text x="24" y="30" fontSize="11" fontWeight="700" fill="#132238" fontFamily="Outfit, sans-serif">
            LABEL THE BODY PARTS
          </text>
          <circle cx="110" cy="56" r="14" fill="#FDE68A" stroke="#132238" strokeWidth="1.5" />
          <rect x="98" y="72" width="24" height="34" rx="6" fill="#2B7CB3" />
          <rect x="99" y="106" width="9" height="22" rx="4" fill="#FDE68A" stroke="#132238" strokeWidth="1.2" />
          <rect x="112" y="106" width="9" height="22" rx="4" fill="#FDE68A" stroke="#132238" strokeWidth="1.2" />
          <rect x="24" y="46" width="48" height="18" rx="4" fill="#EAF4FB" stroke="#C8E2F4" />
          <text x="34" y="59" fontSize="9" fontWeight="700" fill="#132238">HEAD</text>
          <line x1="72" y1="55" x2="94" y2="55" stroke="#132238" strokeWidth="1.2" />
          <rect x="148" y="78" width="48" height="18" rx="4" fill="#EAF4FB" stroke="#C8E2F4" />
          <text x="158" y="91" fontSize="9" fontWeight="700" fill="#132238">ARM</text>
          <line x1="124" y1="87" x2="148" y2="87" stroke="#132238" strokeWidth="1.2" />
        </svg>
      );
    case 'dotToDot':
      return (
        <svg viewBox="0 0 220 150" className={className} aria-hidden="true">
          <rect x="8" y="8" width="204" height="134" rx="10" fill="#FFFFFF" stroke="#F4C7C0" strokeWidth="2" />
          <text x="24" y="30" fontSize="11" fontWeight="700" fill="#132238" fontFamily="Outfit, sans-serif">
            PUZZLE – CUT & SOLVE FRUIT
          </text>
          <rect x="46" y="42" width="128" height="84" rx="8" fill="#FEF6DF" stroke="#132238" strokeWidth="1.5" />
          <line x1="110" y1="42" x2="110" y2="126" stroke="#132238" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="46" y1="84" x2="174" y2="84" stroke="#132238" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="96" cy="78" r="18" fill="#D94B38" />
          <circle cx="128" cy="78" r="16" fill="#F6C445" />
          <path d="M74 96 H146 L136 120 H84 Z" fill="#B37A00" />
        </svg>
      );
    case 'time':
      return (
        <svg viewBox="0 0 220 150" className={className} aria-hidden="true">
          <rect x="8" y="8" width="204" height="134" rx="10" fill="#FFFFFF" stroke="#F4C7C0" strokeWidth="2" />
          <text x="24" y="32" fontSize="12" fontWeight="700" fill="#132238" fontFamily="Outfit, sans-serif">
            CALENDAR & TIME · 3:00
          </text>
          <circle cx="72" cy="84" r="36" fill="#FAF8F3" stroke="#132238" strokeWidth="2.5" />
          <circle cx="72" cy="84" r="3" fill="#D94B38" />
          <line x1="72" y1="84" x2="72" y2="58" stroke="#132238" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="72" y1="84" x2="94" y2="84" stroke="#D94B38" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="124" y="54" width="72" height="24" rx="6" fill="#FDF0ED" stroke="#F4C7C0" />
          <text x="135" y="70" fontSize="11" fontWeight="700" fill="#B23929">MON · TUE</text>
          <rect x="124" y="86" width="72" height="24" rx="6" fill="#EAF4FB" stroke="#C8E2F4" />
          <text x="142" y="102" fontSize="12" fontWeight="700" fill="#1E5B88">03 : 00</text>
        </svg>
      );
    case 'matching':
    case 'patterns':
    case 'shapes':
      return (
        <svg viewBox="0 0 220 150" className={className} aria-hidden="true">
          <rect x="8" y="8" width="204" height="134" rx="10" fill="#FFFFFF" stroke="#C8E2F4" strokeWidth="2" />
          <text x="24" y="32" fontSize="12" fontWeight="700" fill="#132238" fontFamily="Outfit, sans-serif">
            SHAPES, PATTERNS & MATCHING
          </text>
          <circle cx="40" cy="72" r="14" fill="#D94B38" />
          <rect x="66" y="58" width="28" height="28" rx="4" fill="#F6C445" />
          <circle cx="118" cy="72" r="14" fill="#D94B38" />
          <rect x="144" y="58" width="28" height="28" rx="4" fill="#F6C445" />
          <circle cx="192" cy="72" r="14" fill="none" stroke="#132238" strokeWidth="2" strokeDasharray="3 3" />
          <text x="188" y="76" fontSize="14" fontWeight="700" fill="#132238">?</text>
          <rect x="24" y="106" width="172" height="18" rx="4" fill="#EAF4FB" />
          <text x="36" y="118" fontSize="10" fontWeight="600" fill="#1E5B88">Complete the shape & color pattern</text>
        </svg>
      );
    case 'mazes':
      return (
        <svg viewBox="0 0 220 150" className={className} aria-hidden="true">
          <rect x="8" y="8" width="204" height="134" rx="10" fill="#FFFFFF" stroke="#F0DC9B" strokeWidth="2" />
          <text x="24" y="30" fontSize="12" fontWeight="700" fill="#132238" fontFamily="Outfit, sans-serif">
            HELP THE FARMER MAZE
          </text>
          <rect x="34" y="42" width="152" height="86" rx="6" fill="#FAF8F3" stroke="#132238" strokeWidth="2" />
          <path d="M34 64 H136 M84 42 V92 M136 64 V108 H64 M110 86 H186" stroke="#132238" strokeWidth="2" fill="none" />
          <circle cx="48" cy="53" r="6" fill="#1F7A5A" />
          <rect x="164" y="108" width="16" height="14" rx="2" fill="#D94B38" />
          <path d="M56 53 H74 V116 H158" stroke="#F6C445" strokeWidth="2.5" strokeDasharray="4 4" fill="none" />
        </svg>
      );
    case 'coloring':
      return (
        <svg viewBox="0 0 220 150" className={className} aria-hidden="true">
          <rect x="8" y="8" width="204" height="134" rx="10" fill="#FFFFFF" stroke="#BEE2CF" strokeWidth="2" />
          <text x="24" y="32" fontSize="12" fontWeight="700" fill="#132238" fontFamily="Outfit, sans-serif">
            CUTE ANIMALS · COLORING
          </text>
          <ellipse cx="96" cy="54" rx="7" ry="18" fill="#FFFFFF" stroke="#132238" strokeWidth="2" />
          <ellipse cx="124" cy="54" rx="7" ry="18" fill="#FFFFFF" stroke="#132238" strokeWidth="2" />
          <circle cx="110" cy="88" r="26" fill="#FFFFFF" stroke="#132238" strokeWidth="2" />
          <circle cx="101" cy="84" r="2.5" fill="#132238" />
          <circle cx="119" cy="84" r="2.5" fill="#132238" />
          <circle cx="110" cy="92" r="3" fill="#D94B38" />
          <path d="M104 98 Q110 103 116 98" stroke="#132238" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'sel':
      return (
        <svg viewBox="0 0 220 150" className={className} aria-hidden="true">
          <rect x="8" y="8" width="204" height="134" rx="10" fill="#FFFFFF" stroke="#F4C7C0" strokeWidth="2" />
          <text x="24" y="32" fontSize="12" fontWeight="700" fill="#132238" fontFamily="Outfit, sans-serif">
            EMOTIONS · MATCH THE FACE
          </text>
          <circle cx="56" cy="76" r="18" fill="#FEF6DF" stroke="#B37A00" strokeWidth="2" />
          <circle cx="50" cy="72" r="2" fill="#132238" />
          <circle cx="62" cy="72" r="2" fill="#132238" />
          <path d="M49 81 Q56 88 63 81" stroke="#132238" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="110" cy="76" r="18" fill="#EAF4FB" stroke="#2B7CB3" strokeWidth="2" />
          <circle cx="104" cy="72" r="2" fill="#132238" />
          <circle cx="116" cy="72" r="2" fill="#132238" />
          <path d="M103 84 Q110 78 117 84" stroke="#132238" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="164" cy="76" r="18" fill="#FDF0ED" stroke="#D94B38" strokeWidth="2" />
          <circle cx="158" cy="72" r="2" fill="#132238" />
          <circle cx="170" cy="72" r="2" fill="#132238" />
          <circle cx="164" cy="83" r="3.5" fill="none" stroke="#132238" strokeWidth="2" />
          <text x="34" y="118" fontSize="10" fontWeight="700" fill="#3A4B63">Happy · Sad · Surprised</text>
        </svg>
      );
    case 'cutting':
      return (
        <svg viewBox="0 0 220 150" className={className} aria-hidden="true">
          <rect x="8" y="8" width="204" height="134" rx="10" fill="#FFFFFF" stroke="#F0DC9B" strokeWidth="2" />
          <text x="24" y="32" fontSize="12" fontWeight="700" fill="#132238" fontFamily="Outfit, sans-serif">
            SCISSOR SKILLS STRIPS
          </text>
          <path d="M30 62 L70 50 L110 72 L150 50 L190 64" fill="none" stroke="#132238" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M30 100 Q70 80 110 100 T190 100" fill="none" stroke="#D94B38" strokeWidth="2" strokeDasharray="5 4" />
          <circle cx="30" cy="62" r="5" fill="#F6C445" />
          <circle cx="30" cy="100" r="5" fill="#D94B38" />
          <text x="24" y="128" fontSize="10" fontWeight="600" fill="#3A4B63">Follow the dashed cutting lines</text>
        </svg>
      );
    case 'space':
      return (
        <svg viewBox="0 0 220 150" className={className} aria-hidden="true">
          <rect x="8" y="8" width="204" height="134" rx="10" fill="#132238" />
          <circle cx="48" cy="40" r="2" fill="#F6C445" />
          <circle cx="176" cy="36" r="2.5" fill="#FFFFFF" />
          <circle cx="186" cy="112" r="2" fill="#F6C445" />
          <circle cx="110" cy="78" r="24" fill="#2B7CB3" />
          <ellipse cx="110" cy="78" rx="44" ry="11" fill="none" stroke="#F6C445" strokeWidth="3" transform="rotate(-14 110 78)" />
          <circle cx="52" cy="100" r="11" fill="#D94B38" />
          <text x="24" y="128" fontSize="11" fontWeight="700" fill="#FFFFFF" fontFamily="Outfit, sans-serif">
            SPACE ACTIVITIES
          </text>
        </svg>
      );
    case 'science':
      return (
        <svg viewBox="0 0 220 150" className={className} aria-hidden="true">
          <rect x="8" y="8" width="204" height="134" rx="10" fill="#FFFFFF" stroke="#F4C7C0" strokeWidth="2" />
          <text x="24" y="32" fontSize="12" fontWeight="700" fill="#132238" fontFamily="Outfit, sans-serif">
            SCIENCE & DISCOVERY
          </text>
          <circle cx="52" cy="84" r="14" fill="#FEF6DF" stroke="#B37A00" strokeWidth="1.8" />
          <circle cx="52" cy="84" r="4" fill="#8C5B00" />
          <path d="M74 84 H92" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="114" cy="84" r="14" fill="#E7F5EE" stroke="#1F7A5A" strokeWidth="1.8" />
          <path d="M114 92 V78 Q122 72 122 80" stroke="#1F7A5A" strokeWidth="2.5" fill="none" />
          <path d="M136 84 H154" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="174" cy="84" r="14" fill="#EAF4FB" stroke="#2B7CB3" strokeWidth="1.8" />
          <circle cx="174" cy="78" r="6" fill="#F6C445" />
          <text x="36" y="122" fontSize="10" fontWeight="600" fill="#3A4B63">Seed → Sprout → Bloom</text>
        </svg>
      );
    case 'busybooks':
      return (
        <svg viewBox="0 0 220 150" className={className} aria-hidden="true">
          <rect x="8" y="8" width="204" height="134" rx="10" fill="#FFFFFF" stroke="#C8E2F4" strokeWidth="2" />
          <text x="24" y="32" fontSize="12" fontWeight="700" fill="#132238" fontFamily="Outfit, sans-serif">
            BOOK PRETEND PLAY & BUSY BOOK
          </text>
          <rect x="24" y="46" width="172" height="22" rx="5" fill="#E7F5EE" />
          <rect x="32" y="52" width="10" height="10" rx="2" fill="#1F7A5A" />
          <text x="50" y="61" fontSize="10" fontWeight="700" fill="#132238">Match shapes & pieces</text>
          <rect x="24" y="76" width="172" height="22" rx="5" fill="#FEF6DF" />
          <rect x="32" y="82" width="10" height="10" rx="2" fill="#B37A00" />
          <text x="50" y="91" fontSize="10" fontWeight="700" fill="#132238">Pretend play role cards</text>
          <rect x="24" y="106" width="172" height="22" rx="5" fill="#EAF4FB" />
          <rect x="32" y="112" width="10" height="10" rx="2" fill="#2B7CB3" />
          <text x="50" y="121" fontSize="10" fontWeight="700" fill="#132238">Daily routine tracker</text>
        </svg>
      );
  }
};
