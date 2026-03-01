export interface User {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  location?: string;
  website?: string;
  joinDate: string;
  followers: number;
  following: number;
  verified: boolean;
  isFollowing: boolean;
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  timestamp: string;
  likeCount: number;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  timestamp: string;
  likeCount: number;
  commentCount: number;
  shareCount: number;
  isLiked: boolean;
  isBookmarked: boolean;
  image?: string;
  comments: Comment[];
}

export interface TrendingTopic {
  id: string;
  tag: string;
  category: string;
  postCount: string;
}

export interface Notification {
  id: string;
  type: "like" | "comment" | "follow" | "mention";
  actor: User;
  message: string;
  preview?: string;
  timestamp: string;
  read: boolean;
}

// Current user
export const currentUser: User = {
  id: "current",
  name: "Alex Rivera",
  handle: "alexrivera",
  avatar: "https://i.pravatar.cc/150?img=11",
  bio: "Building the future, one post at a time. | Tech enthusiast | Coffee lover ☕",
  location: "San Francisco, CA",
  website: "alexrivera.dev",
  joinDate: "March 2022",
  followers: 3847,
  following: 421,
  verified: true,
  isFollowing: false,
};

// Other users
export const users: User[] = [
  {
    id: "u1",
    name: "Zara Chen",
    handle: "zarachen",
    avatar: "https://i.pravatar.cc/150?img=1",
    bio: "Fullstack engineer @ Vercel. Open source contributor. Living on cold brew and TypeScript.",
    location: "New York",
    followers: 12400,
    following: 308,
    verified: true,
    isFollowing: true,
    joinDate: "January 2021",
  },
  {
    id: "u2",
    name: "Marcus Webb",
    handle: "marcuswebb",
    avatar: "https://i.pravatar.cc/150?img=2",
    bio: "Designer & creative director. Making the web beautiful one pixel at a time. 🎨",
    location: "London, UK",
    followers: 8920,
    following: 512,
    verified: false,
    isFollowing: false,
    joinDate: "June 2020",
  },
  {
    id: "u3",
    name: "Priya Nair",
    handle: "priyanair",
    avatar: "https://i.pravatar.cc/150?img=3",
    bio: "AI researcher & startup founder. Previously Google Brain. Passionate about ethical AI.",
    location: "Toronto, CA",
    followers: 24100,
    following: 190,
    verified: true,
    isFollowing: true,
    joinDate: "November 2019",
  },
  {
    id: "u4",
    name: "Diego Morales",
    handle: "diegomorales",
    avatar: "https://i.pravatar.cc/150?img=4",
    bio: "Founder of @PixelPulse. Shipping products that matter. Salsa dancer by night 💃",
    location: "Miami, FL",
    followers: 5630,
    following: 743,
    verified: false,
    isFollowing: false,
    joinDate: "April 2021",
  },
  {
    id: "u5",
    name: "Aisha Johnson",
    handle: "aishajohnson",
    avatar: "https://i.pravatar.cc/150?img=5",
    bio: "Product manager at Stripe. Writing about product strategy and fintech.",
    location: "Austin, TX",
    followers: 9870,
    following: 267,
    verified: true,
    isFollowing: false,
    joinDate: "August 2020",
  },
  {
    id: "u6",
    name: "Kai Nakamura",
    handle: "kainakamura",
    avatar: "https://i.pravatar.cc/150?img=6",
    bio: "Blockchain engineer & crypto analyst. Not financial advice. NFA always.",
    location: "Tokyo, Japan",
    followers: 31200,
    following: 855,
    verified: true,
    isFollowing: false,
    joinDate: "February 2018",
  },
  {
    id: "u7",
    name: "Luna Park",
    handle: "lunapark",
    avatar: "https://i.pravatar.cc/150?img=7",
    bio: "Photographer & visual storyteller. Capturing the world one frame at a time 📸",
    location: "Seoul, Korea",
    followers: 45600,
    following: 1240,
    verified: false,
    isFollowing: true,
    joinDate: "July 2019",
  },
  {
    id: "u8",
    name: "Omar Hassan",
    handle: "omarhassan",
    avatar: "https://i.pravatar.cc/150?img=8",
    bio: "Climate tech investor. Solving the hardest problems on earth. Oxford alumni.",
    location: "Dubai, UAE",
    followers: 17800,
    following: 392,
    verified: true,
    isFollowing: false,
    joinDate: "September 2020",
  },
];

