import { MembershipPlan, Trainer, ClassScheduleItem, FacilityZone, TransformationStory, GalleryItem, FAQItem } from '../types';

export const GYM_INFO = {
  name: "HR Fitness Dumka",
  tagline: "Dumka's Premier Luxury Fitness & Bodybuilding Arena",
  city: "Dumka",
  state: "Jharkhand",
  pincode: "814101",
  address: "2nd & 3rd Floor, HR Tower, VIP Road, Near Tinbazar Chowk, Dumka, Jharkhand 814101",
  landmark: "Opposite City Mart / 5 mins from Dumka Railway Station",
  phone: "+91 98351 28945",
  alternatePhone: "+91 70043 89120",
  whatsappNumber: "919835128945",
  email: "contact@hrfitnessdumka.in",
  establishedYear: 2021,
  rating: "4.9",
  reviewCount: 480,
  floorsArea: "10,000+ Sq. Ft.",
  timings: {
    weekdays: "5:30 AM - 10:00 PM",
    saturday: "5:30 AM - 9:30 PM",
    sunday: "6:00 AM - 1:00 PM (Recovery & Open Gym)",
    ladiesSlot: "11:00 AM - 1:00 PM & 4:00 PM - 5:30 PM (Special Trainer Assistance)",
  },
  stats: [
    { label: "Floor Space", value: "10,000+", unit: "Sq Ft" },
    { label: "Active Members", value: "2,800+", unit: "Athletes" },
    { label: "Bio-Mechanical Machines", value: "65+", unit: "Stations" },
    { label: "Certified Master Coaches", value: "12+", unit: "Experts" },
    { label: "Google Review Rating", value: "4.9 ★", unit: "480+ Reviews" },
  ]
};

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "silver",
    name: "Silver Core",
    tagline: "Ideal for independent lifters and cardio enthusiasts",
    colorTheme: "bronze",
    pricing: {
      monthly: 1499,
      quarterly: 3799,
      halfYearly: 6499,
      annual: 10999,
    },
    features: [
      "Full access to Heavy Weightlifting Arena",
      "Cardio Cinema Deck & Treadmills",
      "Standard Locker Room & Showers",
      "1 Initial Fitness & Posture Assessment",
      "Free High-Speed Wi-Fi & Water Station",
      "Gym App for workout logging",
    ],
    notIncluded: [
      "Steam Sauna & Recovery Suite",
      "Group Studio Classes (Zumba/HIIT)",
      "Monthly 1-on-1 Personal Training Session",
      "Customized Macro & Diet Plan",
    ]
  },
  {
    id: "gold",
    name: "Gold Pro",
    tagline: "The most popular plan for rapid fitness transformations",
    badge: "MOST POPULAR",
    isPopular: true,
    colorTheme: "gold",
    pricing: {
      monthly: 2299,
      quarterly: 5799,
      halfYearly: 9999,
      annual: 16999,
    },
    features: [
      "Unlimited 24/7 Access during operating hours",
      "Complete Strength, Cardio & CrossFit Turf Access",
      "Unlimited Steam Bath & Luxury Sauna Sessions",
      "All Group Fitness Classes (HIIT, Zumba, Yoga)",
      "1 Free Personal Training Session every month",
      "Personalized Monthly Diet & Nutrition Chart",
      "Body Composition InBody 570 Analysis (Bi-weekly)",
      "Free Guest Pass (1 per month)",
    ],
    notIncluded: [
      "Dedicated Full-time Personal Coach",
      "Custom Supplement Stacks & Daily Shake Bar",
    ]
  },
  {
    id: "platinum",
    name: "Platinum Beast VIP",
    tagline: "Exclusive high-performance coaching with white-glove treatment",
    badge: "ELITE EXPERIENCE",
    colorTheme: "crimson",
    pricing: {
      monthly: 3999,
      quarterly: 9999,
      halfYearly: 17499,
      annual: 28999,
    },
    features: [
      "Everything in Gold Pro Plan",
      "Dedicated Senior Certified Personal Trainer (3x/week)",
      "Customized Elite Bi-weekly Nutrition & Macro Protocol",
      "Daily Post-Workout Whey Protein / BCAA Shake at Cafe",
      "Permanent Reserved Luxury Locker & Laundry Kit",
      "Monthly Functional Movement & Physical Therapy Screening",
      "Unlimited Free Guest Passes (Up to 4 per month)",
      "Priority Access to New Equipment & VIP Lounge",
      "Exclusive HR Fitness Dumka Athlete Merchandise Kit",
    ]
  }
];

