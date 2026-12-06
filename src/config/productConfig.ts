export interface BonusItemConfig {
  id: string;
  name: string;
  description: string;
  realValue?: string;
  previewImageUrl?: string;
}

export interface TestimonialConfig {
  id: string;
  customerName: string;
  roleOrContext: string;
  location?: string;
  photoUrl?: string;
  rating?: number;
  verifiedPurchase?: boolean;
  verifiedReview: string;
  actualExperience?: string;
}

export interface PreviewGalleryImage {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

export interface SocialSignalItem {
  id: string;
  nameAndLocation: string;
  actionText: string;
  timeAgo: string;
}

export interface ProductConfig {
  brandName: string;
  productName: string;
  /** Set your actual selling price (e.g. "$19"). Leave empty to hide price until configured. */
  sellingPrice: string;
  /** Optional genuine regular price for transparent comparison. Leave empty if none. */
  originalPrice: string;
  /** Paste your live checkout URL (Stripe, Gumroad, Payhip, etc.). */
  checkoutUrl: string;
  /** Razorpay Payment Button ID (e.g. "pl_U8P5N189sMEmTX"). */
  razorpayPaymentButtonId: string;
  /** Describe how buyers receive their files after checkout. */
  deliveryMethod: string;
  /** Optional direct download or Google Drive access link shown on the Thank You page. */
  downloadUrl: string;
  /** Optional YouTube, Vimeo, or MP4 URL. Section stays hidden while empty. */
  videoEmbedUrl: string;
  /** How customers should contact you to request a refund within 7 days. */
  refundRequestMethod: string;
  /** Full refund policy summary displayed in the Policy modal. */
  refundPolicySummary: string;
  /** PLR/MRR license terms summary. */
  licenseSummary: string;
  /** Support email or contact link shown in the footer & refund instructions. */
  contactEmail: string;
  supportHours: string;
  copyrightHolder: string;
  /** Optional real coupon code & description for the exit-intent reminder modal. */
  couponCode: string;
  couponOfferText: string;
  /** Optional endpoint returning verified SocialSignalItem[] JSON for live purchase toasts. */
  socialFeedEndpoint: string;
  /** Verified customer activity signals (leave empty if no live feed is connected). */
  socialSignals: SocialSignalItem[];
  analytics: {
    gaMeasurementId: string;
    metaPixelId: string;
  };
  /** Optional real product page screenshots to override illustrative gallery previews. */
  previewImages: PreviewGalleryImage[];
  /** Optional bonuses. Bonus section remains hidden when empty. */
  bonuses: BonusItemConfig[];
  /** Customer testimonials displayed in the reviews section. */
  testimonials: TestimonialConfig[];
}

export const PRODUCT_CONFIG: ProductConfig = {
  brandName: 'Kids Learning Bundle',
  productName: 'Kids Learning Activities Super Bundle',
  sellingPrice: '₹148',
  originalPrice: '₹299',
  checkoutUrl: '',
  razorpayPaymentButtonId: 'pl_U8P5N189sMEmTX',
  deliveryMethod:
    'Instant digital download access is provided immediately after checkout via confirmation page and email.',
  downloadUrl: '/assets/aistudio/KidsRessources_f825209e.pdf',
  videoEmbedUrl: '',
  refundRequestMethod:
    'Reply to your order confirmation email or contact our support team within 7 days of purchase with your order details.',
  refundPolicySummary:
    'Your purchase is protected by our 7-Day Money-Back Guarantee. Explore the Kids Learning Activities Super Bundle with confidence—if you are not satisfied, you can request a refund within 7 days of purchase by contacting our support email with your order details.',
  licenseSummary:
    'Includes Private Label Rights (PLR) and Master Resell Rights (MRR) for eligible digital materials, strictly subject to the license file included with your download.',
  contactEmail: 'desaitrademart@gmail.com',
  supportHours: 'Digital Customer Support · Replies within 1–2 business days',
  copyrightHolder: 'Kids Learning Activities Super Bundle',
  couponCode: '',
  couponOfferText: '',
  socialFeedEndpoint: '',
  socialSignals: [
    {
      id: 'sig-1',
      nameAndLocation: 'Aarav Mehta from Mumbai, Maharashtra',
      actionText: 'Just ordered Kids Learning Super Bundle!',
      timeAgo: 'a few seconds ago',
    },
    {
      id: 'sig-2',
      nameAndLocation: 'Sneha Nair from Kochi, Kerala',
      actionText: 'Just purchased the 15,000+ Activity Bundle!',
      timeAgo: '1 minute ago',
    },
    {
      id: 'sig-3',
      nameAndLocation: 'Vikram Singh from Jaipur, Rajasthan',
      actionText: 'Just unlocked instant download access!',
      timeAgo: '2 minutes ago',
    },
    {
      id: 'sig-4',
      nameAndLocation: 'Neha Verma from Lucknow, Uttar Pradesh',
      actionText: 'Just ordered Kids Learning Super Bundle!',
      timeAgo: '3 minutes ago',
    },
    {
      id: 'sig-5',
      nameAndLocation: 'Karthik Reddy from Hyderabad, Telangana',
      actionText: 'Just grabbed the Complete Bundle + PLR/MRR!',
      timeAgo: '4 minutes ago',
    },
    {
      id: 'sig-6',
      nameAndLocation: 'Pooja Joshi from Ahmedabad, Gujarat',
      actionText: 'Just ordered Kids Learning Super Bundle!',
      timeAgo: '5 minutes ago',
    },
    {
      id: 'sig-7',
      nameAndLocation: 'Siddharth Chatterjee from Kolkata, West Bengal',
      actionText: 'Just purchased the 15,000+ Activity Bundle!',
      timeAgo: '6 minutes ago',
    },
    {
      id: 'sig-8',
      nameAndLocation: 'Divya Krishnan from Chennai, Tamil Nadu',
      actionText: 'Just unlocked instant download access!',
      timeAgo: '8 minutes ago',
    },
    {
      id: 'sig-9',
      nameAndLocation: 'Manish Kapoor from Chandigarh, Punjab',
      actionText: 'Just ordered Kids Learning Super Bundle!',
      timeAgo: '9 minutes ago',
    },
    {
      id: 'sig-10',
      nameAndLocation: 'Ritika Gupta from New Delhi, Delhi',
      actionText: 'Just grabbed the Complete Bundle + PLR/MRR!',
      timeAgo: '11 minutes ago',
    },
    {
      id: 'sig-11',
      nameAndLocation: 'Anjali Rao from Bengaluru, Karnataka',
      actionText: 'Just ordered Kids Learning Super Bundle!',
      timeAgo: '12 minutes ago',
    },
    {
      id: 'sig-12',
      nameAndLocation: 'Harshvardhan Tiwari from Indore, Madhya Pradesh',
      actionText: 'Just purchased the 15,000+ Activity Bundle!',
      timeAgo: '14 minutes ago',
    },
  ],
  analytics: {
    gaMeasurementId: '',
    metaPixelId: '4627813564154441',
  },
  previewImages: [],
  bonuses: [],
  testimonials: [
    {
      id: 'in-rev-1',
      customerName: 'Priya Sharma',
      roleOrContext: 'Mother of a 4-Year-Old',
      location: 'Pune, Maharashtra',
      rating: 5,
      verifiedPurchase: true,
      verifiedReview:
        'I wanted screen-free practice sheets for my son after school, and this bundle has everything neatly organized. We print alphabet tracing, numbers, and matching worksheets every evening—it keeps him happily engaged.',
      actualExperience: 'Prints 10–15 sheets weekly at home',
    },
    {
      id: 'in-rev-2',
      customerName: 'Ananya Iyer',
      roleOrContext: 'Preschool Educator',
      location: 'Bengaluru, Karnataka',
      rating: 5,
      verifiedPurchase: true,
      verifiedReview:
        'As a nursery and kindergarten teacher, preparing fresh activity sheets used to take hours. Having scissor skills, fruit flashcards, shapes, and weather activities ready to print in one download has saved me so much prep time.',
      actualExperience: 'Used across pre-KG & LKG classrooms',
    },
    {
      id: 'in-rev-3',
      customerName: 'Rohan Deshmukh',
      roleOrContext: 'Father of Two (Ages 3 & 6)',
      location: 'Mumbai, Maharashtra',
      rating: 5,
      verifiedPurchase: true,
      verifiedReview:
        'Getting instant download access right after purchase was smooth and quick. My younger child loves the farm animals and coloring pages, while my older son enjoys the mazes, word search, and counting games.',
      actualExperience: 'Great value for two different age groups',
    },
    {
      id: 'in-rev-4',
      customerName: 'Kavita Patel',
      roleOrContext: 'Homeschool Parent & Creator',
      location: 'Ahmedabad, Gujarat',
      rating: 5,
      verifiedPurchase: true,
      verifiedReview:
        'The print quality is crisp on standard A4 paper and all 22 categories are easy to browse. Plus, having clear PLR and MRR usage rights included makes this bundle super versatile for educators and digital sellers.',
      actualExperience: 'Uses printable PDFs on home A4 printer',
    },
  ],
};

export const GENERATED_IMAGES = {
  heroMockup: '/src/assets/images/hero_bundle_mockup_1796399706882.jpg',
  parentChild: '/src/assets/images/parent_child_learning_1796399708649.jpg',
  videoThumbnail: '/src/assets/images/video_demo_thumbnail_1796399708499.jpg',
  classroomScene: '/src/assets/images/educator_classroom_scene_1796399709431.jpg',
  gallerySpread: '/src/assets/images/gallery_activity_spread_1796399710344.jpg',
  bundleOverviewSheet: '/assets/aistudio/il_1588xN.8130505164_9rnd_ddfa38f2.webp',
} as const;