// Posts
export const initialPosts: Post[] = [
  {
    id: "p1",
    author: users[2], // Priya
    content:
      "Just published my new research paper on emergent behavior in large language models. The implications for AI safety are profound — turns out models develop internal representations we never explicitly trained for. Link in bio. 🧵",
    timestamp: "2h ago",
    likeCount: 1847,
    commentCount: 234,
    shareCount: 412,
    isLiked: false,
    isBookmarked: false,
    comments: [
      {
        id: "c1",
        author: users[0],
        content:
          "This is groundbreaking work, Priya! The part about latent space geometry was 🤯",
        timestamp: "1h ago",
        likeCount: 42,
      },
      {
        id: "c2",
        author: users[5],
        content:
          "How does this compare to the mechanistic interpretability work from Anthropic?",
        timestamp: "45m ago",
        likeCount: 18,
      },
    ],
  },
  {
    id: "p2",
    author: users[0], // Zara
    content:
      "Hot take: the best feature of TypeScript isn't the type safety — it's the IDE experience it enables. When your editor knows exactly what every variable is, debugging becomes 10x faster. Change my mind.",
    timestamp: "4h ago",
    likeCount: 923,
    commentCount: 87,
    shareCount: 156,
    isLiked: true,
    isBookmarked: true,
    comments: [
      {
        id: "c3",
        author: users[1],
        content:
          "100% agree. The autocomplete alone saves me hours every week.",
        timestamp: "3h ago",
        likeCount: 31,
      },
    ],
  },
  {
    id: "p3",
    author: users[6], // Luna
    content:
      "Golden hour in Seoul hits different every single time 🌅 Shot this from Namsan Tower with a 50mm. No filters, just the magic of that 20-minute window when everything glows.",
    timestamp: "6h ago",
    likeCount: 4203,
    commentCount: 189,
    shareCount: 724,
    isLiked: false,
    isBookmarked: true,
    comments: [
      {
        id: "c4",
        author: currentUser,
        content: "Absolutely stunning! What camera body are you shooting with?",
        timestamp: "5h ago",
        likeCount: 7,
      },
    ],
  },
  {
    id: "p4",
    author: users[3], // Diego
    content:
      "We just hit $1M ARR at PixelPulse! 🎉 18 months ago it was just a landing page and a dream. Every no from VCs, every sleepless sprint, every bug at 2am was worth it. Grateful for our incredible team and every customer who believed in us.",
    timestamp: "8h ago",
    likeCount: 3421,
    commentCount: 312,
    shareCount: 892,
    isLiked: true,
    isBookmarked: false,
    comments: [
      {
        id: "c5",
        author: users[4],
        content:
          "Massive congrats Diego!! Can't wait to see what you build next 🚀",
        timestamp: "7h ago",
        likeCount: 89,
      },
    ],
  },
  {
    id: "p5",
    author: users[4], // Aisha
    content:
      "Unpopular opinion: most startups don't fail because of bad product — they fail because of bad distribution. You can have the best product in the world and still go broke if nobody knows it exists. Distribution is the real moat.",
    timestamp: "12h ago",
    likeCount: 2187,
    commentCount: 143,
    shareCount: 567,
    isLiked: false,
    isBookmarked: false,
    comments: [],
  },
  {
    id: "p6",
    author: users[1], // Marcus
    content:
      "Redesigned our entire design system from scratch. New tokens, component library, and motion language. The difference a coherent visual language makes to a product is hard to overstate. Thread incoming →",
    timestamp: "14h ago",
    likeCount: 1543,
    commentCount: 98,
    shareCount: 334,
    isLiked: false,
    isBookmarked: false,
    comments: [],
  },
  {
    id: "p7",
    author: users[5], // Kai
    content:
      "Bitcoin ETF approval changed everything. Institutional money flowing in at a rate we've never seen. Whether you're bullish or bearish, the asset class just got legitimized in a way that's irreversible.",
    timestamp: "1d ago",
    likeCount: 3890,
    commentCount: 567,
    shareCount: 1203,
    isLiked: false,
    isBookmarked: false,
    comments: [],
  },
  {
    id: "p8",
    author: currentUser,
    content:
      "Just discovered that the best debugging tool is explaining your code out loud to an imaginary duck. Spent 3 hours on a bug. Explained it to my coffee mug. Found it in 30 seconds. Rubber duck debugging is real and it works.",
    timestamp: "2d ago",
    likeCount: 892,
    commentCount: 76,
    shareCount: 234,
    isLiked: false,
    isBookmarked: false,
    comments: [
      {
        id: "c6",
        author: users[0],
        content:
          "I have an actual rubber duck on my desk for this exact purpose 😂",
        timestamp: "2d ago",
        likeCount: 44,
      },
    ],
  },
  {
    id: "p9",
    author: users[7], // Omar
    content:
      "Climate tech is the biggest investment opportunity of our generation. Solar costs dropped 99% in 40 years. EV battery costs down 97% in 15 years. The clean energy transition is happening and it's unstoppable.",
    timestamp: "2d ago",
    likeCount: 2341,
    commentCount: 189,
    shareCount: 678,
    isLiked: false,
    isBookmarked: true,
    comments: [],
  },
  {
    id: "p10",
    author: users[2], // Priya
    content:
      "What's the one book that fundamentally changed how you think about your work? For me it was 'Thinking in Systems' by Donella Meadows. Everything looks like feedback loops now.",
    timestamp: "3d ago",
    likeCount: 1203,
    commentCount: 412,
    shareCount: 289,
    isLiked: true,
    isBookmarked: false,
    comments: [
      {
        id: "c7",
        author: users[4],
        content:
          "'The Mom Test' by Rob Fitzpatrick. Changed everything about how I do user research.",
        timestamp: "3d ago",
        likeCount: 67,
      },
    ],
  },
  {
    id: "p11",
    author: users[6], // Luna
    content:
      "Every photographer goes through a phase where they think gear matters more than eye. Then they take their best shot with a phone camera and realize — it never was about the gear.",
    timestamp: "3d ago",
    likeCount: 5621,
    commentCount: 234,
    shareCount: 1089,
    isLiked: true,
    isBookmarked: true,
    comments: [],
  },
  {
    id: "p12",
    author: users[3], // Diego
    content:
      "Founders: stop waiting until you're ready to launch. Your product will never be ready. Ship something embarrassingly small, learn from real users, iterate. The market will teach you everything a business school can't.",
    timestamp: "4d ago",
    likeCount: 4102,
    commentCount: 298,
    shareCount: 1456,
    isLiked: false,
    isBookmarked: false,
    comments: [],
  },
];

