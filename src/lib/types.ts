export interface Profile {
  id: string
  username: string
  avatar_url?: string
  bio?: string
  interests?: string[]
  created_at: string
}

export interface Post {
  id: string
  title: string
  content: string
  author_id: string
  author?: Profile
  likes: number
  comments: number
  created_at: string
}

export interface Idea {
  id: string
  title: string
  description: string
  problem: string
  solution: string
  sketch_url?: string
  author_id: string
  author?: Profile
  upvotes: number
  created_at: string
}

export interface IdeaComment {
  id: string
  idea_id: string
  content: string
  author_id: string
  author?: Profile
  parent_id?: string | null
  upvotes: number
  created_at: string
  attachment_url?: string
}

export interface Hackathon {
  id: string
  title: string
  description: string
  date: string
  theme?: string
  tags?: string[]
  url?: string
  participants: number
  joined?: boolean
  generated?: boolean
  organizer_id?: string
  timezone?: string
}

export interface Project {
  id: string
  title: string
  description: string
  tech: string[]
  author: string
  url?: string
  thumbnail_url?: string
  bom?: ProjectBomItem[]
  files?: ProjectFile[]
  build_steps?: string[]
  likes: number
  created_at: string
}

export interface ProjectBomItem {
  item: string
  quantity: string
  notes?: string
}

export interface ProjectFile {
  name: string
  url: string
  description?: string
  file_type?: string
}

export interface Channel {
  id: string
  name: string
  topic?: string
  category: string
  created_by: string
}

export interface Message {
  id: string
  channel_id: string
  content: string
  sender_id: string
  sender_email?: string
  sender_username?: string
  sender?: Profile
  created_at: string
  reply_to_id?: string | null
  reply_to_content?: string | null
  attachment_url?: string
  upvote_count?: number
}

export const mockPosts: Post[] = [
  {
    id: '1',
    title: 'Welcome to Silicon Circle!',
    content: 'Hey everyone! Welcome to our new tech community. This is a space for teens passionate about technology, coding, and innovation. Lets build something amazing together!',
    author_id: '1',
    likes: 42,
    comments: 12,
    created_at: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    title: 'New AI Tools Released - What Do You Think?',
    content: 'The latest AI developments are incredible! From better code completion to image generation, these tools are changing how we approach programming. Share your thoughts on the latest tech!',
    author_id: '2',
    likes: 38,
    comments: 24,
    created_at: '2024-01-14T15:30:00Z'
  },
  {
    id: '3',
    title: 'Hackathon Season is Here!',
    content: 'Several major hackathons are coming up this season. Great opportunities to build, learn, and potentially win prizes. Check out the hackathons section to join!',
    author_id: '1',
    likes: 56,
    comments: 18,
    created_at: '2024-01-13T09:00:00Z'
  }
]

export const mockHackathons: Hackathon[] = [
  {
    id: '1',
    title: 'Global Teen Hackathon 2024',
    description: 'A 48-hour hackathon for teens worldwide. Build something awesome with AI, sustainability, or education theme.',
    date: '2024-02-15',
    participants: 156,
    theme: 'innovation',
    tags: ['AI', 'sustainability', 'education']
  },
  {
    id: '2',
    title: 'Code for Climate',
    description: 'Environmental hackathon focused on climate solutions. Create apps that help with sustainability and conservation.',
    date: '2024-03-01',
    participants: 89,
    theme: 'environment',
    tags: ['climate', 'sustainability', 'conservation']
  },
  {
    id: '3',
    title: 'EduTech Challenge',
    description: 'Build tools to improve education accessibility. For all ages and subjects.',
    date: '2024-03-20',
    participants: 234,
    theme: 'education',
    tags: ['edtech', 'accessibility', 'learning']
  }
]

