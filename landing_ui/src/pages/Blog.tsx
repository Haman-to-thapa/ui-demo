import { Calendar, User, Clock, ArrowRight, Search, Tag } from 'lucide-react';
import Card from '@/components/ui/card';
import Button from '@/components/ui/Button';
import type { BlogPost } from '@/types/blog';


export default function Blog() {
  // Mock blog data
  const blogPosts: BlogPost[] = [
    {
      id: '1',
      title: 'The Science Behind Mindfulness Meditation',
      excerpt: 'Explore the neuroscience behind mindfulness and how it rewires your brain for better mental health.',
      content: 'Full article content...',
      author: 'Dr. Sarah Johnson',
      publishDate: '2024-01-15',
      readTime: '5 min',
      category: 'Science',
      tags: ['mindfulness', 'neuroscience', 'meditation'],
      featuredImage: '/images/blog/science-mindfulness.jpg',
      slug: 'science-behind-mindfulness-meditation'
    },
    {
      id: '2',
      title: '5 Simple Mindfulness Exercises for Busy Professionals',
      excerpt: 'Quick and effective mindfulness practices you can incorporate into your busy workday.',
      content: 'Full article content...',
      author: 'Michael Chen',
      publishDate: '2024-01-10',
      readTime: '4 min',
      category: 'Lifestyle',
      tags: ['exercises', 'workplace', 'productivity'],
      featuredImage: '/images/blog/busy-professionals.jpg',
      slug: 'mindfulness-exercises-for-busy-professionals'
    },
    {
      id: '3',
      title: 'How AI is Revolutionizing Mental Wellness',
      excerpt: 'Discover how artificial intelligence is transforming the way we approach mental health and wellbeing.',
      content: 'Full article content...',
      author: 'Priya Patel',
      publishDate: '2024-01-05',
      readTime: '7 min',
      category: 'Technology',
      tags: ['AI', 'technology', 'innovation'],
      featuredImage: '/images/blog/ai-mental-health.jpg',
      slug: 'ai-revolutionizing-mental-wellness'
    },
    {
      id: '4',
      title: 'Building a Consistent Meditation Practice',
      excerpt: 'Practical tips and strategies to help you establish and maintain a regular meditation routine.',
      content: 'Full article content...',
      author: 'David Kim',
      publishDate: '2023-12-28',
      readTime: '6 min',
      category: 'Practice',
      tags: ['routine', 'habits', 'consistency'],
      featuredImage: '/images/blog/consistent-practice.jpg',
      slug: 'building-consistent-meditation-practice'
    },
    {
      id: '5',
      title: 'The Connection Between Sleep and Mental Health',
      excerpt: 'Understanding how sleep quality affects your mental wellbeing and mindfulness practice.',
      content: 'Full article content...',
      author: 'Dr. Lisa Wang',
      publishDate: '2023-12-20',
      readTime: '8 min',
      category: 'Health',
      tags: ['sleep', 'health', 'wellness'],
      featuredImage: '/images/blog/sleep-mental-health.jpg',
      slug: 'connection-between-sleep-and-mental-health'
    },
    {
      id: '6',
      title: 'Mindful Eating: A Path to Better Health',
      excerpt: 'Learn how practicing mindfulness during meals can improve your relationship with food and overall health.',
      content: 'Full article content...',
      author: 'Emma Rodriguez',
      publishDate: '2023-12-15',
      readTime: '5 min',
      category: 'Nutrition',
      tags: ['eating', 'nutrition', 'habits'],
      featuredImage: '/images/blog/mindful-eating.jpg',
      slug: 'mindful-eating-path-to-better-health'
    }
  ];

  const categories = ['All', 'Science', 'Lifestyle', 'Technology', 'Practice', 'Health', 'Nutrition'];
  const popularTags = ['mindfulness', 'meditation', 'AI', 'wellness', 'sleep', 'productivity', 'habits'];

  const handleSearch = (e: React.FormEvent): void => {
    e.preventDefault();
    console.log('Search submitted');
  };

  const handleCategoryFilter = (category: string): void => {
    console.log(`Filter by category: ${category}`);
  };

  const handleTagClick = (tag: string): void => {
    console.log(`Filter by tag: ${tag}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-16 md:py-24">
        <div className="container-responsive section-padding">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Mindful<span className="text-primary-600">Blog</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Insights, research, and stories about mindfulness, mental wellness, and personal growth.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="search"
                  placeholder="Search articles..."
                  className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  aria-label="Search blog articles"
                />
                <Button type="submit" className="absolute right-2 top-1/2 transform -translate-y-1/2">
                  Search
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <div className="container-responsive section-padding py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="lg:w-2/3">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Latest Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {blogPosts.map((post) => (
                  <article key={post.id} className="group">
                    <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                      {/* Featured Image Placeholder */}
                      <div className="aspect-video bg-gradient-to-br from-primary-100 to-secondary-100 rounded-lg mb-4 flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-12 h-12 mx-auto bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mb-2">
                            <Tag className="h-6 w-6 text-white" />
                          </div>
                          <p className="text-gray-600 text-sm">Featured Image</p>
                        </div>
                      </div>

                      {/* Category Badge */}
                      <div className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-3">
                        {post.category}
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                        {post.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-gray-600 mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>

                      {/* Meta Information */}
                      <div className="flex items-center text-sm text-gray-500 mb-4">
                        <div className="flex items-center mr-4">
                          <User className="h-4 w-4 mr-1" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center mr-4">
                          <Calendar className="h-4 w-4 mr-1" />
                          <span>{post.publishDate}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>{post.readTime} read</span>
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.slice(0, 3).map((tag: any) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs cursor-pointer hover:bg-gray-200 transition-colors"
                            onClick={() => handleTagClick(tag)}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      {/* Read More Button */}
                      <Button
                        variant="ghost"
                        className="w-full justify-center group-hover:text-primary-600"
                        onClick={() => console.log(`Navigate to ${post.slug}`)}
                      >
                        Read More
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Card>
                  </article>
                ))}
              </div>
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center space-x-2">
              <Button variant="outline" size="sm" disabled>
                Previous
              </Button>
              <Button variant="primary" size="sm">
                1
              </Button>
              <Button variant="outline" size="sm">
                2
              </Button>
              <Button variant="outline" size="sm">
                3
              </Button>
              <span className="px-2">...</span>
              <Button variant="outline" size="sm">
                10
              </Button>
              <Button variant="outline" size="sm">
                Next
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3">
            <Card className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleCategoryFilter(category)}
                    className="block w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 text-gray-700 hover:text-primary-600 transition-colors"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </Card>

            <Card className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Popular Tags</h3>
              <div className="flex flex-wrap gap-2">
                {popularTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => handleTagClick(tag)}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Subscribe</h3>
              <p className="text-gray-600 mb-4">
                Get the latest articles and mindfulness tips delivered to your inbox.
              </p>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  aria-label="Email for newsletter subscription"
                />
                <Button type="submit" className="w-full">
                  Subscribe
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}