// Trending topics
export const trendingTopics: TrendingTopic[] = [
  {
    id: "t1",
    tag: "#AIRevolution",
    category: "Technology",
    postCount: "24.5K",
  },
  { id: "t2", tag: "#Web3Future", category: "Crypto", postCount: "18.2K" },
  { id: "t3", tag: "#BuildInPublic", category: "Startups", postCount: "15.7K" },
  { id: "t4", tag: "#DesignSystems", category: "Design", postCount: "11.3K" },
  {
    id: "t5",
    tag: "#ClimateAction",
    category: "Environment",
    postCount: "9.8K",
  },
  { id: "t6", tag: "#ReactJS", category: "Technology", postCount: "8.4K" },
  { id: "t7", tag: "#SolarPunk", category: "Culture", postCount: "7.1K" },
  { id: "t8", tag: "#RemoteWork", category: "Work", postCount: "6.5K" },
];

// Notifications
export const initialNotifications: Notification[] = [
  {
    id: "n1",
    type: "like",
    actor: users[2],
    message: "liked your post",
    preview: "Just discovered that the best debugging tool is...",
    timestamp: "2m ago",
    read: false,
  },
  {
    id: "n2",
    type: "comment",
    actor: users[0],
    message: "commented on your post",
    preview: "I have an actual rubber duck on my desk 😂",
    timestamp: "15m ago",
    read: false,
  },
  {
    id: "n3",
    type: "follow",
    actor: users[5],
    message: "started following you",
    timestamp: "1h ago",
    read: false,
  },
  {
    id: "n4",
    type: "mention",
    actor: users[1],
    message: "mentioned you in a post",
    preview: "@alexrivera check out this new design pattern",
    timestamp: "2h ago",
    read: false,
  },
  {
    id: "n5",
    type: "like",
    actor: users[4],
    message: "liked your post",
    preview: "Just discovered that the best debugging tool is...",
    timestamp: "3h ago",
    read: true,
  },
  {
    id: "n6",
    type: "like",
    actor: users[6],
    message: "liked your reply",
    preview: "What camera body are you shooting with?",
    timestamp: "4h ago",
    read: true,
  },
  {
    id: "n7",
    type: "follow",
    actor: users[7],
    message: "started following you",
    timestamp: "1d ago",
    read: true,
  },
  {
    id: "n8",
    type: "comment",
    actor: users[3],
    message: "replied to your comment",
    preview: "Great point! We found the same thing at PixelPulse",
    timestamp: "1d ago",
    read: true,
  },
  {
    id: "n9",
    type: "mention",
    actor: users[0],
    message: "mentioned you in a thread",
    preview: "@alexrivera makes a great point about TypeScript",
    timestamp: "2d ago",
    read: true,
  },
  {
    id: "n10",
    type: "like",
    actor: users[2],
    message: "liked 3 of your posts",
    timestamp: "2d ago",
    read: true,
  },
  {
    id: "n11",
    type: "follow",
    actor: users[1],
    message: "started following you",
    timestamp: "3d ago",
    read: true,
  },
  {
    id: "n12",
    type: "comment",
    actor: users[5],
    message: "commented on your post",
    preview: "This is spot on. Same experience here.",
    timestamp: "4d ago",
    read: true,
  },
];

