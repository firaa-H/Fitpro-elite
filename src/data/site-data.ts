import type {
  FAQItem,
  MembershipPlan,
  NavLink,
  NutritionPlan,
  Program,
  StatItem,
  Testimonial,
  Trainer,
  Transformation,
} from "@/types";

/** Primary navigation links */
export const navLinks: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "Programs", href: "#programs" },
  { label: "Trainers", href: "#trainers" },
  { label: "Pricing", href: "#pricing" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#booking" },
];

/** Hero section statistics */
export const heroStats: StatItem[] = [
  { value: 15000, suffix: "+", label: "Members" },
  { value: 85, suffix: "+", label: "Trainers" },
  { value: 120, suffix: "+", label: "Programs" },
  { value: 5000, suffix: "+", label: "Success Stories" },
];

/** Training programs offered */
export const programs: Program[] = [
  {
    id: "bodybuilding",
    title: "Bodybuilding",
    description:
      "Sculpt your physique with hypertrophy-focused training and precision nutrition protocols.",
    icon: "Dumbbell",
    duration: "12 weeks",
    level: "All Levels",
  },
  {
    id: "strength",
    title: "Strength Training",
    description:
      "Build raw power with compound lifts, progressive overload, and expert coaching.",
    icon: "Flame",
    duration: "8 weeks",
    level: "Intermediate+",
  },
  {
    id: "fat-loss",
    title: "Fat Loss",
    description:
      "Shed body fat efficiently with HIIT, metabolic conditioning, and meal planning.",
    icon: "TrendingDown",
    duration: "10 weeks",
    level: "All Levels",
  },
  {
    id: "crossfit",
    title: "CrossFit",
    description:
      "High-intensity functional fitness combining strength, cardio, and gymnastics.",
    icon: "Zap",
    duration: "Ongoing",
    level: "All Levels",
  },
  {
    id: "functional",
    title: "Functional Fitness",
    description:
      "Train movements that translate to real life with mobility and stability work.",
    icon: "Activity",
    duration: "6 weeks",
    level: "Beginner+",
  },
  {
    id: "coaching",
    title: "Personal Coaching",
    description:
      "One-on-one elite coaching tailored to your goals, schedule, and lifestyle.",
    icon: "UserCheck",
    duration: "Custom",
    level: "All Levels",
  },
];

/** Trainer profiles */
export const trainers: Trainer[] = [
  {
    id: "michael-carter",
    name: "Michael Carter",
    role: "Head Strength Coach",
    bio: "15+ years transforming athletes. Former competitive powerlifter with NASM certification.",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e1fa9?w=400&h=500&fit=crop",
    expertise: ["Powerlifting", "Strength", "Olympic Lifting"],
    social: [
      { platform: "instagram", url: "#" },
      { platform: "twitter", url: "#" },
      { platform: "linkedin", url: "#" },
    ],
  },
  {
    id: "sarah-williams",
    name: "Sarah Williams",
    role: "Bodybuilding Specialist",
    bio: "IFBB Pro coach specializing in contest prep and physique transformation.",
    image:
      "https://images.unsplash.com/photo-1594381898411-8465977a72ad?w=400&h=500&fit=crop",
    expertise: ["Bodybuilding", "Nutrition", "Contest Prep"],
    social: [
      { platform: "instagram", url: "#" },
      { platform: "youtube", url: "#" },
    ],
  },
  {
    id: "david-johnson",
    name: "David Johnson",
    role: "CrossFit & HIIT Coach",
    bio: "CrossFit Level 3 trainer with expertise in metabolic conditioning and endurance.",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=500&fit=crop",
    expertise: ["CrossFit", "HIIT", "Endurance"],
    social: [
      { platform: "instagram", url: "#" },
      { platform: "twitter", url: "#" },
    ],
  },
  {
    id: "emma-brown",
    name: "Emma Brown",
    role: "Functional & Mobility Coach",
    bio: "Yoga Alliance certified with focus on injury prevention and movement quality.",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=500&fit=crop",
    expertise: ["Mobility", "Yoga", "Rehabilitation"],
    social: [
      { platform: "instagram", url: "#" },
      { platform: "linkedin", url: "#" },
    ],
  },
];