export const mockChannels: Channel[] = [
  { id: '1', name: 'general', topic: 'Chat about anything tech', category: 'Community', created_by: '1' },
  { id: '2', name: 'python', topic: 'Python programming discussions', category: 'Languages', created_by: '1' },
  { id: '3', name: 'web-dev', topic: 'Web development tips and help', category: 'Languages', created_by: '1' },
  { id: '4', name: 'ai-ml', topic: 'AI and Machine Learning', category: 'Topics', created_by: '1' },
  { id: '5', name: 'game-dev', topic: 'Game development and design', category: 'Topics', created_by: '1' },
  { id: '6', name: 'help', topic: 'Get help with your code', category: 'Support', created_by: '1' },
  { id: '7', name: 'projects', topic: 'Showcase your projects', category: 'Community', created_by: '1' }
]

export const mockMessages: Record<string, Message[]> = {
  '1': [
    { id: '1', channel_id: '1', content: 'Hey everyone! Welcome to Silicon Circle!', sender_id: '1', created_at: '2024-01-15T10:00:00Z' },
    { id: '2', channel_id: '1', content: 'Excited to be here! Just started learning Python.', sender_id: '2', created_at: '2024-01-15T10:05:00Z' },
    { id: '3', channel_id: '1', content: 'Nice! I can help you get started. What do you want to build?', sender_id: '1', created_at: '2024-01-15T10:10:00Z' },
  ]
}

export const mockProjects: Project[] = [
  {
    id: '1',
    title: 'Discord Bot for Study Groups',
    description: 'A Discord bot that helps organize study groups with reminders, quizzes, and progress tracking.',
    tech: ['Python', 'Discord.py', 'SQLite'],
    author: 'code_wizard',
    thumbnail_url: '/project-thumbnails/study-groups.svg',
    bom: [
      { item: 'Python 3', quantity: '1', notes: 'Free runtime' },
      { item: 'discord.py', quantity: '1 package', notes: 'Bot framework' },
      { item: 'SQLite', quantity: '1 database', notes: 'Included with Python' },
    ],
    files: [{ name: 'Study group bot build notes', url: '/project-build-files/study-groups.md', file_type: 'Guide' }],
    build_steps: ['Create a bot in the Discord developer portal and copy its token into a local environment variable.', 'Install Python and discord.py, then create a bot entry point.', 'Add commands for creating groups, scheduling reminders, and tracking check-ins.', 'Run locally, invite the bot to a test server, and keep the token private.'],
    likes: 42,
    created_at: '2024-01-10T10:00:00Z'
  },
  {
    id: '2',
    title: 'Personal Portfolio Website',
    description: 'My portfolio site built with Next.js and Tailwind. Features dark mode and smooth animations.',
    tech: ['Next.js', 'TypeScript', 'Tailwind'],
    author: 'web_dev_king',
    thumbnail_url: '/project-thumbnails/portfolio.svg',
    bom: [
      { item: 'Node.js', quantity: '1', notes: 'JavaScript runtime' },
      { item: 'Next.js', quantity: '1 app', notes: 'React framework' },
      { item: 'TypeScript', quantity: '1', notes: 'Optional type safety' },
    ],
    files: [{ name: 'Portfolio build notes', url: '/project-build-files/portfolio.md', file_type: 'Guide' }],
    build_steps: ['Sketch a simple home page, projects section, and contact section.', 'Create a Next.js app and build each section as a small reusable component.', 'Add project screenshots and links, then check the layout on mobile.', 'Deploy the finished site and share the public link.'],
    likes: 38,
    created_at: '2024-01-08T15:30:00Z'
  },
  {
    id: '3',
    title: 'AI Image Generator',
    description: 'Web app that generates images from text using stable diffusion. Has a gallery and sharing feature.',
    tech: ['Python', 'FastAPI', 'React'],
    author: 'ai_enthusiast',
    thumbnail_url: '/project-thumbnails/ai-generator.svg',
    bom: [
      { item: 'Python 3', quantity: '1', notes: 'API runtime' },
      { item: 'FastAPI', quantity: '1 package', notes: 'Image generation API' },
      { item: 'React', quantity: '1 app', notes: 'Web interface' },
      { item: 'Model provider or local model', quantity: '1', notes: 'Check provider terms and age requirements' },
    ],
    files: [{ name: 'AI image generator build notes', url: '/project-build-files/ai-generator.md', file_type: 'Guide' }],
    build_steps: ['Choose a model or provider and review its usage, privacy, and safety requirements.', 'Build an API endpoint that validates prompts and keeps any secret keys on the server.', 'Create a React screen for prompts, loading states, and generated results.', 'Add rate limits and clear content guidance before sharing the app.'],
    likes: 67,
    created_at: '2024-01-05T09:00:00Z'
  },
  {
    id: '4',
    title: 'Mobile Fitness Tracker',
    description: 'Track workouts, calories, and progress with this cross-platform mobile app.',
    tech: ['React Native', 'Firebase'],
    author: 'fitness_coder',
    thumbnail_url: '/project-thumbnails/fitness-tracker.svg',
    bom: [
      { item: 'Node.js', quantity: '1', notes: 'JavaScript runtime' },
      { item: 'React Native', quantity: '1 app', notes: 'Mobile app framework' },
      { item: 'Firebase', quantity: '1 project', notes: 'Optional cloud sync; configure access rules' },
    ],
    files: [{ name: 'Fitness tracker build notes', url: '/project-build-files/fitness-tracker.md', file_type: 'Guide' }],
    build_steps: ['Start with a local-only activity log and a few clear activity types.', 'Build a daily summary screen and a simple weekly progress view.', 'Ask before collecting or syncing any personal data; make data deletion easy.', 'Test accessibility, privacy settings, and small-screen layouts.'],
    likes: 29,
    created_at: '2024-01-03T12:00:00Z'
  },
  {
    id: '5',
    title: 'Browser-Based Game Engine',
    description: 'A simple 2D game engine that runs in the browser. Great for beginners learning game dev.',
    tech: ['JavaScript', 'HTML5 Canvas'],
    author: 'game_creator',
    thumbnail_url: '/project-thumbnails/game-engine.svg',
    bom: [
      { item: 'Modern web browser', quantity: '1', notes: 'For development and playtesting' },
      { item: 'JavaScript', quantity: '1', notes: 'Game logic' },
      { item: 'HTML Canvas', quantity: '1', notes: 'Built into the browser' },
    ],
    files: [{ name: 'Browser game engine build notes', url: '/project-build-files/game-engine.md', file_type: 'Guide' }],
    build_steps: ['Create a canvas and scale it to fit the browser window.', 'Add a game loop that updates state and redraws the scene.', 'Build keyboard input, collision checks, and a tiny playable level.', 'Test on different screen sizes and add a restart button.'],
    likes: 51,
    created_at: '2024-01-01T08:00:00Z'
  }
]