// AI chatbot responses
export const aiResponses: { keywords: string[]; responses: string[] }[] = [
  {
    keywords: ["hello", "hi", "hey", "howdy", "sup", "greetings"],
    responses: [
      "Hey there! Great to see you. What's on your mind today?",
      "Hi! I'm doing great, thanks for asking. How can I help you today?",
      "Hey! Always happy to chat. What brings you here?",
    ],
  },
  {
    keywords: [
      "how are you",
      "how're you",
      "how do you do",
      "what's up",
      "whats up",
    ],
    responses: [
      "I'm running at full capacity and feeling great! How about you? Anything exciting happening?",
      "Honestly? Pretty excellent. I love conversations like this. What's going on with you?",
      "All systems nominal! Thanks for asking 😄 What can I do for you?",
    ],
  },
  {
    keywords: [
      "help",
      "assist",
      "support",
      "what can you do",
      "features",
      "capabilities",
    ],
    responses: [
      "I can help with all kinds of things! Think of me as your smart companion — I can answer questions, brainstorm ideas, explain concepts, write content, debug code, or just chat. What do you need?",
      "Great question! I'm here to help you think through problems, answer questions, generate ideas, or have a great conversation. What are you working on?",
      "I'm your AI assistant on this platform! I can help you draft posts, explore trending topics, answer questions, or just be a thinking partner. What sounds useful?",
    ],
  },
  {
    keywords: [
      "app",
      "platform",
      "social",
      "this app",
      "how does",
      "how it works",
    ],
    responses: [
      "This is your social hub! You've got a Home feed with posts from people you follow, an Explore page to discover trending topics and new users, a Notifications center, and your Profile. And of course, me — your AI assistant right here in the Chat tab!",
      "The app is built around connection and discovery. Browse your feed, find interesting people to follow, engage with posts you love, and chat with me whenever you need a thoughtful conversation. Pretty neat, right?",
    ],
  },
  {
    keywords: [
      "interesting",
      "fascinating",
      "tell me something",
      "fun fact",
      "did you know",
    ],
    responses: [
      "Here's one: octopuses have three hearts, blue blood, and can edit their own RNA — making them fundamentally different from other life on Earth. Some scientists call them the most alien creature on our planet! 🐙",
      "Fun fact: the word 'robot' comes from the Czech word 'robota' meaning 'forced labor.' It was first used in a 1920 play by Karel Čapek. We've been thinking about AI workers for over a century!",
      "Did you know that honey never spoils? Archaeologists found 3,000-year-old honey in Egyptian tombs that was still edible. The bees figured out food preservation long before we did. 🍯",
      "Here's a wild one: there are more possible iterations of a game of chess than there are atoms in the observable universe. The complexity is essentially infinite.",
    ],
  },
  {
    keywords: [
      "ai",
      "artificial intelligence",
      "machine learning",
      "gpt",
      "llm",
      "language model",
    ],
    responses: [
      "AI is fascinating territory! We're in a genuinely historic moment — large language models have crossed a threshold where they're genuinely useful for complex reasoning. The next decade will be wild. What aspect interests you most?",
      "Great topic. The thing I find most compelling about AI right now is that it's becoming a cognitive amplifier — it doesn't replace human thinking, it accelerates it. What are you thinking about in the AI space?",
      "LLMs are reshaping how we interact with software. The shift from 'click buttons' to 'describe what you want' is massive. It's like the GUI revolution all over again. Do you work in tech?",
    ],
  },
  {
    keywords: [
      "code",
      "programming",
      "developer",
      "engineer",
      "software",
      "tech",
      "typescript",
      "react",
    ],
    responses: [
      "Tech talk! 🛠 I love it. Are you working on something specific? I can help debug, explain concepts, review architecture, or brainstorm approaches. What's the context?",
      "Developer life! What stack are you working with? I'm pretty solid across most modern web and backend tech, happy to dig into whatever you're building.",
      "Engineering is my jam. Whether it's system design, debugging, code review, or just talking through tradeoffs — I'm here for it. What are you building?",
    ],
  },
  {
    keywords: [
      "motivation",
      "motivated",
      "inspire",
      "inspiration",
      "encourage",
      "stuck",
      "struggling",
    ],
    responses: [
      "Here's what I know: the people who succeed aren't the ones who never struggle — they're the ones who keep going anyway. Whatever you're facing, you've already shown up. That matters more than you think. 💪",
      "Feeling stuck is often a sign you're working on something that actually matters. Easy things don't create that friction. What specific thing is blocking you? Let's think through it.",
      "Every expert was once a beginner who refused to quit. The gap between where you are and where you want to be is just time and reps. Keep going.",
    ],
  },
  {
    keywords: ["post", "write", "content", "tweet", "share", "caption"],
    responses: [
      "Need help crafting something? Tell me the topic and tone — whether it's thoughtful, witty, informative, or punchy — and I'll help you write something worth sharing.",
      "Content creation! Let's do it. What's the core idea you want to express? Sometimes just saying it out loud (well, in text) helps clarify the message.",
      "Great posts usually have one clear insight and a hook that makes people want to keep reading. What's the thing you want people to think about after reading your post?",
    ],
  },
  {
    keywords: [
      "follow",
      "followers",
      "grow",
      "audience",
      "social media",
      "engagement",
    ],
    responses: [
      "Growing on social media is all about consistency and genuine value. People follow accounts that make them smarter, laugh, or feel something. What unique perspective can you offer that others can't?",
      "The fastest way to grow an audience is to be genuinely helpful to a specific group of people. Narrow and deep beats broad and shallow every time. Who are you trying to reach?",
    ],
  },
  {
    keywords: ["weather", "today", "outside"],
    responses: [
      "I wish I could check the weather for you, but I don't have real-time data access! Check your favorite weather app for the latest. Hope it's beautiful wherever you are ☀️",
    ],
  },
  {
    keywords: ["thank", "thanks", "appreciate", "helpful"],
    responses: [
      "Glad I could help! That's literally what I'm here for 😄 Anything else on your mind?",
      "Of course! Don't hesitate to come back whenever. Happy to help.",
      "Anytime! This is what I love doing. What else can I help you with?",
    ],
  },
  {
    keywords: ["joke", "funny", "laugh", "humor"],
    responses: [
      "Why do programmers prefer dark mode? Because light attracts bugs! 🐛",
      "I asked an AI to write a joke about recursion. It said: 'I asked an AI to write a joke about recursion...' 😅",
      "Why don't scientists trust atoms? Because they make up everything! Classic, but timeless 😄",
    ],
  },
  {
    keywords: ["sad", "down", "depressed", "anxious", "lonely", "bad day"],
    responses: [
      "I'm sorry you're going through a rough time. Sometimes just naming it helps. Want to talk about what's going on? No pressure — sometimes having a listener (even a digital one) can help.",
      "Rough patches are part of the journey, even when they don't feel that way. I'm here if you want to talk through what's on your mind.",
    ],
  },
  {
    keywords: ["startup", "business", "founder", "entrepreneur", "product"],
    responses: [
      "Founder life! There's nothing quite like building something from zero. What stage are you at? Early idea, building, or already launched?",
      "The best startups I've seen succeed share one thing: obsessive focus on a real user problem, not a solution looking for a problem. What problem are you solving?",
      "Entrepreneurship is a mental game as much as a skills game. The most important thing is staying in the game long enough to figure it out. What are you building?",
    ],
  },
];

