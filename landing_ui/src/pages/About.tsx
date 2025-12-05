import { Users, Target, Heart, Globe, Award, TrendingUp, CheckCircle } from 'lucide-react';
import Card from '@/components/ui/card';
import Button from '@/components/ui/Button';

export default function About() {
  const teamMembers = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Founder & CEO',
      bio: 'Neuroscientist with 10+ years in mindfulness research',
      avatar: 'SJ',
      expertise: ['Neuroscience', 'Mindfulness', 'Research']
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      bio: 'AI/ML expert focused on mental health applications',
      avatar: 'MC',
      expertise: ['AI/ML', 'Technology', 'Product Development']
    },
    {
      name: 'Priya Patel',
      role: 'Head of Wellness',
      bio: 'Certified mindfulness coach and meditation teacher',
      avatar: 'PP',
      expertise: ['Wellness', 'Coaching', 'Meditation']
    },
    {
      name: 'David Kim',
      role: 'Lead Developer',
      bio: 'Full-stack developer passionate about health tech',
      avatar: 'DK',
      expertise: ['Development', 'UX/UI', 'Accessibility']
    }
  ];

  const milestones = [
    { year: '2020', event: 'Company Founded', description: 'Started with a vision to democratize mental wellness' },
    { year: '2021', event: 'AI Research Begins', description: 'Started developing proprietary AI algorithms' },
    { year: '2022', event: 'Beta Launch', description: 'First 1000 users join our beta program' },
    { year: '2023', event: 'Series A Funding', description: 'Raised $5M to expand our platform' },
    { year: '2024', event: 'Global Launch', description: 'Expanded to 50+ countries worldwide' }
  ];

  const values = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Compassion First',
      description: 'We prioritize empathy and understanding in everything we do'
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: 'Science-Backed',
      description: 'All our methods are grounded in scientific research'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Community Driven',
      description: 'We listen to and grow with our user community'
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: 'Global Impact',
      description: 'Making mental wellness accessible to everyone, everywhere'
    }
  ];

  const stats = [
    { label: 'Active Users', value: '50,000+', icon: <Users className="h-6 w-6" /> },
    { label: 'Countries', value: '50+', icon: <Globe className="h-6 w-6" /> },
    { label: 'Meditation Sessions', value: '2M+', icon: <Award className="h-6 w-6" /> },
    { label: 'Average Rating', value: '4.8/5', icon: <TrendingUp className="h-6 w-6" /> }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-16 md:py-24">
        <div className="container-responsive section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Our Mission: Mental Wellness for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
                Everyone
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              We're on a mission to make mental wellness accessible, effective, and engaging through
              technology and compassion.
            </p>
            <Button size="lg" className="group">
              Join Our Mission
              <CheckCircle className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-50">
        <div className="container-responsive section-padding">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-600 rounded-xl mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24">
        <div className="container-responsive section-padding">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">Our Story</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-6">
                MindfulSpace was born from a simple observation: while the importance of mental health
                is increasingly recognized, accessing effective, personalized, and engaging mental
                wellness tools remains a challenge for many.
              </p>
              <p className="text-gray-600 mb-6">
                Our founder, Dr. Sarah Johnson, combined her neuroscience background with cutting-edge
                AI technology to create a platform that adapts to each individual's unique needs.
                What started as a research project has grown into a global platform helping thousands
                find peace, focus, and resilience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="container-responsive section-padding">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl mb-6 mx-auto">
                  <div className="text-white">{value.icon}</div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24">
        <div className="container-responsive section-padding">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <Card key={member.name} className="text-center hover:shadow-lg transition-shadow">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                  {member.avatar}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 mb-4 text-sm">{member.bio}</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {member.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 bg-primary-50 text-primary-700 rounded-md text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="container-responsive section-padding">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Our Journey</h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-primary-200"></div>

              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  {/* Content */}
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12'}`}>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                      <div className="text-sm font-semibold text-primary-600 mb-2">{milestone.year}</div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{milestone.event}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-500 rounded-full border-4 border-white shadow"></div>

                  {/* Empty spacer */}
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary-500 to-secondary-500">
        <div className="container-responsive section-padding">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Us on Our Mission</h2>
            <p className="text-xl mb-8 opacity-90">
              Whether you're looking to improve your mental wellness or want to help others do the same,
              there's a place for you in our community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
                Download App
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                View Careers
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}