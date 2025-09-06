// projects-data.js - Easy system for adding your projects
const projectsData = [
    {
        id: 'ai-game-engine',
        title: 'AI-Powered Game Engine',
        shortDescription: 'Revolutionary game engine that uses machine learning to generate dynamic content and adapt gameplay in real-time.',
        fullDescription: `This cutting-edge game engine represents the future of interactive entertainment. By integrating advanced machine learning algorithms, it creates truly dynamic gaming experiences that adapt to each player's style and preferences.

Key features include:
• Real-time content generation using neural networks
• Adaptive difficulty scaling based on player behavior
• Procedural narrative generation
• Dynamic audio mixing and soundtrack adaptation
• Cross-platform compatibility with advanced graphics rendering

The engine has been tested with over 50,000 hours of gameplay data and shows remarkable improvements in player engagement and retention rates.`,
        image: 'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        technologies: ['Python', 'TensorFlow', 'Unity', 'C#', 'HLSL', 'Neural Networks'],
        category: 'AI & Game Development',
        year: '2024',
        status: 'In Development',
        demoLink: '#',
        githubLink: '#',
        featured: true
    },
    {
        id: 'music-visualizer',
        title: 'Interactive Music Visualizer',
        shortDescription: 'Real-time audio visualization system that creates stunning visual displays synchronized to music.',
        fullDescription: `An immersive audiovisual experience platform that transforms music into dynamic, real-time visual art. This system analyzes audio frequency data and creates corresponding visual effects that react to rhythm, melody, and harmonic content.

Technical achievements:
• Real-time FFT analysis with 44.1kHz sampling
• Custom shader pipeline for fluid particle systems
• WebGL and Three.js integration for web deployment
• MIDI controller support for live performance
• VR/AR compatibility for immersive experiences
• Multi-format audio support (WAV, MP3, FLAC, OGG)

Used in live concerts and installations, reaching audiences of over 10,000 people.`,
        image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1571327073757-95991189e71d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        technologies: ['JavaScript', 'WebGL', 'Three.js', 'Web Audio API', 'GLSL', 'Node.js'],
        category: 'Music & Visualization',
        year: '2024',
        status: 'Completed',
        demoLink: '#',
        githubLink: '#',
        featured: true
    },
    {
        id: 'brand-identity-system',
        title: 'Brand Identity System',
        shortDescription: 'Complete visual identity design for tech startups, including logos, typography, and digital assets.',
        fullDescription: `A comprehensive brand identity system designed for modern tech companies. This project encompasses everything from logo design to complete digital brand guidelines, creating cohesive visual languages that resonate with target audiences.

Deliverables include:
• Logo design with multiple variations and applications
• Typography hierarchy and font pairing recommendations
• Color palette development with accessibility considerations
• Digital asset templates (social media, presentations, web)
• Brand guidelines documentation
• Marketing collateral design (business cards, letterheads, etc.)

This system has been implemented by 15+ startups and has contributed to successful funding rounds totaling over $5M.`,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1542744094-3a31f272c490?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        technologies: ['Adobe Creative Suite', 'Figma', 'Sketch', 'Typography', 'Color Theory'],
        category: 'Graphic Design',
        year: '2024',
        status: 'Completed',
        demoLink: '#',
        githubLink: '#',
        featured: true
    },
    {
        id: 'ai-chatbot',
        title: 'Conversational AI Assistant',
        shortDescription: 'Advanced chatbot with natural language processing and contextual understanding.',
        fullDescription: `A sophisticated conversational AI system built with state-of-the-art natural language processing capabilities. This assistant can understand context, maintain conversation history, and provide intelligent responses across multiple domains.`,
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        technologies: ['Python', 'OpenAI GPT', 'FastAPI', 'React', 'WebSocket'],
        category: 'AI & Machine Learning',
        year: '2024',
        status: 'Completed',
        demoLink: '#',
        githubLink: '#',
        featured: false
    },
    {
        id: 'portfolio-website',
        title: 'Portfolio Website Design',
        shortDescription: 'Modern, responsive portfolio website with advanced animations and interactions.',
        fullDescription: `A cutting-edge portfolio website featuring modern design principles, smooth animations, and responsive layouts. Built with performance and user experience as top priorities.`,
        image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
        category: 'Web Development',
        year: '2024',
        status: 'Completed',
        demoLink: '#',
        githubLink: '#',
        featured: false
    },
    {
        id: 'mobile-game',
        title: 'Mobile Puzzle Game',
        shortDescription: 'Addictive mobile puzzle game with innovative mechanics and beautiful art style.',
        fullDescription: `An innovative mobile puzzle game that combines traditional puzzle mechanics with modern game design principles. Features beautiful hand-drawn art and addictive gameplay.`,
        image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ],
        technologies: ['Unity', 'C#', 'Mobile Development', 'Game Design'],
        category: 'Game Development',
        year: '2023',
        status: 'Published',
        demoLink: '#',
        githubLink: '#',
        featured: false
    }
];

// Easy way to add new projects:
// Just copy the template below and fill in your information!

/*
TEMPLATE FOR NEW PROJECT:
{
    id: 'unique-project-id', // Use lowercase with hyphens
    title: 'Your Project Title',
    shortDescription: 'Brief description for cards and previews.',
    fullDescription: `Detailed description with multiple paragraphs.
    
    You can include:
    • Bullet points
    • Technical details
    • Results and impact
    • Any other relevant information`,
    image: 'URL to main project image',
    gallery: [
        'URL to image 1',
        'URL to image 2',
        'URL to image 3'
    ],
    technologies: ['Tech1', 'Tech2', 'Tech3'], // List of technologies used
    category: 'Project Category', // e.g., 'Web Development', 'AI', 'Design'
    year: '2024',
    status: 'Completed', // 'Completed', 'In Development', 'Published', etc.
    demoLink: 'URL to live demo or # if none',
    githubLink: 'URL to GitHub repo or # if none',
    featured: true // true for homepage, false for projects page only
}
*/
