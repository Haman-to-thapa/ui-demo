import { ArrowRight, CheckCircle, Sparkles, Users, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '@/components/ui/Button';

export default function CTA() {
  const features = [
    { icon: <Sparkles />, text: '14-day free trial' },
    { icon: <Users />, text: 'No credit card required' },
    { icon: <Award />, text: 'Cancel anytime' }
  ];

  const handleGetStarted = (): void => {
    console.log('Get Started clicked');
    // Handle navigation or modal opening
  };

  const handleWatchDemo = (): void => {
    console.log('Watch Demo clicked');
    // Handle demo video modal
  };

  return (
    <section className="relative overflow-hidden py-16 md:py-24" aria-labelledby="cta-heading">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-600" />
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:30px_30px]" />

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000" />

      <div className="relative container-responsive section-padding">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-medium mb-8">
            <CheckCircle className="h-4 w-4 mr-2" />
            Join 50,000+ users worldwide
          </div>

          {/* Main Heading */}
          <h2 id="cta-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Start Your Mindfulness Journey{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-300">
              Today
            </span>
          </h2>

          {/* Description */}
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands who have found peace, focus, and resilience with MindfulSpace.
            Experience the difference in just 10 minutes a day.
          </p>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center text-white/90 backdrop-blur-sm bg-white/10 rounded-lg px-4 py-2"
              >
                <div className="mr-2 text-white">
                  {feature.icon}
                </div>
                <span>{feature.text}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              onClick={handleGetStarted}
              size="lg"
              className=" text-primary-600 hover:bg-gray-100 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 group"
            >
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              onClick={handleWatchDemo}
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 shadow-lg hover:shadow-xl"
            >
              Watch Demo
            </Button>
          </div>

          {/* Social Proof */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 max-w-2xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <div className="text-2xl font-bold text-white mb-1">4.8/5</div>
                <div className="flex justify-center md:justify-start">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-300">★</span>
                  ))}
                </div>
                <p className="text-white/80 text-sm mt-1">Average Rating</p>
              </div>

              <div className="h-12 w-px bg-white/20 hidden md:block" />

              <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">2M+</div>
                <p className="text-white/80 text-sm">Meditation Sessions</p>
              </div>

              <div className="h-12 w-px bg-white/20 hidden md:block" />

              <div className="text-center md:text-right">
                <div className="text-2xl font-bold text-white mb-1">94%</div>
                <p className="text-white/80 text-sm">Report Reduced Stress</p>
              </div>
            </div>
          </div>

          {/* Trust Text */}
          <p className="text-white/70 text-sm mt-8">
            Secure & encrypted • No spam ever • GDPR compliant
          </p>
        </div>
      </div>
    </section>
  );
}