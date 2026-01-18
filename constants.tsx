
import { Experience, LeadershipImpact, SkillCategory, Achievement, Project, BlogPost, TalkShow } from './types';

// Using the provided professional images for the hero section
export const HERO_IMAGES = [
  'input_file_0.png', // Presenting Email Subject Line
  'input_file_1.png', // Speaking at Scholarship Award
  'input_file_2.png', // Graduation / Convocation
  'input_file_3.png', // Speaking at seminar (Profile close-up)
  'input_file_4.png', // Media appearance
  'input_file_5.png', // Working at laptop
  'input_file_6.png', // Speaking side view
  'input_file_7.png', // Award ceremony handshake
  'input_file_8.png', // Presentation in classroom
  'input_file_9.png', // Speaking at podium (side)
];

// Setting the "Working at Laptop" image as the primary profile headshot
export const PROFILE_IMAGE = "input_file_5.png";

export const SUMMARY = "Marketing professional with experience in brand management, product development, and market insights at ACI PLC, complemented by client management work at Axentec PLC. Skilled in cross-functional coordination and communication development. Focused on contributing to strong brand-building, consumer engagement, and growth within fast-paced marketing teams.";

export const EXPERIENCES: Experience[] = [
  {
    role: "Brand Executive, Consumer Brands",
    company: "ACI PLC",
    period: "July 2025 – Present",
    highlights: [
      "Coordinated cross-functional teams for new beverage product development, covering water and electrolyte drinks.",
      "Collaborated with agencies on packaging design and marketing materials aligned with brand objectives.",
      "Supported Sunquick Juice distribution by optimizing sales coordination and field execution.",
      "Conducted market visits for competitor tracking, pricing analysis, and trade insights."
    ]
  },
  {
    role: "Intern, Corporate Business",
    company: "Axentec PLC",
    period: "Mar 2024 – May 2024",
    highlights: [
      "Supported 10+ strategic sales presentations by preparing pitch decks and assisting in client meeting follow-ups.",
      "Engaged with 30+ corporate clients through field visits and cold outreach, contributing to lead generation and client relationship.",
      "Created a streamlined proposal template, which ensured each client-facing document aligned with technical offerings."
    ]
  }
];

export const EDUCATION = [
  {
    degree: "Master of Business Administration (MBA)",
    major: "Major in Marketing, University of Chittagong",
    period: "2022-2023 (Final Exam was held in May 2025)",
    score: "3.54/4.00"
  },
  {
    degree: "Bachelor of Business Administration (BBA)",
    major: "Major in Marketing, University of Chittagong",
    period: "2019-2022 (Final Exam was held in February 2024)",
    score: "3.63/4.00"
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    major: "Group – Science",
    period: "2018",
    score: "4.08/5.00"
  },
  {
    degree: "Secondary School Certificate (Dakhil)",
    major: "Group – Science",
    period: "2016",
    score: "5.00/5.00"
  }
];

