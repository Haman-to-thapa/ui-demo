import { ArrowRight, CheckCircle, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FeatureItem {
  text: string;
}

export default function Hero() {
  const features: FeatureItem[] = [
    { text: 'Personalized meditation plans' },
    { text: 'AI mood tracking' },
    { text: 'Sleep optimization' },
    { text: 'Stress reduction exercises' }
  ];

  const handleDemoClick = (): void => {
    // Handle demo video play
    console.log('Playing demo video');
  };

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white"
      aria-label="Hero section"
    >
      {/* Background Pattern */}
      <div
        className="absolute inset-0 bg-grid-primary-500/[0.02] bg-[size:20px_20px]"
        aria-hidden="true"
      />

      <div className="container-responsive section-padding">
        <div className="flex flex-col lg:flex-row items-center justify-between py-12 md:py-24 gap-12 lg:gap-16">
          {/* Left Content */}
          <div className="lg:w-1/2 animate-slide-up">
            <div
              className="inline-flex items-center px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6"
              role="status"
            >
              <span
                className="w-2 h-2 bg-primary-500 rounded-full mr-2 animate-pulse"
                aria-hidden="true"
              ></span>
              Transform Your Mental Wellness
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Find Your Inner{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
                Peace
              </span>{' '}
              with AI-Powered Mindfulness
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl">
              MindfulSpace combines cutting-edge AI with proven mindfulness techniques to help you reduce stress,
              improve focus, and achieve mental clarity in just 10 minutes a day.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link
                to="/signup"
                className="btn-primary inline-flex items-center justify-center group"
                aria-label="Start free trial"
              >
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button
                onClick={handleDemoClick}
                className="btn-secondary inline-flex items-center justify-center group"
                aria-label="Watch demo video"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </button>
            </div>

            {/* Features List */}
            <ul className="space-y-3" aria-label="Key features">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center text-gray-700">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" aria-hidden="true" />
                  <span>{feature.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Image/Illustration */}
          <div className="lg:w-1/2">
            <div className="relative" aria-label="App preview">
              {/* Stats Card */}
              <div
                className="absolute -top-4 -left-4 bg-white p-4 rounded-xl shadow-lg border border-gray-100 animate-pulse-slow"
                role="status"
                aria-label="Active users: 10,000+"
              >
                <div className="text-2xl font-bold text-primary-600">10K+</div>
                <div className="text-sm text-gray-600">Active Users</div>
              </div>

              {/* Main Image */}
              <div className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl p-1">
                <div className="bg-white rounded-2xl p-8">
                  <div className="aspect-video bg-gradient-to-br from-primary-100 to-secondary-100 rounded-xl flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mb-4">
                        <Play className="h-8 w-8 text-white" aria-hidden="true" />
                      </div>
                      <p className="text-gray-700">Interactive Meditation Session</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Another Stats Card */}
              <div
                className="absolute -bottom-4 -right-4 bg-white p-4 rounded-xl shadow-lg border border-gray-100"
                role="status"
                aria-label="Stress reduction: 94%"
              >
                <div className="text-2xl font-bold text-secondary-600">94%</div>
                <div className="text-sm text-gray-600">Report Reduced Stress</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}