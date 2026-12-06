import React from 'react';
import {
  BookOpen,
  Hash,
  Search,
  Shapes,
  Puzzle,
  Palette,
  Apple,
  Scissors,
  FlaskConical,
  ClipboardList,
  Smile,
  CalendarDays,
  Rocket,
  Check,
  PenLine,
  CloudSun,
  PawPrint,
  Flame,
  User,
  SpellCheck,
  Sparkles,
  CircleDot,
} from 'lucide-react';
import { BUNDLE_CATEGORIES, CategoryVisualId } from '../data/bundleContent';
import { GENERATED_IMAGES, PRODUCT_CONFIG } from '../config/productConfig';
import { ResilientImage } from './ResilientImage';

const CATEGORY_ICONS: Record<CategoryVisualId, React.ComponentType<{ className?: string }>> = {
  alphabet: BookOpen,
  cutting: Scissors,
  numbers: Hash,
  patterns: Sparkles,
  tracing: PenLine,
  fruitFlashcards: Apple,
  weather: CloudSun,
  wordSearch: Search,
  farmAnimals: PawPrint,
  firefighter: Flame,
  shapes: Shapes,
  busybooks: ClipboardList,
  bodyParts: User,
  time: CalendarDays,
  space: Rocket,
  spelling: SpellCheck,
  matching: Puzzle,
  mazes: Puzzle,
  dotToDot: CircleDot,
  sel: Smile,
  coloring: Palette,
  science: FlaskConical,
};

const PARENT_CHALLENGES = [
  'Children get bored with repetitive activities.',
  'Parents struggle to find fresh worksheets every day.',
  'Parents want alternatives to screen-based entertainment.',
  'Finding age-appropriate learning materials takes time.',
];

export const ProblemsAndCategoriesSections: React.FC = () => {
  return (
    <>
      {/* SECTION 3: PARENTS' PROBLEMS AND SOLUTION (Short & Empathetic) */}
      <section className="bg-white pt-[12px] pb-[15px] sm:py-16 border-b border-[#132238]/8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#132238]/10 bg-[#FAF8F3]">
                <ResilientImage
                  src={GENERATED_IMAGES.parentChild}
                  alt="Mother and child sitting together at a sunlit table working on colorful printed alphabet and counting sheets"
                  className="w-full h-full object-cover"
                  fallbackTitle="Hands-On Learning Together"
                  fallbackSubtitle="Simple screen-free activities at home"
                />
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <h2 className="font-display font-bold text-center lg:text-left text-[#132238] text-[1.25rem] sm:text-3xl leading-[1.22] max-w-md mx-auto lg:max-w-none lg:mx-0">
                Need Fun, Screen-Free Activities for Your Child?
              </h2>

              <ul className="mt-4 space-y-2 max-w-md mx-auto lg:mx-0">
                {PARENT_CHALLENGES.map((challenge) => (
                  <li key={challenge} className="flex items-start gap-2.5 text-sm text-[#3A4B63] leading-snug">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#D94B38] shrink-0" aria-hidden="true" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 p-3.5 sm:p-4 rounded-xl bg-[#EAF4FB] border border-[#C8E2F4] text-center lg:text-left max-w-lg mx-auto lg:max-w-none lg:mx-0">
                <p className="text-xs sm:text-sm text-[#132238] leading-relaxed">
                  <strong className="font-bold">The easy solution:</strong> Get 15,000+ ready-to-print
                  worksheets, coloring pages, tracing sheets, flashcards, and games in one organized bundle.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OPTIONAL VIDEO SECTION — Hidden automatically unless a real videoEmbedUrl is configured */}
      {PRODUCT_CONFIG.videoEmbedUrl.trim().length > 0 && (
        <section className="bg-[#FAF8F3] py-12 sm:py-16 border-b border-[#132238]/8">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="font-display font-bold text-center text-[#132238] text-[1.5rem] sm:text-3xl leading-[1.2] mb-6">
              Take a Quick Look Inside the Bundle
            </h2>
            <div className="aspect-video w-full rounded-2xl overflow-hidden border border-[#132238]/12 bg-[#132238] shadow-sm">
              <iframe
                src={PRODUCT_CONFIG.videoEmbedUrl}
                title="Kids Learning Activities Super Bundle Walkthrough"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      )}

      {/* SECTION 4: WHAT'S INSIDE THE BUNDLE (Compact Grid with All Categories) */}
      <section id="whats-inside" className="bg-[#FAF8F3] pt-[15px] pb-[25px] sm:py-16 border-b border-[#132238]/8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display font-bold text-[#132238] text-[1.5rem] sm:text-3xl leading-[1.2]">
              Explore 15,000+ Printable Learning Activities!
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#3A4B63] leading-relaxed">
              Every topic from alphabet tracing and fruit flashcards to mazes, emotions, and pretend play—organized
              for fast browsing and printing.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-3.5">
            {BUNDLE_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.id];
              return (
                <div
                  key={category.id}
                  className="bg-white rounded-xl border border-[#132238]/10 px-3.5 py-3 flex items-center gap-3 shadow-2xs"
                >
                  <div
                    className={`w-9 h-9 rounded-lg ${category.accentBg} ${category.iconColor} flex items-center justify-center shrink-0`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-semibold text-sm text-[#132238] leading-snug">
                    {category.title}
                  </h3>
                </div>
              );
            })}

            <div className="bg-[#132238] text-white rounded-xl px-4 py-3.5 flex items-center gap-3 sm:col-span-2">
              <div className="w-9 h-9 rounded-lg bg-white/15 text-[#F6C445] flex items-center justify-center shrink-0">
                <Check className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display font-bold text-sm leading-snug">
                  And Much More Across 15,000+ Printable Pages
                </p>
                <p className="mt-0.5 text-xs sm:text-sm text-white/80 leading-snug">
                  Organized in ready-to-download folders for parents, teachers, and homeschoolers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
