export interface ComponentData {
  name: string;
  title: string;
  description: string;
  points: string[];
}

export interface LayerData {
  id: string;
  title: string;
  subtitle: string;
  color: 'magenta' | 'coolblue' | 'purple';
  depth: number;
  components: ComponentData[];
}

export const streamStackData: LayerData[] = [
  {
    id: 'infrastructure',
    title: 'Production Infrastructure',
    subtitle: 'The Foundation Layer',
    color: 'purple',
    depth: 0,
    components: [
      {
        name: 'Multistreaming (Restreaming)',
        title: 'Maximize Your Audience Footprint: Eliminate Platform Silos',
        description: 'Restreaming',
        points: [
          'Broadcast your fully branded show simultaneously to 30+ destinations (Twitch, YouTube, TikTok, LinkedIn, etc.).',
          'Achieve maximum viewer reach without creating separate streams for each network.',
          'Includes support for custom channels via SRT/RTMP to hit niche platforms.',
        ],
      },
      {
        name: 'Remote Guest Integration',
        title: 'Effortless Pro-Grade Interviews: Guests Join with a Click',
        description: 'Remote participants',
        points: [
          'Guests join instantly via a single URL—no software downloads or accounts needed.',
          'Seamlessly support up to 12 on-screen participants for dynamic panel discussions.',
          'Automatically records isolated audio and video tracks for simple professional post-production editing.',
        ],
      },
      {
        name: 'Automated Commission Contracts',
        title: 'Turn Partners into Audience Drivers: Financial Incentives that Grow Your Show',
        description: 'Revenue sharing',
        points: [
          'Instantly encode transparent revenue-share agreements for external partners like non-profits.',
          'Non-profits are incentivized with 15% revenue share on sales from their specific audience.',
          'Influencers earn $5 per new customer, securing long-term audience acquisition and promotion.',
        ],
      },
    ],
  },
  {
    id: 'dynamic',
    title: 'Dynamic & Functional Elements',
    subtitle: 'The Engine Layer',
    color: 'coolblue',
    depth: 1,
    components: [
      {
        name: 'Technical Core (Browser Source)',
        title: 'Unleash Real-Time Interactivity: The Dynamic Widget Engine',
        description: 'Browser Source',
        points: [
          'Hidden layer: An embedded web browser within the streaming software that renders all dynamic elements.',
          'This core translates real-time data into visual HTML/CSS/JavaScript overlays instantly.',
          'Ensures that alerts, chat boxes, and e-commerce widgets function seamlessly with minimal latency.',
        ],
      },
      {
        name: 'Chat/Q&A Boxes',
        title: 'One Conversation, Every Platform: Unify Your Audience',
        description: 'Unified chat',
        points: [
          'Consolidates real-time comments and questions from all streaming platforms into a single, unified stream.',
          'Displays the dynamic interaction directly on screen, validating viewers\' participation.',
          'Streamline moderation by viewing one scrollable feed instead of multiple siloed windows.',
        ],
      },
      {
        name: 'Interactive Alerts',
        title: 'Deepen Viewer Loyalty: Trigger Personalized Monetization Rewards',
        description: 'Dynamic notifications',
        points: [
          'Uses dynamic graphics and personalized sound effects instantly triggered by viewer actions (tips, follows, subscriptions).',
          'Customization is critical for brand recognition, turning a transaction into a memorable community moment.',
          'Provides instant, visible gratification, driving higher rates of repeated financial support.',
        ],
      },
      {
        name: 'Scripts & Chatbot Logic',
        title: 'Automate Engagement Growth: AI-Powered Show Control',
        description: 'Automation',
        points: [
          'The functional "Script" is provided by sophisticated chatbot systems and AI logic.',
          'Automatically generates interactive polls/quizzes based on real-time chat sentiment.',
          'Provides real-time feedback and challenges, boosting overall viewer engagement by up to 30%.',
        ],
      },
      {
        name: 'E-commerce Product Boxes',
        title: 'Sell Directly on Screen: Close Sales with Zero Friction',
        description: 'Live shopping',
        points: [
          'Specialized widget for Live Shopping Integration. The problem solved is massive cart abandonment when viewers leave the stream to shop.',
          'Displays shoppable items (e.g., from Shopify/Amazon) directly on the stream.',
          'Provides a functional, real-time product box overlay with a one-click purchase link.',
        ],
      },
    ],
  },
  {
    id: 'visual',
    title: 'Core Visual Layers',
    subtitle: 'The Branding Layer',
    color: 'magenta',
    depth: 2,
    components: [
      {
        name: 'Aesthetics (Color & Typography)',
        title: 'Establish Instant Authority: Built-in Brand Consistency',
        description: 'Color & Typography',
        points: [
          'Pre-set color palettes, custom fonts, and consistent animation styles are applied globally.',
          'Ensures brand identity is cohesive across every visual component, from alerts to lower thirds.',
          'Saves hours of manual coordination by codifying the aesthetic rules of the template.',
        ],
      },
      {
        name: 'Scene Collections',
        title: 'Professional Run-of-Show Control: Instantly Snap to Layout',
        description: 'Layout management',
        points: [
          'Pre-configured, full-screen layouts that manage the structure of your entire broadcast.',
          'Defines the foundational Run-of-Show Script structure (e.g., BRB, 4-person panel, solo screen).',
          'Allows producers to switch complex views instantly with a single button click.',
        ],
      },
      {
        name: 'Transitions',
        title: 'Seamless Production Flow: Eliminate Jittery Scene Changes',
        description: 'Stinger animations',
        points: [
          'Animated graphic sequences ("Stinger Transitions") used to mask scene changes.',
          'Facilitates a smooth, branded, and cinematic switch between different layouts and views.',
          'A high-end visual technique that significantly elevates perceived production value.',
        ],
      },
      {
        name: 'Lower Thirds',
        title: 'Crystal Clear Information: Context Without Clutter',
        description: 'Information banners',
        points: [
          'Informative banners permanently positioned in the bottom third of the screen.',
          'Used to display critical, transient details (speaker names, titles, event location).',
          'Fully integrated with the template\'s aesthetics for a clean, consistent look.',
        ],
      },
      {
        name: 'Overlays & Frames',
        title: 'Polish Every Frame: The Signature Look',
        description: 'Visual framing',
        points: [
          'Main graphical files (static or animated) that frame the video feed itself. The problem solved is that raw feeds look cheap and unpolished.',
          'Includes custom webcam frames (16:9, 4:3) and embedded watermarks/logos.',
          'This is the viewer\'s first impression of your stream\'s overall quality and brand.',
        ],
      },
    ],
  },
];

