import { FaCalendar, FaUser, FaArrowRight } from 'react-icons/fa';
import { useState } from 'react';

function BlogPage({ setPage }) {
  const [selectedPost, setSelectedPost] = useState(null);

  const blogPosts = [
    {
      id: 1,
      title: '10 Tips for Effective Online Learning',
      excerpt: 'Discover the best practices to maximize your online learning experience and achieve your educational goals.',
      date: 'Feb 15, 2024',
      author: 'Sarah Johnson',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800',
      category: 'Learning Tips',
      content: `Online learning has revolutionized education, making it more accessible than ever. Here are 10 essential tips to help you succeed:

1. Create a dedicated study space free from distractions
2. Set a consistent schedule and stick to it
3. Take regular breaks to maintain focus
4. Engage actively with course materials
5. Join online study groups and forums
6. Take notes by hand for better retention
7. Set specific, measurable goals
8. Use productivity tools and apps
9. Stay connected with instructors
10. Practice self-care and maintain work-life balance

Remember, consistency is key to success in online learning!`
    },
    {
      id: 2,
      title: 'The Future of Education Technology',
      excerpt: 'Explore how AI and machine learning are transforming the way we learn and teach in the digital age.',
      date: 'Feb 12, 2024',
      author: 'Michael Chen',
      image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800',
      category: 'Technology',
      content: `The education landscape is rapidly evolving with cutting-edge technology. AI-powered learning platforms are personalizing education like never before.

Key trends shaping the future:
- Adaptive learning systems that adjust to individual pace
- Virtual and augmented reality for immersive experiences
- AI tutors providing 24/7 support
- Blockchain for credential verification
- Gamification increasing engagement

These technologies are making education more accessible, engaging, and effective for learners worldwide.`
    },
    {
      id: 3,
      title: 'How to Stay Motivated While Learning',
      excerpt: 'Learn proven strategies to maintain your motivation and stay focused on your learning journey.',
      date: 'Feb 10, 2024',
      author: 'Emily Davis',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800',
      category: 'Motivation',
      content: `Staying motivated during your learning journey can be challenging. Here are proven strategies to keep you on track:

Set Clear Goals: Define what you want to achieve and break it into smaller milestones.

Celebrate Small Wins: Acknowledge your progress, no matter how small.

Find Your Why: Connect your learning to your personal or professional goals.

Create Accountability: Share your goals with friends or join study groups.

Mix It Up: Vary your learning methods to keep things interesting.

Remember, motivation comes and goes, but discipline and habits will carry you through!`
    },
    {
      id: 4,
      title: 'Top Programming Languages to Learn in 2024',
      excerpt: 'A comprehensive guide to the most in-demand programming languages and frameworks this year.',
      date: 'Feb 8, 2024',
      author: 'David Kumar',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',
      category: 'Programming',
      content: `The tech industry continues to evolve rapidly. Here are the top programming languages to focus on in 2024:

1. Python - AI, data science, and web development
2. JavaScript - Full-stack web development
3. TypeScript - Enterprise applications
4. Rust - Systems programming and performance
5. Go - Cloud services and microservices
6. Kotlin - Android development
7. Swift - iOS development

Choose based on your career goals and interests. Remember, learning programming fundamentals is more important than any specific language!`
    },
    {
      id: 5,
      title: 'Building a Successful Career in Tech',
      excerpt: 'Essential advice for aspiring tech professionals on building skills, networking, and landing your dream job.',
      date: 'Feb 5, 2024',
      author: 'Lisa Anderson',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
      category: 'Career',
      content: `Breaking into tech can seem daunting, but with the right approach, you can build a successful career:

Build a Strong Foundation: Master the fundamentals before jumping to advanced topics.

Create a Portfolio: Showcase your projects on GitHub and build a personal website.

Network Actively: Attend meetups, conferences, and engage on LinkedIn.

Contribute to Open Source: Gain real-world experience and visibility.

Never Stop Learning: Technology evolves rapidly - stay current with trends.

Develop Soft Skills: Communication and teamwork are just as important as technical skills.

Your journey is unique - focus on consistent progress rather than comparing yourself to others!`
    },
    {
      id: 6,
      title: 'The Benefits of Continuous Learning',
      excerpt: 'Why lifelong learning is crucial for personal growth and professional success in today\'s fast-paced world.',
      date: 'Feb 1, 2024',
      author: 'Robert Taylor',
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800',
      category: 'Personal Growth',
      content: `In today's rapidly changing world, continuous learning is no longer optional - it's essential.

Benefits of Lifelong Learning:

Career Advancement: Stay relevant and competitive in your field
Mental Agility: Keep your mind sharp and adaptable
Personal Fulfillment: Discover new passions and interests
Increased Confidence: Master new skills and overcome challenges
Better Problem-Solving: Develop diverse perspectives and approaches
Networking Opportunities: Connect with like-minded learners

The best time to start learning something new is now. What will you learn today?`
    }
  ];

  if (selectedPost) {
    const post = blogPosts.find(p => p.id === selectedPost);
    return (
      <div className="blog-page">
        <div className="blog-detail-hero" style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${post.image})` }}>
          <div className="container">
            <span className="blog-category">{post.category}</span>
            <h1>{post.title}</h1>
            <div className="blog-meta">
              <span><FaCalendar /> {post.date}</span>
              <span><FaUser /> {post.author}</span>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="blog-detail-content">
            <div className="blog-detail-text">
              {post.content.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <button className="btn" onClick={() => setSelectedPost(null)}>
              ← Back to Blog
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-page">
      <div className="blog-hero">
        <div className="container">
          <h1>Our Blog</h1>
          <p>Insights, tips, and stories to inspire your learning journey</p>
        </div>
      </div>

      <div className="container">
        <div className="blog-grid">
          {blogPosts.map(post => (
            <article key={post.id} className="blog-card">
              <div className="blog-image" style={{ backgroundImage: `url(${post.image})` }}>
                <span className="blog-category">{post.category}</span>
              </div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span><FaCalendar /> {post.date}</span>
                  <span><FaUser /> {post.author}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <button className="blog-read-more" onClick={() => setSelectedPost(post.id)}>
                  Read More <FaArrowRight />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BlogPage;