/** Membership pricing tiers */
export const membershipPlans: MembershipPlan[] = [
  {
    id: "basic",
    name: "Basic",
    price: 49,
    period: "/month",
    description: "Perfect for getting started on your fitness journey.",
    features: [
      "Gym access (6AM–10PM)",
      "Basic equipment usage",
      "2 group classes/week",
      "Mobile app access",
      "Locker room access",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: 89,
    period: "/month",
    description: "Our most popular plan for serious fitness enthusiasts.",
    features: [
      "24/7 gym access",
      "All equipment & zones",
      "Unlimited group classes",
      "1 personal training session/month",
      "Nutrition guide access",
      "Recovery zone access",
      "Guest pass (2/month)",
    ],
    popular: true,
  },
  {
    id: "elite",
    name: "Elite",
    price: 149,
    period: "/month",
    description: "The ultimate premium experience for peak performance.",
    features: [
      "Everything in Pro",
      "4 personal training sessions/month",
      "Custom meal planning",
      "Body composition analysis",
      "Priority class booking",
      "Spa & sauna access",
      "Unlimited guest passes",
      "Exclusive member events",
    ],
  },
];

/** Client testimonials */
export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "James Mitchell",
    role: "Software Engineer",
    content:
      "FitPro Elite completely transformed my approach to fitness. Lost 30 lbs in 4 months and gained incredible strength. The coaches are world-class.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    id: "2",
    name: "Lisa Chen",
    role: "Marketing Director",
    content:
      "The Pro membership is worth every penny. Sarah's bodybuilding program helped me compete in my first show. Absolutely life-changing experience.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    id: "3",
    name: "Marcus Thompson",
    role: "Entrepreneur",
    content:
      "Best gym I've ever been to. The facilities are premium, the community is motivating, and the results speak for themselves. Highly recommend Elite tier.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  },
  {
    id: "4",
    name: "Anna Rodriguez",
    role: "Nurse",
    content:
      "Emma's functional fitness program fixed my back pain and improved my mobility dramatically. The attention to form and recovery is exceptional.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
];

/** Before/after transformations */
export const transformations: Transformation[] = [
  {
    id: "1",
    name: "Alex K.",
    duration: "16 weeks",
    beforeImage:
      "https://images.unsplash.com/photo-1583454110551-21f2f2aff870?w=400&h=500&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=500&fit=crop",
    result: "Lost 45 lbs, gained muscle definition",
  },
  {
    id: "2",
    name: "Rachel M.",
    duration: "12 weeks",
    beforeImage:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=600&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1594381898411-8465977a72ad?w=400&h=600&fit=crop",
    result: "Competition-ready physique",
  },
  {
    id: "3",
    name: "Tom H.",
    duration: "20 weeks",
    beforeImage:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=450&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1567013127542-490d757e1fa9?w=400&h=450&fit=crop",
    result: "Added 60 lbs to deadlift PR",
  },
  {
    id: "4",
    name: "Sophie L.",
    duration: "8 weeks",
    beforeImage:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3431?w=400&h=550&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1540497077202-7a8b3d8a4a0e?w=400&h=550&fit=crop",
    result: "Improved endurance by 40%",
  },
  {
    id: "5",
    name: "Daniel W.",
    duration: "24 weeks",
    beforeImage:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=500&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1583454110551-21f2f2aff870?w=400&h=500&fit=crop",
    result: "Complete body recomposition",
  },
  {
    id: "6",
    name: "Maria G.",
    duration: "10 weeks",
    beforeImage:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=480&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1594381898411-8465977a72ad?w=400&h=480&fit=crop",
    result: "Lost 25 lbs, improved flexibility",
  },
];

/** Nutrition plan templates */
export const nutritionPlans: NutritionPlan[] = [
  {
    id: "muscle-gain",
    name: "Muscle Gain Plan",
    description: "Caloric surplus optimized for lean muscle growth.",
    calories: 3200,
    macros: { protein: 200, carbs: 380, fats: 90 },
    meals: [
      "Breakfast: Oats, eggs, banana, protein shake",
      "Lunch: Grilled chicken, rice, vegetables",
      "Snack: Greek yogurt, almonds, berries",
      "Dinner: Salmon, sweet potato, asparagus",
      "Pre-bed: Casein protein, peanut butter",
    ],
  },
  {
    id: "weight-loss",
    name: "Weight Loss Plan",
    description: "Moderate deficit with high protein to preserve muscle.",
    calories: 1800,
    macros: { protein: 160, carbs: 150, fats: 60 },
    meals: [
      "Breakfast: Egg white omelette, spinach, avocado",
      "Lunch: Turkey salad with olive oil dressing",
      "Snack: Protein bar, apple",
      "Dinner: Grilled fish, quinoa, steamed broccoli",
      "Evening: Herbal tea, cottage cheese",
    ],
  },
  {
    id: "maintenance",
    name: "Maintenance Plan",
    description: "Balanced macros for sustaining your current physique.",
    calories: 2400,
    macros: { protein: 170, carbs: 260, fats: 75 },
    meals: [
      "Breakfast: Whole grain toast, eggs, fruit",
      "Lunch: Lean beef, brown rice, mixed vegetables",
      "Snack: Hummus, carrots, whole grain crackers",
      "Dinner: Chicken breast, pasta, garden salad",
      "Dessert: Dark chocolate, berries (moderation)",
    ],
  },
];

/** Frequently asked questions */
export const faqItems: FAQItem[] = [
  {
    id: "1",
    question: "What are your membership options?",
    answer:
      "We offer three tiers: Basic ($49/mo), Pro ($89/mo), and Elite ($149/mo). Each tier includes progressively more features, from basic gym access to unlimited personal training and exclusive amenities. All plans include a 7-day free trial.",
  },
  {
    id: "2",
    question: "Do you offer personal training?",
    answer:
      "Yes! Personal training is included in Pro (1 session/month) and Elite (4 sessions/month) memberships. You can also purchase additional sessions à la carte. Our certified trainers specialize in bodybuilding, strength, CrossFit, and functional fitness.",
  },
  {
    id: "3",
    question: "What are your operating hours?",
    answer:
      "Basic members have access 6AM–10PM daily. Pro and Elite members enjoy 24/7 access with secure key fob entry. Group classes run from 6AM to 9PM with schedules available in our mobile app.",
  },
  {
    id: "4",
    question: "Can I freeze or cancel my membership?",
    answer:
      "Memberships can be frozen for up to 3 months per year for medical or travel reasons. Cancellation requires 30 days notice. We believe in earning your membership through results, not contracts.",
  },
  {
    id: "5",
    question: "Is there a joining fee?",
    answer:
      "We waive the $99 joining fee for new members who sign up during our promotional periods. Standard joining fee includes your fitness assessment, body composition analysis, and personalized program design.",
  },
  {
    id: "6",
    question: "Do you offer nutrition coaching?",
    answer:
      "Elite members receive custom meal planning. All members get access to our nutrition guides and macro calculators. We also partner with registered dietitians for specialized dietary needs.",
  },
];

/** AI workout plan templates keyed by goal + experience */
export const workoutTemplates: Record<
  string,
  { title: string; days: string[]; focus: string; duration: string }
> = {
  "muscle-gain-beginner": {
    title: "Foundation Hypertrophy",
    days: [
      "Mon: Full Body A (Squat, Bench, Rows)",
      "Tue: Rest / Light Cardio",
      "Wed: Full Body B (Deadlift, OHP, Pull-ups)",
      "Thu: Rest",
      "Fri: Full Body C (Legs, Chest, Back)",
      "Sat-Sun: Active Recovery",
    ],
    focus: "Build muscle mass with compound movements",
    duration: "45-60 min sessions",
  },
  "muscle-gain-intermediate": {
    title: "Push Pull Legs Split",
    days: [
      "Mon: Push (Chest, Shoulders, Triceps)",
      "Tue: Pull (Back, Biceps, Rear Delts)",
      "Wed: Legs (Quads, Hamstrings, Calves)",
      "Thu: Push",
      "Fri: Pull",
      "Sat: Legs",
      "Sun: Rest",
    ],
    focus: "Maximize volume for hypertrophy",
    duration: "60-75 min sessions",
  },
  "muscle-gain-advanced": {
    title: "Advanced Periodization",
    days: [
      "Mon: Chest & Triceps (Heavy)",
      "Tue: Back & Biceps (Volume)",
      "Wed: Legs (Strength focus)",
      "Thu: Shoulders & Arms",
      "Fri: Full Body Power",
      "Sat: Weak point specialization",
      "Sun: Rest",
    ],
    focus: "Periodized overload for elite gains",
    duration: "75-90 min sessions",
  },
  "fat-loss-beginner": {
    title: "Metabolic Starter",
    days: [
      "Mon: Full Body Circuit",
      "Tue: 30 min LISS Cardio",
      "Wed: Upper Body + Core",
      "Thu: Rest",
      "Fri: Lower Body + HIIT",
      "Sat: Active Recovery Walk",
      "Sun: Rest",
    ],
    focus: "Fat burning with manageable intensity",
    duration: "30-45 min sessions",
  },
  "fat-loss-intermediate": {
    title: "HIIT & Strength Hybrid",
    days: [
      "Mon: Upper Strength + Finisher",
      "Tue: HIIT Cardio (20 min)",
      "Wed: Lower Strength + Finisher",
      "Thu: Steady State Cardio",
      "Fri: Full Body Metabolic",
      "Sat: Optional LISS",
      "Sun: Rest",
    ],
    focus: "Maximize calorie burn while preserving muscle",
    duration: "45-60 min sessions",
  },
  "fat-loss-advanced": {
    title: "Elite Shred Protocol",
    days: [
      "Mon: Heavy Lower + Sprints",
      "Tue: Push Hypertrophy + HIIT",
      "Wed: Pull Hypertrophy + Steady State",
      "Thu: Legs Volume + Finisher",
      "Fri: Full Body Complexes",
      "Sat: Fasted Cardio",
      "Sun: Rest",
    ],
    focus: "Aggressive fat loss with performance maintenance",
    duration: "60-75 min sessions",
  },
  "strength-beginner": {
    title: "Starting Strength Protocol",
    days: [
      "Mon: Squat, Bench, Row",
      "Tue: Rest",
      "Wed: Squat, OHP, Deadlift",
      "Thu: Rest",
      "Fri: Squat, Bench, Row",
      "Sat-Sun: Rest",
    ],
    focus: "Linear progression on compound lifts",
    duration: "45 min sessions",
  },
  "strength-intermediate": {
    title: "5/3/1 Strength Block",
    days: [
      "Mon: Squat Day + Accessories",
      "Tue: Bench Day + Accessories",
      "Wed: Rest",
      "Thu: Deadlift Day + Accessories",
      "Fri: OHP Day + Accessories",
      "Sat-Sun: Rest",
    ],
    focus: "Progressive strength with wave loading",
    duration: "60-75 min sessions",
  },
  "strength-advanced": {
    title: "Conjugate Method",
    days: [
      "Mon: Max Effort Lower",
      "Tue: Max Effort Upper",
      "Wed: Dynamic Lower",
      "Thu: Dynamic Upper",
      "Fri: GPP & Recovery",
      "Sat: Weak point training",
      "Sun: Rest",
    ],
    focus: "Peak strength development",
    duration: "75-90 min sessions",
  },
  "endurance-beginner": {
    title: "Cardio Foundation",
    days: [
      "Mon: 20 min jog",
      "Tue: Bodyweight circuit",
      "Wed: 25 min jog",
      "Thu: Rest",
      "Fri: 20 min intervals",
      "Sat: Long walk (45 min)",
      "Sun: Rest",
    ],
    focus: "Build aerobic base",
    duration: "20-45 min sessions",
  },
  "endurance-intermediate": {
    title: "Endurance Builder",
    days: [
      "Mon: Tempo Run 30 min",
      "Tue: Cross-training",
      "Wed: Interval Training",
      "Thu: Easy Recovery",
      "Fri: Strength for Runners",
      "Sat: Long Run 45-60 min",
      "Sun: Rest",
    ],
    focus: "Improve VO2 max and stamina",
    duration: "30-60 min sessions",
  },
  "endurance-advanced": {
    title: "Performance Endurance",
    days: [
      "Mon: Threshold intervals",
      "Tue: Strength & Power",
      "Wed: Tempo + Hills",
      "Thu: Recovery run",
      "Fri: Speed work",
      "Sat: Long endurance session",
      "Sun: Active recovery",
    ],
    focus: "Competition-ready endurance",
    duration: "45-90 min sessions",
  },
  "general-beginner": {
    title: "Wellness Starter",
    days: [
      "Mon: Full Body Basics",
      "Tue: Walk / Stretch",
      "Wed: Full Body Basics",
      "Thu: Rest",
      "Fri: Fun Activity (swim, hike)",
      "Sat-Sun: Rest",
    ],
    focus: "Build healthy habits",
    duration: "30 min sessions",
  },
  "general-intermediate": {
    title: "Balanced Fitness",
    days: [
      "Mon: Strength Upper",
      "Tue: Cardio 30 min",
      "Wed: Strength Lower",
      "Thu: Yoga / Mobility",
      "Fri: Full Body Circuit",
      "Sat: Active hobby",
      "Sun: Rest",
    ],
    focus: "Well-rounded fitness",
    duration: "45 min sessions",
  },
  "general-advanced": {
    title: "Athletic Performance",
    days: [
      "Mon: Power & Strength",
      "Tue: Conditioning",
      "Wed: Skill work",
      "Thu: Recovery protocols",
      "Fri: Sport-specific training",
      "Sat: Competition prep",
      "Sun: Rest",
    ],
    focus: "Peak all-around athleticism",
    duration: "60-75 min sessions",
  },
};

/** Footer quick links */
export const footerLinks = {
  programs: [
    { label: "Bodybuilding", href: "#programs" },
    { label: "Strength Training", href: "#programs" },
    { label: "Fat Loss", href: "#programs" },
    { label: "CrossFit", href: "#programs" },
    { label: "Personal Coaching", href: "#programs" },
  ],
  company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Press", href: "#" },
    { label: "Partners", href: "#" },
  ],
  support: [
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#booking" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Membership", href: "#pricing" },
  ],
};
