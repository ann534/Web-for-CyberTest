import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Loading from '../components/Loading'
import Search from '../components/Search'
import './Blog.css'

function Blog() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [filteredPosts, setFilteredPosts] = useState([])

  const blogPosts = [
    {
      id: 1,
      title: "Getting Started with React 18: New Features and Improvements",
      excerpt: "Explore the latest features in React 18 including concurrent rendering, automatic batching, and Suspense improvements.",
      content: "React 18 brings many exciting features...",
      author: "John Doe",
      date: "2024-12-01",
      category: "React",
      tags: ["React", "JavaScript", "Frontend"],
      image: "📚",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Building Responsive Web Applications with CSS Grid and Flexbox",
      excerpt: "Learn how to create modern, responsive layouts using CSS Grid and Flexbox with practical examples and best practices.",
      content: "Modern web development requires...",
      author: "Jane Smith",
      date: "2024-11-28",
      category: "CSS",
      tags: ["CSS", "Responsive Design", "Layout"],
      image: "🎨",
      readTime: "7 min read"
    },
    {
      id: 3,
      title: "State Management in React: Context API vs Redux vs Zustand",
      excerpt: "Compare different state management solutions and learn when to use each approach in your React applications.",
      content: "State management is crucial...",
      author: "Mike Johnson",
      date: "2024-11-25",
      category: "React",
      tags: ["React", "State Management", "Redux"],
      image: "⚛️",
      readTime: "10 min read"
    },
    {
      id: 4,
      title: "Optimizing Web Performance: Core Web Vitals and Best Practices",
      excerpt: "Improve your website's performance with Core Web Vitals optimization techniques and modern performance strategies.",
      content: "Web performance optimization...",
      author: "Sarah Wilson",
      date: "2024-11-22",
      category: "Performance",
      tags: ["Performance", "SEO", "Web Vitals"],
      image: "⚡",
      readTime: "8 min read"
    },
    {
      id: 5,
      title: "Modern JavaScript ES2024: New Features and Syntax",
      excerpt: "Discover the latest JavaScript features including decorators, pipeline operator, and temporal API.",
      content: "JavaScript continues to evolve...",
      author: "David Chen",
      date: "2024-11-20",
      category: "JavaScript",
      tags: ["JavaScript", "ES2024", "Modern JS"],
      image: "🚀",
      readTime: "6 min read"
    },
    {
      id: 6,
      title: "Accessibility in Modern Web Development",
      excerpt: "Create inclusive web experiences by implementing accessibility best practices and WCAG guidelines.",
      content: "Web accessibility is essential...",
      author: "Emily Rodriguez",
      date: "2024-11-18",
      category: "Accessibility",
      tags: ["Accessibility", "WCAG", "Inclusive Design"],
      image: "♿",
      readTime: "9 min read"
    }
  ]

  const categories = ['all', 'React', 'JavaScript', 'CSS', 'Performance', 'Accessibility']
  const searchSuggestions = [
    'React hooks',
    'CSS Grid',
    'JavaScript ES6',
    'Web performance',
    'Accessibility',
    'State management',
    'Responsive design',
    'Modern JavaScript'
  ]

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setPosts(blogPosts)
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    let filtered = posts

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(post => post.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(post => 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    }

    setFilteredPosts(filtered)
  }, [posts, selectedCategory, searchQuery])

  const handleSearch = (query) => {
    setSearchQuery(query)
  }

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }

  if (loading) {
    return <Loading text="Loading blog posts..." fullScreen />
  }

  return (
    <div className="blog">
      <SEO 
        title="Blog - React Website Development Insights"
        description="Stay updated with the latest trends in React development, web design, and modern JavaScript. Expert insights and tutorials."
        keywords="React blog, web development tutorials, JavaScript guides, frontend development"
      />
      
      {/* Hero Section */}
      <section className="blog-hero">
        <div className="container">
          <h1>Our Blog</h1>
          <p>Insights, tutorials, and thoughts on modern web development</p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="blog-controls">
        <div className="container">
          <div className="controls-grid">
            <div className="search-container">
              <Search 
                onSearch={handleSearch}
                placeholder="Search articles..."
                suggestions={searchSuggestions}
              />
            </div>
            
            <div className="category-filters">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                >
                  {category === 'all' ? 'All Posts' : category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="blog-posts">
        <div className="container">
          {filteredPosts.length === 0 ? (
            <div className="no-posts">
              <div className="no-posts-icon">📝</div>
              <h3>No posts found</h3>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <div className="posts-grid">
              {filteredPosts.map(post => (
                <article key={post.id} className="blog-card">
                  <div className="blog-card-header">
                    <div className="post-image">{post.image}</div>
                    <div className="post-meta">
                      <span className="post-category">{post.category}</span>
                      <span className="post-read-time">{post.readTime}</span>
                    </div>
                  </div>
                  
                  <div className="blog-card-content">
                    <h3 className="post-title">
                      <Link to={`/blog/${post.id}`}>{post.title}</Link>
                    </h3>
                    <p className="post-excerpt">{post.excerpt}</p>
                    
                    <div className="post-tags">
                      {post.tags.map(tag => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="blog-card-footer">
                    <div className="author-info">
                      <span className="author">By {post.author}</span>
                      <span className="post-date">{formatDate(post.date)}</span>
                    </div>
                    <Link to={`/blog/${post.id}`} className="read-more">
                      Read More →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <h2>Stay Updated</h2>
            <p>Subscribe to our newsletter for the latest web development insights</p>
            <form className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter your email address"
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Blog