export const FACILITY_ZONES: FacilityZone[] = [
  {
    id: "heavy-iron",
    title: "Heavy Iron & Powerlifting Arena",
    subtitle: "Olympic Caliber Barbells, Dumbbells up to 60kg, & Power Racks",
    description: "Built for hardcore bodybuilding, powerlifting, and hypertrophy. Features calibrated Olympic plates, 6 heavy squat cages, deadlift platforms with sound-absorbing rubber flooring, and commercial adjustable benches.",
    equipment: ["Eleiko & Rogue Olympic Barbells", "Dumbbells ranging from 2.5kg to 60kg", "6 Multi-Function Power Cages", "Specialized Deadlift Platforms & Trap Bars", "Plate-Loaded Iso-Lateral Incline/Decline Presses"],
    highlights: ["Shock-absorbing 25mm vulcanized rubber floor", "Chalk stations permitted for heavy lifts", "Mirror alignment for posture safety"],
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
    iconName: "Dumbbell"
  },
  {
    id: "cardio-deck",
    title: "Cardio Cinema & HIIT Deck",
    subtitle: "State-of-the-Art Heart Rate Monitored Endurance Systems",
    description: "Burn calories and maximize VO2 max on our fleet of touch-screen interactive treadmills, StairMasters, assault air bikes, and Concept2 rowers overlooking Dumka city skyline.",
    equipment: ["Matrix Touchscreen Commercial Treadmills", "StairMaster Gauntlet Steppers", "Concept2 Model D Rowing Machines", "Assault AirBike Pro & SkiErgs", "Recumbent & Upright Spinning Bikes"],
    highlights: ["Virtual immersive trail runs", "Real-time heart-rate Bluetooth pairing", "Dedicated cooling airflow vents"],
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1200&q=80",
    iconName: "Activity"
  },
  {
    id: "functional-turf",
    title: "CrossFit Rig & 30m Sprint Turf",
    subtitle: "Agility, Explosive Power & Functional Calisthenics",
    description: "Develop athletic speed, core strength, and stamina on our 30-meter indoor astroturf track equipped with weighted push sleds, battle ropes, plyo boxes, and calisthenics rigs.",
    equipment: ["Heavy Prowler Sleds & Turf Track", "Battle Ropes (50ft heavy nylon)", "Competition Kettlebells (8kg - 36kg)", "3-in-1 Wooden Soft Plyo Boxes", "Slam Balls (5kg - 25kg) & Wall Balls", "Multi-Grip Pull-Up & Gymnastic Rings"],
    highlights: ["High-traction green sprint turf", "Shockproof boundary for tyre flips & slams", "Group circuit coaching zones"],
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80",
    iconName: "Zap"
  },
  {
    id: "steam-spa",
    title: "Steam Sauna & Hydro-Recovery Spa",
    subtitle: "Infrared Heat Therapy & Deep Muscular Recovery",
    description: "Accelerate muscle healing, boost circulation, and flush toxins in our eucalyptus-infused wet steam bath and temperature-controlled rain showers.",
    equipment: ["Eucalyptus Aromatherapy Steam Chamber", "Cold Mist Refreshment Showers", "Deep Tissue Percussion Massage Station", "Hygienic Heated Changing Suites", "Private Digital Lockers"],
    highlights: ["Separate male and female luxury suites", "Anti-bacterial ozone air purification", "Complimentary freshly sanitized towels"],
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80",
    iconName: "Flame"
  },
  {
    id: "group-studio",
    title: "Group X & Dance Aerobics Studio",
    subtitle: "High-Energy Zumba, Power Yoga & Kickboxing",
    description: "A spring-cushioned wooden floor studio featuring concert-grade surround sound, dynamic lighting, and motivating group classes led by celebrity-certified instructors.",
    equipment: ["Acoustic Floating Hardwood Flooring", "Surround Sound JBL Club Sound System", "Step Platforms & Aerobic Dumbbells", "High-Density Yoga Mats & Foam Rollers", "Punching Bags & Boxing Gloves"],
    highlights: ["Shock-absorbing subflooring reduces joint stress", "Atmospheric disco lighting for Zumba nights", "Climate controlled AC"],
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
    iconName: "Users"
  },
  {
    id: "shake-bar",
    title: "Fuel & Protein Nutrition Bar",
    subtitle: "Pure Isolate Shakes, Fresh Pre-Workouts & Clean Macros",
    description: "Re-fuel instantly after intense training. Enjoy customized high-protein whey smoothies, BCAA mocktails, black drip espresso, and 100% authentic fitness supplements.",
    equipment: ["Commercial Blender Stations", "Certified 100% Authentic Supplement Display", "Cold-Brew Espresso Machine", "Grab-and-Go Macro Balanced Meal Boxes"],
    highlights: ["Custom calorie & protein formulation", "Authentic lab-tested imported whey brands", "Lounge seating with high-speed charging ports"],
    image: "https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=1200&q=80",
    iconName: "Coffee"
  }
];