export const mockIdeas: Idea[] = [
  {
    id: '1',
    title: 'Collaborative Code Editor',
    description: 'Real-time collaborative code editor with video chat and voice commentary',
    problem: 'Remote teams struggle to pair program effectively. Existing solutions lack integrated communication features.',
    solution: 'Web-based Monaco editor with WebRTC video/audio, cursor tracking, and voice notes that can be left at specific code locations.',
    sketch_url: '/sketch-1.svg',
    author_id: '1',
    author: { id: '1', username: 'code_wizard', created_at: '2024-01-13T09:00:00Z' },
    upvotes: 42,
    created_at: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    title: 'AI-Powered Study Buddy',
    description: 'Personalized learning assistant that adapts to your study style',
    problem: 'Students waste time on ineffective study methods. One-size-fits-all approaches don\'t work for different learning styles.',
    solution: 'ML algorithm analyzes your learning patterns and generates custom quizzes, flashcards, and explanations tailored to how you learn best.',
    sketch_url: '/sketch-2.svg',
    author_id: '2',
    author: { id: '2', username: 'web_dev_king', created_at: '2024-01-12T10:00:00Z' },
    upvotes: 38,
    created_at: '2024-01-14T15:30:00Z'
  },
  {
    id: '3',
    title: 'Green Code Scanner',
    description: 'Tool that measures and suggests optimizations for code carbon footprint',
    problem: 'Developers don\'t consider environmental impact of inefficient code. No tools exist to measure code\'s energy consumption.',
    solution: 'Static analysis tool that estimates energy usage of algorithms and suggests optimizations, with gamification to encourage efficient code.',
    sketch_url: '/sketch-3.svg',
    author_id: '1',
    author: { id: '1', username: 'code_wizard', created_at: '2024-01-13T09:00:00Z' },
    upvotes: 56,
    created_at: '2024-01-13T09:00:00Z'
  },
  {
    id: '4',
    title: 'AR Debugging Assistant',
    description: 'Augmented reality overlay that visualizes code execution in 3D space',
    problem: 'Debugging complex systems is mentally taxing. Traditional debuggers show linear data that\'s hard to visualize.',
    solution: 'AR glasses or phone camera shows data structures and code flow as 3D objects you can walk around and interact with.',
    sketch_url: '/sketch-4.svg',
    author_id: '3',
    author: { id: '3', username: 'ai_enthusiast', created_at: '2024-01-11T14:00:00Z' },
    upvotes: 31,
    created_at: '2024-01-12T14:00:00Z'
  },
  {
    id: '5',
    title: 'Podcast to Blog Converter',
    description: 'AI that transforms technical podcasts into searchable, structured documentation',
    problem: 'Great technical content exists only in audio form, making it hard to reference or search later.',
    solution: 'Transcribe podcasts, extract key concepts, code snippets, and create markdown/blog posts with proper formatting and links.',
    sketch_url: '/sketch-5.svg',
    author_id: '2',
    author: { id: '2', username: 'web_dev_king', created_at: '2024-01-12T10:00:00Z' },
    upvotes: 45,
    created_at: '2024-01-11T11:30:00Z'
  },
  {
    id: '6',
    title: 'Open Source Resume Builder',
    description: 'Community-driven project that builds resumes from your GitHub activity',
    problem: 'Traditional resumes don\'t showcase actual coding ability. GitHub profiles are too raw for recruiters.',
    solution: 'Analyze commit history, PRs, projects, and automatically generate visually appealing resumes with skill metrics and project highlights.',
    sketch_url: '/sketch-6.svg',
    author_id: '1',
    author: { id: '1', username: 'code_wizard', created_at: '2024-01-13T09:00:00Z' },
    upvotes: 67,
    created_at: '2024-01-10T08:45:00Z'
  }
]