export const LEADERSHIP: LeadershipImpact[] = [
  {
    role: "President",
    organization: "Marketing Society for Leadership Proliferation – MSLP",
    period: "Nov 2024 – October 2025",
    achievements: [
      "Played an instrumental role in organizing the CU Marketing International Conference 2025, managing logistics for 100+ research presentations.",
      "Partnered with bKash to launch a career session, connecting 400 students to real-world industry insights.",
      "Collaborated with UNDP to provide 1,500+ students access to premium professional courses.",
      "Led “The Next Lead Initiative,” mentoring 200 students to develop leadership and AI skills."
    ]
  },
  {
    role: "General Secretary",
    organization: "Marketing Society for Leadership Proliferation – MSLP",
    period: "Nov 2023 – Nov 2024",
    achievements: [
      "Boosted social media engagement by 400%, growing the follower base to over 2,000.",
      "Coordinated a national career fest with 400+ participants, securing BDT 500,000 in sponsorship.",
      "Conceptualized and executed a bootcamp with 150+ registrations applying market research."
    ]
  },
  {
    role: "Associate Head – Marketing & PR",
    organization: "Youth School for Social Entrepreneurs – YSSE",
    period: "Dec 2022 – Jun 2023",
    achievements: [
      "Managed a team of 15 executives and 50 interns, executing campaigns with a reach of 200,000+ students.",
      "Directed 3 national-level events with 300+ attendees delivering measurable visibility.",
      "Spearheaded 40+ interviews with industry leaders."
    ]
  },
  {
    role: "Campus Ambassador",
    organization: "Bangladesh Youth Leadership Center – BYLC",
    achievements: [
      "Driven 30+ paid enrollments for leadership and professional development programs.",
      "Achieved a 40% uplift in program sales through effective campus outreach and communication strategy."
    ]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  { 
    title: "Champion", 
    description: "MSLP Speaker Hunt 2.0: Outperformed 100+ participants in public speaking." 
  },
  { 
    title: "Champion", 
    description: "Entrepreneurship Exhibition: Our 'Cigarette Butt Recycling' project was crowned the winner." 
  },
  { 
    title: "Quarter-finalist", 
    description: "CUDS National Debate Competition: Represented University of Chittagong." 
  },
  { 
    title: "Quarter-finalist", 
    description: "R-Ventures (Organized by Robi Axiata): Validated high-potential business models." 
  }
];

export const SKILLS: SkillCategory[] = [
  {
    title: "Software & AI Proficiency",
    skills: [
      "Google Workspace (Advanced)",
      "MS Excel, PowerPoint, Word (Professional)",
      "Social Media Marketing (Meta Ads Manager)",
      "Canva (Professional)",
      "AI Tools: Google AI Studio, Lovable, n8n, ChatGPT, Grammarly"
    ]
  },
  {
    title: "Professional Competencies",
    skills: [
      "Strategic Planning & Execution",
      "Field Insights & Data-Driven Decision Making",
      "Cross-functional Collaboration",
      "Brand Communication & Storytelling",
      "Analytical Thinking & Problem Solving"
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Ready-to-cook Vegetable MVP",
    tagline: "Convenience-driven kitchen solution for urban professionals.",
    steps: ["Market Analysis", "Concept Design", "Prototyping"],
    outcome: "Validated consumer demand for ready-to-cook vegetables with pre-mixed spices."
  }
];

export const AI_SERVICES = {
  title: "AI Audit & Training Services",
  tagline: "Transform Your Business with Strategic AI Implementation",
  description: "I provide 1:1 AI Audit and AI Training services tailored for Online Business Owners and Corporate Houses to optimize workflows and drive growth.",
  offer: "Exclusive Offer: One week free service trial. Experience the transformation first-hand before you commit.",
  bookingLink: "https://calendar.app.google/cZoTxq9L2tiMh5JD7",
  services: [
    {
      name: "1:1 AI Audit",
      description: "A comprehensive review of your existing business processes to identify high-impact automation and AI integration opportunities."
    },
    {
      name: "Corporate AI Training",
      description: "Empowering teams with hands-on training on modern AI tools like ChatGPT, n8n, Lovable, and Google AI Studio to enhance productivity."
    }
  ]
};

export const TALK_SHOWS: TalkShow[] = [
  {
    title: "Career Talk: Navigating the Modern Job Market",
    guest: "Industry Leadership Series",
    image: 'input_file_4.png',
    category: "Media Appearance",
    description: "Hosted a digital session discussing professional growth strategies for youth."
  },
  {
    title: "International Marketing Conference 2025",
    guest: "Global Research Leaders",
    image: 'input_file_1.png',
    category: "Live Event Hosting",
    description: "Moderated discussions on frontier technology and social business skills."
  },
  {
    title: "The Next Lead Initiative",
    guest: "Mentorship Session",
    image: 'input_file_9.png',
    category: "Public Speaking",
    description: "Led interactive sessions connecting 200+ students with industry insights."
  },
  {
    title: "Skills for Tomorrow",
    guest: "Corporate Etiquette Bootcamp",
    image: 'input_file_0.png',
    category: "Workshop Facilitation",
    description: "Delivered key insights on professional communication and sales strategies."
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    title: "Personal Branding for Students: Part – 3",
    date: "Mar 10, 2025",
    excerpt: "আজকাল “পার্সোনাল ব্র্যান্ডিং” এত প্রচলিত যে অনেকে ভাবছে, এটি বুঝি শুধু LinkedIn-এ পোস্ট দেওয়া বা প্রোফাইল সাজানোর বিষয়। বাস্তবতা আরও স্ট্র্যাটেজিক।",
    readTime: "6 min read",
    link: "#",
    image: 'input_file_4.png',
    fullContent: `আজকাল “পার্সোনাল ব্র্যান্ডিং” এত প্রচলিত যে অনেকে ভাবছে, এটি বুঝি শুধু 𝗟𝗶𝗻𝗸𝗲𝗱𝗜𝗻-এ পোস্ট দেওয়া বা প্রোফাইল সাজানোর বিষয়। বাস্তবতা আরও স্ট্র্যাটেজিক।

পার্সোনাল ব্র্যান্ড কোনো প্ল্যাটফর্মে তৈরি হয় ন। এটি গড়ে ওঠে তোমার আচরণ, দায়িত্ব নেওয়া, কাজের ধরণ এবং মানুষ তোমাকে কোন কারণে মনে রাখে তার সমষ্টিতে। ক্লাসে কীভাবে কথা বল, গ্রুপ প্রজেক্টে লিড নেওয়া, ক্যাম্পাসে কোন বিষয়ে মানুষ তোমাকে খোঁজে। এসবই তোমার ন্যারেটিভ। সেটাই ব্র্যান্ড।

__
ফ্রেমওয়ার্ক: 𝗨𝗻𝗱𝗲𝗿𝘀𝘁𝗮𝗻𝗱 → 𝗦𝗵𝗼𝘄 𝗨𝗽 → 𝗦𝘁𝗮𝘆 𝗖𝗼𝗻𝘀𝗶𝘀𝘁𝗲𝗻𝘁**

শুধু বোঝা যথেষ্ট নয়; ব্র্যান্ড তখনই রিভাইভ হয় যখন তোমার উপস্থিতি দৃশ্যমান। বিশেষ করে স্টুডেন্টদের ক্ষেত্রে এটি আরও গুরুত্বপূর্ণ, কারণ ক্যারিয়ার শুরুর আগেই মানুষের ধারণা তৈরি হয়।

আজ কেউ কৌতূহলী হলে অনলাইনেই তোমাকে খোঁজে। LinkedIn বা Instagram-এ তুমি কী লিখছ। এই ডিজিটাল ফার্স্ট ইমপ্রেশনই বলে দেয় তুমি কী শিখছ ও কোন সমস্যা নিয়ে কাজ করছ। 

অফলাইন ব্র্যান্ডিংও সমান জরুরি। ক্লাব, দায়িত্ব, ভলান্টিয়ারিং। এসবই বলে আপনি কোন বিষয়ে সিরিয়াস। মাত্র ফ্যান্সি ডেজিগনেশন নয়, বরং মিনিংফুল এক্সিকিউশনই দীর্ঘমেয়াদে ট্রাস্ট তৈরি করে।

অনেকে মনে করে ব্র্যান্ডিং মানে বড় কিছু করা; আসলে একটি পরিষ্কার পোর্টফোলিও বা ব্যক্তিগত ওয়েবসাইটও গেম-চেঞ্জার হতে পারে। এটি আপনার ডিজিটাল হোম। যেখানে তোমার কাজ ও চিন্তা স্পষ্ট থাকে।

__
ব্র্যান্ডিং তৈরি হয় প্রতিদিনের আচরণে।

“ও কাজটা ভালো করে”, “ও কথা রাখে”, “ও এক্সপ্রেস করতে পারে”। এসব সিগনাল তোমার দৈনন্দিন ডিসিপ্লিনের ফল।

নেটওয়ার্কিং পুরো ইকোসিস্টেমের অংশ—ওয়ার্কশপ, সেমিনার, ইভেন্টে নিজের গল্প বলা এবং পরে কানেক্ট থাকা। LinkedIn এখানে স্টুডেন্টদের জন্য সবচেয়ে কার্যকর টুল।

শুরু করার ধাপ: ক্ল্যারিটি।
তুমি চাও মানুষ কী বুঝুক? কোন ডোমেইনে আগ্রহ? কোথায় যেতে চাও? একটি সিঙ্গেল সেন্টেন্সও ন্যারেটিভকে গাইড করতে পারে।

অনলাইন-অফলাইন দুই জায়গায় সেই ন্যারেটিভ কনসিস্টেন্ট রাখো। বিভ্রান্তি যেন না থাকে।
অর্জন শেয়ার করা অহংকার নয় যদি তাতে ভ্যালু থাকে। সফট স্কিলও এখানেই প্রতিফলিত হয়।

__
সবশেষে নিজের মতো থাকা। 

যা তুমি নও, তা হয়ে ব্র্যান্ড তৈরি করলে তা টেকসই হয় না। ইন্টেনশনাল ও কনসিস্টেন্ট হলে ব্র্যান্ড আলাদা কোনো কাজ থাকে না; এটি তোমার স্বাভাবিক পরিচয়ে পরিণত হয়।

পার্সোনাল ব্র্যান্ড ভবিষ্যতের ফাঁপা প্রতিশ্রুতি নয় বরং আজ তুমি যা করছ তার রিফ্লেকশন। যত তাড়াতাড়ি এটি বোঝা যায়, তত দ্রুত পজিশনিং শক্ত হয়।

𝗣𝗲𝗿𝘀𝗼𝗻𝗮𝗹 𝗕𝗿𝗮𝗻𝗱𝗶𝗻𝗴 𝗳𝗼𝗿 𝗦𝘁𝘂𝗱𝗲𝗻𝘁𝘀
𝗣𝗮𝗿𝘁 – 𝟯`
  },
  {
    title: "Personal Branding: কেন নিখুঁত হওয়ার অপেক্ষা করবেন না?",
    date: "Mar 05, 2025",
    excerpt: "তুমি যখন এখনও কিছু হওনি, তখনই তোমার ব্র্যান্ড তৈরি হওয়া শুরু করে। স্টুডেন্ট অবস্থায় কীভাবে শুরু করবেন, জানুন ৩টি সহজ নিয়ম।",
    readTime: "4 min read",
    link: "#",
    image: 'input_file_8.png',
    fullContent: `Most people don’t build a personal brand.
Not because they lack skills…
but because they keep waiting to “become someone first.”

কিন্তু সত্যিটা উল্টো— 
তুমি যখন এখনও কিছু হওনি, তখনই তোমার ব্র্যান্ড তৈরি হওয়া শুরু করে।

আমি যখন প্রথম অনলাইনে টকশো হোস্ট করেছিলাম, সত্যি বলতে কোনো ক্লিয়ার আইডেন্টিটি ছিল না।
৫ বছর পর কে হব তার কোনো ধারণা ছিল না।

কিন্তু একটা জিনিস জানতাম সেটা হল আমি শিখছি, এবং শিখছি বলে বলছি। এটাই আমাকে আলাদা করেছিল।


আজকের দিনের রিয়ালিটি কি জানো?

Personal brand = শেখার পথ + নিজের ভাবনা + নিজের কাজ

এখানে আসলে “বড় অভিজ্ঞতা” লাগে না।
লাগে শুধু ইচ্ছা + ভ্যালু শেয়ার করার সাহস।


স্টুডেন্টদের জন্য পার্সোনাল ব্র্যান্ড এর কন্টেন্ট বের করার ৩টি নিয়ম বলে দিচ্ছি। এপ্লাই করে দেখতে পারো। 

১. তুমি এখন কী শিখছ?
শেখার মুহূর্ত = কন্টেন্ট।

২. তুমি কীভাবে ভাবো?
দৃষ্টিভঙ্গিই ব্র্যান্ড।

৩. তুমি কোন কাজ করতে ভালোবাসো?
তোমার এনর্জিই তোমার আইডেন্টিটি।



বিগেস্ট মিস্টেকটা কি জানো?
অপেক্ষা করা।
“আরেকটু শিখি, তারপর শুরু করব।”
No.
Start → Learn → Share → Repeat.
এটাই গেম।


Personal brand তৈরি হয় নিখুঁততায় না, তৈরি হয় ধারাবাহিকতায়।

একটা প্রশ্ন করি তোমার জন্য। 

তুমি এখন কোন স্কিল বা অভিজ্ঞতা নিয়ে কাজ করছ?
এক লাইনে শেয়ার করো।
কেউ না কেউ তোমার মতন পথেই হাঁটছে।`
  },
  {
    title: "জোহরান মামদানি: যিনি কন্টেন্ট দিয়ে ভোটের খেলা পাল্টে দিলেন",
    date: "Nov 05, 2024",
    excerpt: "কিভাবে মিলিয়ন মিলিয়ন ডলারের ইলেকশন ক্যাম্পেইনে এগেইনস্টে গিয়ে মামদানি এই অসাধ্য সাধন করলেন এই ৩৪ বছর বয়সী ইমিগ্র্যান্ট মুসলিম রাজনীতিবিদ এটা একটা বিশাল কেইস স্টাডি হতে পারে।",
    readTime: "8 min read",
    link: "#",
    image: 'input_file_1.png',
    fullContent: `কিভাবে মিলিয়ন মিলিয়ন ডলারের ইলেকশন ক্যাম্পেইনে এগেইনস্টে গিয়ে মামদানি এই অসাধ্য সাধন করলেন এই ৩৪ বছর বয়সী ইমিগ্র্যান্ট মুসলিম রাজনীতিবিদ এটা একটা বিশাল কেইস স্টাডি হতে পারে...`
  },
  {
    title: "পার্সোনাল ব্র্যান্ডিং ফর স্টুডেন্টস - পর্ব ১",
    date: "Nov 12, 2024",
    excerpt: "সকালে ঘুম থেকে উঠে ফেসবুক বা লিংকডইন স্ক্রল করতে করতে হঠাৎ দেখলে একজন তোমারই বয়সী ছেলে বা মেয়ে নিজের কাজের বিষয়ে ছোট্ট একটা পোস্ট করেছে...",
    readTime: "5 min read",
    link: "#",
    image: 'input_file_3.png',
    fullContent: `সকালে ঘুম থেকে উঠে ফেসবুক বা লিংকডইন স্ক্রল করতে করতে হঠাৎ দেখলে একজন তোমারই বয়সী ছেলে বা মেয়ে নিজের কাজের বিষয়ে ছোট্ট একটা পোস্ট করেছে...`
  },
  {
    title: "Signal vs Noise: Why Most Professionals Stagnate",
    date: "Oct 24, 2024",
    excerpt: "Most 'busy' professionals are drowning in noise and it’s silently destroying their growth. Learn the difference between success and stagnation.",
    readTime: "4 min read",
    link: "#",
    image: 'input_file_5.png',
    fullContent: `Most “busy” professionals are drowning in noise and it’s silently destroying their growth...`
  }
];