export const TRAINERS: Trainer[] = [
  {
    id: "harsh-singh",
    name: "Harsh Vardhan Singh",
    role: "Founder & Head Strength Coach",
    specialization: ["Bodybuilding Prep", "Hypertrophy", "Biomechanics", "Powerlifting"],
    experience: "10+ Years Experience",
    certifications: ["K11 Master Trainer", "ISSA Certified Fitness Coach", "CPR/AED Certified"],
    bio: "Passionate about transforming Dumka's youth and professionals into disciplined athletes. Former state-level physique competitor with over 600+ successful body recompositions.",
    transformationsCount: 620,
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=800&q=80",
    instagramHandle: "@harsh_hrfitness"
  },
  {
    id: "rohit-anand",
    name: "Rohit Anand",
    role: "Senior Functional & CrossFit Coach",
    specialization: ["HIIT Conditioning", "Athletic Agility", "Calisthenics", "Fat Loss"],
    experience: "7+ Years Experience",
    certifications: ["CrossFit Level 2 Trainer", "ACE Certified Personal Trainer"],
    bio: "Specializes in high-intensity conditioning, speed drills, and sustainable weight cut strategies without extreme starvation.",
    transformationsCount: 410,
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80",
    instagramHandle: "@rohit_anand_fit"
  },
  {
    id: "priya-murmu",
    name: "Priya Murmu",
    role: "Master Female Fitness & Zumba Specialist",
    specialization: ["Women's Strength", "Post-Pregnancy Recovery", "Zumba Dance", "PCOD / PCOS Diet Protocols"],
    experience: "6+ Years Experience",
    certifications: ["ZIN Certified Zumba Master", "Gold's Gym Fitness Institute", "Clinical Nutrition Diploma"],
    bio: "Empowering women across Santhal Pargana to embrace weights, build curves, regulate hormones, and develop unbreakable confidence.",
    transformationsCount: 380,
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=80",
    instagramHandle: "@priya_fitjourney"
  },
  {
    id: "vikash-kumar",
    name: "Vikash Kumar",
    role: "Rehab, Posture & Yoga Guru",
    specialization: ["Spinal Alignment", "Power Yoga", "Mobility & Flexibility", "Joint Rehab"],
    experience: "8+ Years Experience",
    certifications: ["500-Hour RYT Yoga Alliance", "Sports Injury Management"],
    bio: "Combines ancient yogic breathwork and modern mobility science to cure sedentary desk-job backaches and enhance athletic longevity.",
    transformationsCount: 290,
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80",
    instagramHandle: "@vikash_mobility"
  }
];

