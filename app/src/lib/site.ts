// Army Fitness Club — central content source (CMS-friendly single source of truth).
// Edit any section's copy, prices, people, or links here.

export const club = {
  name: "Army Fitness Club",
  tagline: "Train Like a Soldier.",
  city: "Mersin, Turkey",
  phone: "+90 324 555 00 00",
  phoneHref: "tel:+903245550000",
  whatsapp: "+90 532 555 00 00",
  whatsappHref: "https://wa.me/905325550000",
  email: "info@armyfitnessclub.com",
  address: "Kıbrıs Caddesi No:120, Mezitli, Mersin, Turkey",
  addressShort: "Mezitli, Mersin",
  instagram: "https://instagram.com/armyfitnessclub",
  instagramHandle: "@armyfitnessclub",
  facebook: "https://facebook.com/armyfitnessclub",
  youtube: "https://youtube.com/@armyfitnessclub",
  tiktok: "https://tiktok.com/@armyfitnessclub",
  mapsEmbed:
    "https://www.google.com/maps?q=Mezitli,Mersin,Turkey&output=embed",
  hours: [
    { day: "Monday to Friday", time: "06:00 - 24:00" },
    { day: "Saturday", time: "07:00 - 23:00" },
    { day: "Sunday", time: "08:00 - 22:00" },
  ],
} as const;

export const nav = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Membership", to: "/membership" },
  { label: "Classes", to: "/classes" },
  { label: "Trainers", to: "/trainers" },
  { label: "Gallery", to: "/gallery" },
  { label: "Reviews", to: "/reviews" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
] as const;

export const stats = [
  { value: 500, suffix: "+", label: "Active Members" },
  { value: 20, suffix: "+", label: "Premium Machines" },
  { value: 7, suffix: "", label: "Days Open" },
  { value: 100, suffix: "%", label: "Motivation" },
] as const;

export const whyChoose = [
  { icon: "Clock", title: "24/7 Motivation", desc: "A coaching culture that never clocks out. We keep you accountable every hour of every day." },
  { icon: "Medal", title: "Professional Trainers", desc: "Certified specialists with competitive backgrounds in strength, conditioning and rehab." },
  { icon: "Dumbbell", title: "Premium Equipment", desc: "Technogym-grade machines and free weights, maintained to commercial standard." },
  { icon: "Sparkles", title: "Clean Environment", desc: "Hospitality-grade hygiene and ventilation across every zone, all day." },
  { icon: "Target", title: "Personal Coaching", desc: "One-to-one programming tailored to your body, goals and recovery." },
  { icon: "Activity", title: "Body Analysis", desc: "InBody composition scans that turn effort into measurable progress." },
  { icon: "Apple", title: "Nutrition Support", desc: "Custom meal frameworks built around Turkish cuisine and your targets." },
  { icon: "Users", title: "Group Classes", desc: "HIIT, spin and strength circuits that train you inside a driven community." },
] as const;

export const equipment = [
  { name: "Strength", desc: "Squat racks, benches and plate-loaded rigs built for serious load.", image: "/assets/equipment-strength.jpg" },
  { name: "Cardio", desc: "Treadmills, assault bikes and rowers with a view over the floor.", image: "/assets/equipment-cardio.jpg" },
  { name: "Functional", desc: "Ropes, kettlebells, rings and boxes for athletic movement.", image: "/assets/equipment-functional.jpg" },
  { name: "Free Weights", desc: "A full chrome dumbbell set and plate library, zero queues.", image: "/assets/equipment-free-weights.jpg" },
  { name: "Machines", desc: "Selectorized cable stations isolating every muscle group.", image: "/assets/equipment-machines.jpg" },
] as const;

