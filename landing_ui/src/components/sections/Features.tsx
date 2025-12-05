import {
  Brain, Heart, Moon, TrendingUp, Users, Zap,
  Lock, Bell, Download, Share2, BarChart, Target
} from 'lucide-react';
import Card from '../ui/card';
import Button from '@/components/ui/Button';

export default function Features() {
  const features = [
    {
      icon: <Brain className="h-8 w-8" />,
      title: 'AI-Powered Meditation',
      description: 'Personalized meditation sessions that adapt to your mood and progress.',
      details: [
        'Real-time mood detection',
        'Adaptive session length',
        'Personalized recommendations',
        'Progress-based adjustments'
      ],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Mood Tracking',
      description: 'Comprehensive emotional wellbeing tracking with actionable insights.',
      details: [
        'Daily mood logging',
        'Emotional pattern analysis',
        'Customizable tracking',
        'Exportable reports'
      ],
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: <Moon className="h-8 w-8" />,
      title: 'Sleep Optimization',
      description: 'Gentle sleep routines and sounds to improve your sleep quality.',
      details: [
        'Sleep sound library',
        'Bedtime reminders',
        'Sleep quality tracking',
        'Wake-up routines'
      ],
      color: 'from-purple-500 to-indigo-500'
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: 'Progress Analytics',
      description: 'Visualize your mindfulness journey with detailed analytics.',
      details: [
        'Progress dashboards',
        'Achievement tracking',
        'Goal setting',
        'Milestone rewards'
      ],
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Community Support',
      description: 'Connect with like-minded individuals in our supportive community.',
      details: [
        'Group meditations',
        'Community forums',
        'Expert sessions',
        'Support groups'
      ],
      color: 'from-orange-500 to-amber-500'
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Quick Sessions',
      description: 'Short, effective sessions designed for busy schedules.',
      details: [
        '5-minute meditations',
        'On-the-go exercises',
        'Focus boosters',
        'Stress relievers'
      ],
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  const additionalFeatures = [
    {
      icon: <Lock className="h-6 w-6" />,
      title: 'Privacy First',
      description: 'Your data is encrypted and never shared with third parties.'
    },
    {
      icon: <Bell className="h-6 w-6" />,
      title: 'Smart Reminders',
      description: 'Intelligent notifications that adapt to your schedule.'
    },
    {
      icon: <Download className="h-6 w-6" />,
      title: 'Offline Access',
      description: 'Download sessions for use without internet connection.'
    },
    {
      icon: <Share2 className="h-6 w-6" />,
      title: 'Progress Sharing',
      description: 'Share your achievements with friends and family.'
    },
    {
      icon: <BarChart className="h-6 w-6" />,
      title: 'Advanced Analytics',
      description: 'Deep insights into your mindfulness journey.'
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: 'Goal Setting',
      description: 'Set and track personal wellness goals.'
    }
  ];

  const platforms = [
    { name: 'iOS', icon: '📱', description: 'Optimized for iPhone and iPad' },
    { name: 'Android', icon: '🤖', description: 'Available on Google Play Store' },
    { name: 'Web', icon: '🌐', description: 'Access from any browser' },
    { name: 'Wearables', icon: '⌚', description: 'Apple Watch & Wear OS support' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-16 md:py-24">
        <div className="container-responsive section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Everything You Need for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
                Mental Wellness
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Discover features designed to support your mindfulness journey, backed by science and
              powered by cutting-edge technology.
            </p>
            <Button size="lg" className="group">
              Start Free Trial
              <Zap className="ml-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-16">
        <div className="container-responsive section-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${feature.color} w-fit mb-4`}>
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 mb-6">{feature.description}</p>
                <ul className="space-y-2 mb-6">
                  {feature.details.map((detail, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-3"></div>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="ghost" className="w-full justify-center">
                  Learn More
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-16 bg-white">
        <div className="container-responsive section-padding">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            And So Much More
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex-shrink-0 w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Support */}
      <section className="py-16 bg-gray-50">
        <div className="container-responsive section-padding">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Available Everywhere
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {platforms.map((platform) => (
              <Card key={platform.name} className="text-center">
                <div className="text-4xl mb-4">{platform.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{platform.name}</h3>
                <p className="text-gray-600">{platform.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16">
        <div className="container-responsive section-padding">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Compare Plans
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-4 px-6 font-bold text-gray-900">Feature</th>
                  <th className="text-center py-4 px-6 font-bold text-gray-900">Free</th>
                  <th className="text-center py-4 px-6 font-bold text-gray-900 bg-primary-50">Pro</th>
                  <th className="text-center py-4 px-6 font-bold text-gray-900">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['AI Meditation Sessions', '10/month', 'Unlimited', 'Unlimited'],
                  ['Mood Tracking', '✓', '✓', '✓'],
                  ['Sleep Optimization', 'Basic', 'Advanced', 'Advanced'],
                  ['Progress Analytics', 'Basic', 'Advanced', 'Advanced'],
                  ['Community Access', '✓', '✓', '✓'],
                  ['Offline Access', 'Limited', 'Unlimited', 'Unlimited'],
                  ['Priority Support', '', '✓', '✓'],
                  ['Custom Content', '', '', '✓'],
                  ['Team Management', '', '', '✓'],
                  ['API Access', '', '', '✓']
                ].map(([feature, free, pro, enterprise], index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-6 text-gray-700">{feature}</td>
                    <td className="py-4 px-6 text-center text-gray-600">{free}</td>
                    <td className="py-4 px-6 text-center text-gray-600 bg-primary-50">{pro}</td>
                    <td className="py-4 px-6 text-center text-gray-600">{enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-primary-500 to-secondary-500">
        <div className="container-responsive section-padding">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Mental Wellness?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of users who have found peace and focus with MindfulSpace.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
                Start Free Trial
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}