export const mockIdeaComments: Record<string, IdeaComment[]> = {
  '1': [
    {
      id: 'c1',
      idea_id: '1',
      content: 'This would be amazing for hackathons! Could you add shared terminals too?',
      author_id: '2',
      author: { id: '2', username: 'web_dev_king', created_at: '2024-01-14T10:00:00Z' },
      parent_id: null,
      upvotes: 12,
      created_at: '2024-01-15T11:00:00Z'
    },
    {
      id: 'c2',
      idea_id: '1',
      content: 'Shared terminals would be cool but security is tricky. Maybe use Docker containers per user?',
      author_id: '1',
      author: { id: '1', username: 'code_wizard', created_at: '2024-01-13T09:00:00Z' },
      parent_id: 'c1',
      upvotes: 8,
      created_at: '2024-01-15T11:30:00Z'
    },
    {
      id: 'c3',
      idea_id: '1',
      content: 'What about syntax highlighting for 20+ languages out of the box?',
      author_id: '3',
      author: { id: '3', username: 'ai_enthusiast', created_at: '2024-01-12T14:00:00Z' },
      parent_id: null,
      upvotes: 5,
      created_at: '2024-01-15T12:00:00Z'
    }
  ],
  '2': [
    {
      id: 'c4',
      idea_id: '2',
      content: 'How does it handle visual learners who need diagrams?',
      author_id: '1',
      author: { id: '1', username: 'code_wizard', created_at: '2024-01-13T09:00:00Z' },
      parent_id: null,
      upvotes: 15,
      created_at: '2024-01-14T16:00:00Z'
    }
  ]
}