export const plans = [
  {
    name: "Monthly",
    price: "1.750",
    period: "/ month",
    popular: false,
    features: ["Full gym access", "Locker & showers", "1 body analysis", "Group class drop-in"],
    note: "Flexible, cancel anytime.",
  },
  {
    name: "3 Months",
    price: "4.500",
    period: "/ 3 months",
    popular: true,
    features: ["Everything in Monthly", "2 PT sessions", "Monthly body analysis", "Nutrition starter plan", "Priority class booking"],
    note: "Best for building momentum.",
  },
  {
    name: "Annual",
    price: "15.000",
    period: "/ year",
    popular: false,
    features: ["Everything in 3 Months", "8 PT sessions", "Quarterly InBody scan", "Custom nutrition plan", "Guest passes", "Lock-in price"],
    note: "Save 28% versus monthly.",
  },
] as const;

export const trainers = [
  { name: "Serkan Yıldırım", role: "Strength & Conditioning", exp: "12 yrs", certs: "NSCA-CSCS · Precision L1", specialties: ["Powerlifting", "Athletic Performance"], image: "/assets/trainer-1.jpg" },
  { name: "Defne Aksoy", role: "Functional & HIIT", exp: "8 yrs", certs: "CrossFit L2 · ACE", specialties: ["MetCon", "Mobility"], image: "/assets/trainer-2.jpg" },
  { name: "Emre Tan", role: "Bodybuilding", exp: "10 yrs", certs: "IFBB Pro Card", specialties: ["Hypertrophy", "Contest Prep"], image: "/assets/trainer-3.jpg" },
  { name: "Merve Korkmaz", role: "Women's Fitness", exp: "9 yrs", certs: "NASM-CPT · Pilates", specialties: ["Glute & Core", "Postnatal"], image: "/assets/trainer-4.jpg" },
] as const;

export const programs = [
  { name: "Weight Loss", desc: "Burn fat and rebuild your metabolism with smart conditioning.", icon: "Flame", tag: "Popular" },
  { name: "Muscle Gain", desc: "Progressive hypertrophy blocks engineered for lean mass.", icon: "Dumbbell", tag: "" },
  { name: "Cross Training", desc: "Mixed-modal circuits that build real-world strength.", icon: "Activity", tag: "" },
  { name: "HIIT", desc: "Short, brutal intervals that torch calories for hours.", icon: "Zap", tag: "Popular" },
  { name: "Strength", desc: "Powerlifting fundamentals: squat, bench, deadlift.", icon: "Trophy", tag: "" },
  { name: "Women Fitness", desc: "Targeted coaching in a dedicated, comfortable zone.", icon: "Heart", tag: "" },
  { name: "Student Program", desc: "Affordable training built around a student schedule.", icon: "GraduationCap", tag: "Value" },
  { name: "Senior Fitness", desc: "Joint-friendly training for longevity and mobility.", icon: "ShieldCheck", tag: "" },
] as const;

export const transformations = [
  { name: "Can Öztürk", weeks: 16, lost: "18 kg", fat: "−9%", muscle: "+5 kg", image: "/assets/transformation-after.jpg", quote: "I came in overweight and unsure. Sixteen weeks later I have a body I'm proud of." },
  { name: "Elif Demir", weeks: 20, lost: "12 kg", fat: "−11%", muscle: "+3 kg", image: "/assets/trainer-2.jpg", quote: "The coaching and nutrition plan changed how I see food and training forever." },
  { name: "Burak Şahin", weeks: 24, lost: "22 kg", fat: "−14%", muscle: "+7 kg", image: "/assets/trainer-3.jpg", quote: "From skinny to strong. The trainers pushed me further than I thought possible." },
] as const;

export const reviews = [
  { name: "Ahmet Yılmaz", role: "Member · 1 yr", rating: 5, text: "Best gym in Mersin, hands down. The equipment is flawless and the trainers actually care about your progress." },
  { name: "Zeynep Kaya", role: "Member · 8 mo", rating: 5, text: "Clean, premium and motivating. The women's zone made me feel comfortable from day one." },
  { name: "Mehmet Çelik", role: "Member · 2 yr", rating: 5, text: "I added 40kg to my deadlift in six months. The strength coaching is on another level." },
  { name: "Ayşe Aydın", role: "Member · 6 mo", rating: 5, text: "Lost 14 kilos. The nutrition support alongside training is what made it stick." },
  { name: "Deniz Arslan", role: "Member · 1 yr", rating: 5, text: "Feels like a five-star hotel that happens to have a world-class gym inside it." },
  { name: "Selin Korkut", role: "Member · 1 yr", rating: 4, text: "Love the HIIT classes and the atmosphere. Only wish it opened earlier on Sundays." },
  { name: "Onur Yıldız", role: "Member · 3 mo", rating: 5, text: "The body analysis every month keeps me honest. Real numbers, real progress." },
  { name: "Buse Acar", role: "Member · 10 mo", rating: 5, text: "The trainers push you just enough. I finally enjoy going to the gym." },
] as const;