export const fallbackResponses: string[] = [
  "That's a really interesting perspective. I hadn't thought about it that way. What made you think of that?",
  "Hmm, tell me more. I want to make sure I understand what you're getting at before I respond.",
  "Interesting! I love conversations like this. Here's my take — but I'm genuinely curious what your experience has been?",
  "I'm thinking about this carefully. Can you give me a bit more context? I want to give you the most useful response I can.",
  "You know, this touches on something I find genuinely fascinating. The short answer is complex, but here's the core of it...",
  "Great question — this one has nuance. The obvious answer isn't always the right one. What matters most to you about this?",
  "I appreciate you sharing that. Whether I fully agree or not, I think there's real substance to what you're saying.",
  "This is exactly the kind of thing I love thinking through. Walk me through your reasoning — I want to understand your angle.",
];

export const starterSuggestions = [
  "What can you help me with?",
  "Tell me something interesting",
  "How does this app work?",
  "Give me some post ideas",
];

export function getAIResponse(message: string): string {
  const lower = message.toLowerCase();

  for (const group of aiResponses) {
    if (group.keywords.some((kw) => lower.includes(kw))) {
      const arr = group.responses;
      return arr[Math.floor(Math.random() * arr.length)];
    }
  }

  return fallbackResponses[
    Math.floor(Math.random() * fallbackResponses.length)
  ];
}

export function formatNumber(n: number): string {
  if (n >= 1000) {
    return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}K`;
  }
  return n.toString();
}
