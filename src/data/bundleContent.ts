export type CategoryVisualId =
  | 'alphabet'
  | 'cutting'
  | 'numbers'
  | 'patterns'
  | 'tracing'
  | 'fruitFlashcards'
  | 'weather'
  | 'wordSearch'
  | 'farmAnimals'
  | 'firefighter'
  | 'shapes'
  | 'busybooks'
  | 'bodyParts'
  | 'time'
  | 'space'
  | 'spelling'
  | 'matching'
  | 'mazes'
  | 'dotToDot'
  | 'sel'
  | 'coloring'
  | 'science';

export interface CompactCategory {
  id: CategoryVisualId;
  title: string;
  accentBg: string;
  iconColor: string;
}

export const BUNDLE_CATEGORIES: CompactCategory[] = [
  { id: 'alphabet', title: 'Alphabet & Phonics', accentBg: 'bg-[#FEF6DF]', iconColor: 'text-[#8C5B00]' },
  { id: 'cutting', title: 'Scissor Skills & Fine Motor', accentBg: 'bg-[#FEF6DF]', iconColor: 'text-[#8C5B00]' },
  { id: 'numbers', title: 'Numbers & Counting', accentBg: 'bg-[#EAF4FB]', iconColor: 'text-[#1E5B88]' },
  { id: 'patterns', title: 'Patterns', accentBg: 'bg-[#EAF4FB]', iconColor: 'text-[#1E5B88]' },
  { id: 'tracing', title: 'Tracing Activities', accentBg: 'bg-[#E7F5EE]', iconColor: 'text-[#1F7A5A]' },
  { id: 'fruitFlashcards', title: 'Fruit Flashcards', accentBg: 'bg-[#FDF0ED]', iconColor: 'text-[#B23929]' },
  { id: 'weather', title: 'Weather & Seasons', accentBg: 'bg-[#EAF4FB]', iconColor: 'text-[#1E5B88]' },
  { id: 'wordSearch', title: 'Word Search & Vocabulary', accentBg: 'bg-[#E7F5EE]', iconColor: 'text-[#1F7A5A]' },
  { id: 'farmAnimals', title: 'Farm Animals & Cute Animals', accentBg: 'bg-[#FEF6DF]', iconColor: 'text-[#8C5B00]' },
  { id: 'firefighter', title: 'Firefighter Games', accentBg: 'bg-[#FDF0ED]', iconColor: 'text-[#B23929]' },
  { id: 'shapes', title: 'Shapes', accentBg: 'bg-[#EAF4FB]', iconColor: 'text-[#1E5B88]' },
  { id: 'busybooks', title: 'Book Pretend Play & Busy Books', accentBg: 'bg-[#FEF6DF]', iconColor: 'text-[#8C5B00]' },
  { id: 'bodyParts', title: 'Body Parts', accentBg: 'bg-[#FDF0ED]', iconColor: 'text-[#B23929]' },
  { id: 'time', title: 'Calendar & Time Activities', accentBg: 'bg-[#EAF4FB]', iconColor: 'text-[#1E5B88]' },
  { id: 'space', title: 'Space Activities', accentBg: 'bg-[#E7F5EE]', iconColor: 'text-[#1F7A5A]' },
  { id: 'spelling', title: 'Spelling & Sight Words', accentBg: 'bg-[#FEF6DF]', iconColor: 'text-[#8C5B00]' },
  { id: 'matching', title: 'Matching & Sorting Games', accentBg: 'bg-[#EAF4FB]', iconColor: 'text-[#1E5B88]' },
  { id: 'mazes', title: 'Mazes & Puzzles', accentBg: 'bg-[#E7F5EE]', iconColor: 'text-[#1F7A5A]' },
  { id: 'dotToDot', title: 'Dot-to-Dot & Cut Puzzles', accentBg: 'bg-[#FDF0ED]', iconColor: 'text-[#B23929]' },
  { id: 'sel', title: 'Emotions & Social-Emotional', accentBg: 'bg-[#FEF6DF]', iconColor: 'text-[#8C5B00]' },
  { id: 'coloring', title: 'Coloring & Drawing', accentBg: 'bg-[#FDF0ED]', iconColor: 'text-[#B23929]' },
  { id: 'science', title: 'Science & Discovery', accentBg: 'bg-[#E7F5EE]', iconColor: 'text-[#1F7A5A]' },
];

export interface GalleryCardItem {
  id: CategoryVisualId;
  title: string;
  tag: string;
}

export const GALLERY_PREVIEW_CARDS: GalleryCardItem[] = [
  { id: 'alphabet', title: 'A is for Apple Tracing', tag: 'Alphabet' },
  { id: 'fruitFlashcards', title: 'Fruit Flashcards', tag: 'Flashcards' },
  { id: 'coloring', title: 'Cute Animals Coloring', tag: 'Coloring' },
  { id: 'numbers', title: 'Count and Match', tag: 'Numbers' },
  { id: 'tracing', title: 'Tracing Numbers 1–10', tag: 'Tracing' },
  { id: 'mazes', title: 'Help the Farmer Maze', tag: 'Mazes' },
  { id: 'dotToDot', title: 'Puzzle – Cut Fruit Basket', tag: 'Scissor & Puzzle' },
  { id: 'weather', title: 'Match the Weather Pairs', tag: 'Weather & Seasons' },
  { id: 'farmAnimals', title: 'Farm Animals Recognition', tag: 'Farm Animals' },
  { id: 'firefighter', title: 'Firefighter Rescue Maze', tag: 'Firefighter Games' },
  { id: 'bodyParts', title: 'Label the Body Parts', tag: 'Body Parts' },
  { id: 'sel', title: 'Emotions Face Matching', tag: 'Emotions' },
];