export const reviewSummary = { average: 4.9, count: 480 };

export const instagram = [
  { image: "/assets/equipment-strength.jpg", likes: 1240 },
  { image: "/assets/equipment-functional.jpg", likes: 980 },
  { image: "/assets/gallery-boxing.jpg", likes: 2100 },
  { image: "/assets/trainer-1.jpg", likes: 1560 },
  { image: "/assets/equipment-free-weights.jpg", likes: 870 },
  { image: "/assets/gallery-kettlebell.jpg", likes: 1430 },
] as const;

export const gallery = [
  { image: "/assets/equipment-strength.jpg", title: "Strength Floor" },
  { image: "/assets/gallery-boxing.jpg", title: "Boxing Zone" },
  { image: "/assets/equipment-cardio.jpg", title: "Cardio Deck" },
  { image: "/assets/gallery-running.jpg", title: "Conditioning" },
  { image: "/assets/equipment-functional.jpg", title: "Functional Rig" },
  { image: "/assets/gallery-kettlebell.jpg", title: "Free Weights" },
  { image: "/assets/equipment-machines.jpg", title: "Machine Row" },
  { image: "/assets/gallery-pullup.jpg", title: "Rig Work" },
] as const;

export const faqs = [
  { q: "Can I try the club before joining?", a: "Yes. Your first session is on us. Book a free trial and a trainer will walk you through the floor, assess your goals and build a starter plan." },
  { q: "Do you offer personal training?", a: "Every membership tier includes PT sessions. You can also add one-to-one coaching packages tailored to strength, fat loss or sport." },
  { q: "Is there a women-only area?", a: "Yes. We have a dedicated women's training zone with its own equipment, plus female trainers on staff for coaching." },
  { q: "What are your opening hours?", a: "We are open seven days a week. Weekdays 06:00 to 24:00, Saturday 07:00 to 23:00, Sunday 08:00 to 22:00." },
  { q: "Can I freeze my membership?", a: "Annual and 3-month members can freeze their membership for up to 30 days per year for travel, illness or injury, no questions asked." },
  { q: "Do you provide nutrition plans?", a: "Yes. Every plan above Monthly includes nutrition support. Annual members receive a fully custom plan built around your lifestyle and goals." },
  { q: "Is parking available?", a: "Free on-site parking is available for all members throughout opening hours." },
  { q: "How do I cancel?", a: "Monthly memberships cancel anytime with 15 days notice. Longer plans run to the end of their term and can be frozen rather than cancelled." },
] as const;

export const blogPosts = [
  { slug: "deadlift-setup", title: "The Five-Point Deadlift Setup We Teach Every Member", excerpt: "Brace, grip, slack, pull, lock. Why this checklist adds kilos fast.", date: "2026-06-28", read: "6 min", image: "/assets/equipment-strength.jpg" },
  { slug: "protein-myths", title: "Protein Myths That Slow Turkish Athletes Down", excerpt: "How much you really need, and the local foods that deliver it.", date: "2026-06-10", read: "5 min", image: "/assets/gallery-kettlebell.jpg" },
  { slug: "hiit-science", title: "Why HIIT Burns Calories Long After You Leave", excerpt: "The afterburn effect, explained without the marketing fluff.", date: "2026-05-22", read: "7 min", image: "/assets/equipment-cardio.jpg" },
  { slug: "beginner-strength", title: "Your First Month of Strength Training, Week by Week", excerpt: "A realistic roadmap from empty bar to confident lifter.", date: "2026-05-04", read: "8 min", image: "/assets/equipment-free-weights.jpg" },
] as const;