export const CLASS_SCHEDULE: ClassScheduleItem[] = [
  {
    id: "cls-1",
    title: "Morning Iron Core & Heavy Compound Lifts",
    category: "Strength",
    day: "Monday",
    time: "06:30 AM - 07:30 AM",
    duration: "60 mins",
    trainer: "Harsh Vardhan Singh",
    intensity: "High",
    caloriesBurn: 550,
    maxSpots: 18,
    availableSpots: 4
  },
  {
    id: "cls-2",
    title: "High-Octane Tabata & Cardio Torch",
    category: "HIIT",
    day: "Monday",
    time: "07:45 AM - 08:30 AM",
    duration: "45 mins",
    trainer: "Rohit Anand",
    intensity: "Extreme",
    caloriesBurn: 620,
    maxSpots: 20,
    availableSpots: 7
  },
  {
    id: "cls-3",
    title: "Evening Dance Fiesta & Zumba Aerobics",
    category: "Zumba",
    day: "Monday",
    time: "06:00 PM - 07:00 PM",
    duration: "60 mins",
    trainer: "Priya Murmu",
    intensity: "Moderate",
    caloriesBurn: 480,
    maxSpots: 25,
    availableSpots: 6
  },
  {
    id: "cls-4",
    title: "CrossFit Sled & Battle Rope Circuit",
    category: "CrossFit",
    day: "Tuesday",
    time: "06:30 AM - 07:30 AM",
    duration: "60 mins",
    trainer: "Rohit Anand",
    intensity: "Extreme",
    caloriesBurn: 680,
    maxSpots: 15,
    availableSpots: 3
  },
  {
    id: "cls-5",
    title: "Power Vinyasa & Core Awakening",
    category: "Yoga",
    day: "Tuesday",
    time: "07:30 AM - 08:30 AM",
    duration: "60 mins",
    trainer: "Vikash Kumar",
    intensity: "Moderate",
    caloriesBurn: 350,
    maxSpots: 20,
    availableSpots: 11
  },
  {
    id: "cls-6",
    title: "Boxing Conditioning & Pad Work",
    category: "Boxing",
    day: "Wednesday",
    time: "06:30 AM - 07:30 AM",
    duration: "60 mins",
    trainer: "Rohit Anand",
    intensity: "High",
    caloriesBurn: 600,
    maxSpots: 16,
    availableSpots: 5
  },
  {
    id: "cls-7",
    title: "Women's Glute & Core Sculpting",
    category: "Strength",
    day: "Wednesday",
    time: "05:00 PM - 06:00 PM",
    duration: "60 mins",
    trainer: "Priya Murmu",
    intensity: "High",
    caloriesBurn: 450,
    maxSpots: 20,
    availableSpots: 8
  },
  {
    id: "cls-8",
    title: "Full Body Barbell Complex",
    category: "Strength",
    day: "Thursday",
    time: "06:30 AM - 07:30 AM",
    duration: "60 mins",
    trainer: "Harsh Vardhan Singh",
    intensity: "High",
    caloriesBurn: 580,
    maxSpots: 18,
    availableSpots: 2
  },
  {
    id: "cls-9",
    title: "Bhangra & Bollywood Fusion Cardio",
    category: "Zumba",
    day: "Thursday",
    time: "06:30 PM - 07:30 PM",
    duration: "60 mins",
    trainer: "Priya Murmu",
    intensity: "Moderate",
    caloriesBurn: 500,
    maxSpots: 25,
    availableSpots: 9
  },
  {
    id: "cls-10",
    title: "Functional Sled & Calisthenics Jam",
    category: "CrossFit",
    day: "Friday",
    time: "07:00 AM - 08:00 AM",
    duration: "60 mins",
    trainer: "Rohit Anand",
    intensity: "Extreme",
    caloriesBurn: 650,
    maxSpots: 18,
    availableSpots: 6
  },
  {
    id: "cls-11",
    title: "Weekend Warrior Ultimate Circuit",
    category: "HIIT",
    day: "Saturday",
    time: "07:30 AM - 09:00 AM",
    duration: "90 mins",
    trainer: "Harsh & Rohit",
    intensity: "Extreme",
    caloriesBurn: 850,
    maxSpots: 30,
    availableSpots: 7
  },
  {
    id: "cls-12",
    title: "Deep Mobility, Yin Stretch & Steam",
    category: "Yoga",
    day: "Sunday",
    time: "08:00 AM - 09:30 AM",
    duration: "90 mins",
    trainer: "Vikash Kumar",
    intensity: "Low",
    caloriesBurn: 280,
    maxSpots: 25,
    availableSpots: 14
  }
];