export interface AgeStageCard {
  range: string;
  title: string;
  description: string;
  surfaceClass: string;
}

export const AGE_STAGE_CARDS: AgeStageCard[] = [
  {
    range: 'Ages 2–3',
    title: 'Early Exploration',
    description: 'Cute animal coloring, shapes, fruit flashcards, simple matching, and visual activities.',
    surfaceClass: 'bg-[#EAF4FB] border-[#C8E2F4]',
  },
  {
    range: 'Ages 4–5',
    title: 'Preschool Learning',
    description: 'Alphabet & number tracing, scissor skills, patterns, farm animals, and emotions.',
    surfaceClass: 'bg-[#FEF6DF] border-[#F0DC9B]',
  },
  {
    range: 'Ages 6–7',
    title: 'Kindergarten Practice',
    description: 'Word search, spelling, calendar activities, firefighter & farmer mazes, dot-to-dot, and science.',
    surfaceClass: 'bg-[#E7F5EE] border-[#BEE2CF]',
  },
];

export interface StepItem {
  step: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS: StepItem[] = [
  {
    step: '01',
    title: 'Purchase the Bundle',
    description: 'Complete your one-time digital order securely at checkout.',
  },
  {
    step: '02',
    title: 'Download Your Files',
    description: 'Get instant digital access and save the organized folders to your device.',
  },
  {
    step: '03',
    title: 'Choose Your Favorite Activities',
    description: 'Pick worksheets or games that match your child’s curiosity today.',
  },
  {
    step: '04',
    title: 'Print and Enjoy Learning Together',
    description: 'Print as many pages as you like and enjoy screen-free learning time.',
  },
];

export interface WhyLoveItem {
  title: string;
  description: string;
}

export const WHY_PARENTS_LOVE_IT: WhyLoveItem[] = [
  {
    title: '15,000+ Activities in One Collection',
    description: 'A vast library of printable resources organized neatly in one digital download.',
  },
  {
    title: 'Ready-to-Print Convenience',
    description: 'Skip hours of searching or creating worksheets from scratch.',
  },
  {
    title: 'Fun Learning Opportunities',
    description: 'Turn everyday practice into playful, engaging moments at home.',
  },
  {
    title: 'Screen-Free Activity Options',
    description: 'Give children hands-on pages to trace, color, cut, and solve away from screens.',
  },
  {
    title: 'Multiple Educational Categories',
    description: 'Switch effortlessly across early literacy, math, puzzles, themed games, and routines.',
  },
  {
    title: 'Convenient Digital Access',
    description: 'Download once and reprint favorite activities anytime you need them.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const STREAMLINED_FAQS: FaqItem[] = [
  {
    question: 'What is included in this bundle?',
    answer:
      'The bundle includes 15,000+ printable educational resources covering Alphabet, Scissor Skills, Numbers, Patterns, Tracing, Fruit Flashcards, Weather & Seasons, Word Search, Farm Animals, Firefighter Games, Shapes, Book Pretend Play, Body Parts, Calendar & Space Activities, Spelling, Matching, Mazes, Dot-to-Dot, Emotions, and much more.',
  },
  {
    question: 'How many printable pages will I receive?',
    answer:
      'You receive access to 15,000+ printable educational pages organized across all included activity categories.',
  },
  {
    question: 'What age group is this bundle for?',
    answer:
      'The activities are designed for children aged 2–7 years, covering toddler exploration, preschool learning, and kindergarten practice. Parents should select pages based on each child’s individual pace and abilities.',
  },
  {
    question: 'Is this a physical product?',
    answer:
      'No. This is a 100% digital download with no physical shipping. No printed books or packages will be mailed.',
  },
  {
    question: 'How will I download my files?',
    answer:
      'After completing your purchase, you receive instant digital access via the order confirmation page and email so you can download the files directly to your computer, tablet, or phone.',
  },
  {
    question: 'Do I need a printer?',
    answer:
      'A home printer or access to a local print shop lets you print pages for hands-on tracing, coloring, and cutting. You can also browse and preview the digital files on your screen before printing.',
  },
  {
    question: 'Can teachers and homeschoolers use it?',
    answer:
      'Yes. Parents, preschool and kindergarten teachers, daycare educators, and homeschoolers can use the collection as supplementary learning activities and practice sheets.',
  },
  {
    question: 'Does it include PLR and MRR rights?',
    answer:
      'Yes. Private Label Rights (PLR) and Master Resell Rights (MRR) are included for eligible materials, subject strictly to the license terms supplied with the bundle.',
  },
  {
    question: 'Does the bundle come with a 7-day money-back guarantee?',
    answer:
      'Yes. Your purchase is a one-time payment protected by our 7-Day Money-Back Guarantee. If you are not satisfied, you can request a refund within 7 days of purchase.',
  },
  {
    question: 'How can I request a refund?',
    answer:
      'Simply reply to your order confirmation email or contact our support email within 7 days of your purchase with your order details, and we will process your request according to our money-back guarantee policy.',
  },
];