export const TRANSFORMATIONS: TransformationStory[] = [
  {
    id: "tr-1",
    name: "Aman Hansda",
    age: 26,
    profession: "Bank Probationary Officer",
    timeframe: "16 Weeks (4 Months)",
    achievement: "Lost 19.5 kg & Cleared Fatty Liver",
    weightChange: "94 kg → 74.5 kg",
    bodyFatChange: "32% → 14%",
    story: "Sitting 9 hours a day destroyed my stamina. Joining HR Fitness Dumka under Harsh Sir's guidance changed everything. We fixed my local Indian diet with paneer and eggs, and targeted progressive lifting.",
    trainerName: "Harsh Vardhan Singh",
    imageBefore: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80",
    imageAfter: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "tr-2",
    name: "Sneha Mukherjee",
    age: 29,
    profession: "High School Teacher",
    timeframe: "24 Weeks (6 Months)",
    achievement: "Overcame Severe PCOD & Built Athletic Tone",
    weightChange: "76 kg → 61 kg",
    bodyFatChange: "36% → 21%",
    story: "Priya Ma'am designed a hormone-friendly resistance routine. I stopped fearing heavy weights, and for the first time in 5 years, my cycles became completely regular without medication.",
    trainerName: "Priya Murmu",
    imageBefore: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80",
    imageAfter: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "tr-3",
    name: "Deepak Soren",
    age: 23,
    profession: "Engineering Graduate",
    timeframe: "20 Weeks (5 Months)",
    achievement: "Gained 9 kg Pure Lean Muscle Mass",
    weightChange: "56 kg → 65 kg",
    bodyFatChange: "11% → 12% (Lean Bulk)",
    story: "I was a classic skinny hardgainer. Rohit Coach fixed my caloric surplus and taught me proper barbell form for squats and deadlifts. I went from lifting 20kg to 120kg deadlifts!",
    trainerName: "Rohit Anand",
    imageBefore: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80",
    imageAfter: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-1",
    title: "Main Free Weights & Dumbbell Rack",
    category: "Heavy Iron",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
    description: "Custom chrome dumbbells ranging up to 60kg and competition benches."
  },
  {
    id: "g-2",
    title: "Cardio Cinema & Treadmill Zone",
    category: "Cardio Deck",
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1200&q=80",
    description: "High-spec cardio equipment overlooking the main street with individual monitors."
  },
  {
    id: "g-3",
    title: "CrossFit Turf & Sprint Track",
    category: "Gym Floor",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80",
    description: "Indoor astroturf for weighted sled pushes, tyre flips, and sprint agility."
  },
  {
    id: "g-4",
    title: "Luxury Eucalyptus Steam Sauna",
    category: "Steam & Spa",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80",
    description: "Post-workout detox sauna for accelerated recovery and joint relief."
  },
  {
    id: "g-5",
    title: "Group Studio & Zumba Night",
    category: "Classes",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
    description: "Spacious spring-loaded wooden floor studio with disco acoustic lighting."
  },
  {
    id: "g-6",
    title: "Protein Smoothie & Fuel Lounge",
    category: "Nutrition Bar",
    image: "https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=1200&q=80",
    description: "Freshly blended whey shakes, BCAAs, and certified authentic supplements."
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    category: "Membership",
    question: "What is included in the 1-Day Free VIP Pass?",
    answer: "The Free VIP Pass gives you 100% full access to the entire gym floor, cardio deck, steam bath, and a complimentary 20-minute personal trainer posture & body fat check. No mandatory commitment required!"
  },
  {
    id: "faq-2",
    category: "Timings & Facilities",
    question: "Are there dedicated time slots for female members?",
    answer: "Yes! While women are welcome 24/7 during all opening hours, we provide dedicated special assistance slots (11:00 AM - 1:00 PM and 4:00 PM - 5:30 PM) where certified female coaches like Priya Murmu are present for 1-on-1 guidance."
  },
  {
    id: "faq-3",
    category: "Beginners",
    question: "I am a complete beginner and never touched a barbell. Will I get help?",
    answer: "Absolutely. Every new member receives a foundational walkthrough, machine posture orientation, and a beginner-friendly starter workout card so you never feel lost on the gym floor."
  },
  {
    id: "faq-4",
    category: "Personal Training",
    question: "How do your Personal Training packages work?",
    answer: "Our certified coaches (K11, ISSA, ACE certified) provide customized 1-on-1 coaching focusing on progressive overload, form correction, customized Indian meal plans, and weekly body composition scans."
  },
  {
    id: "faq-5",
    category: "Timings & Facilities",
    question: "Where is HR Fitness located in Dumka and is parking available?",
    answer: "We are located at 2nd & 3rd Floor, HR Tower, VIP Road, near Tinbazar Chowk in Dumka (5 mins from Dumka Railway Station). We have dedicated 2-wheeler and 4-wheeler parking with 24/7 security guard assistance."
  }
];
