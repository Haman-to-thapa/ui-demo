import { Star, Quote } from 'lucide-react';
import Card from '../ui/card';
import { type Testimonial } from '@/types';

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      id: 'testimonial-1',
      name: 'Sarah Johnson',
      role: 'Software Engineer',
      company: 'TechCorp',
      content: 'MindfulSpace has completely transformed my daily routine. The AI-powered sessions adapt perfectly to my stress levels.',
      rating: 5,
      avatar: 'SJ'
    },
    {
      id: 'testimonial-2',
      name: 'Michael Chen',
      role: 'Marketing Director',
      company: 'Growth Labs',
      content: 'As someone who struggled with anxiety for years, this app has been a game-changer. The sleep optimization feature is incredible.',
      rating: 5,
      avatar: 'MC'
    },
    {
      id: 'testimonial-3',
      name: 'Priya Patel',
      role: 'Doctor',
      company: 'City Hospital',
      content: 'I recommend MindfulSpace to my patients. The science-backed approach and user-friendly interface make it accessible to everyone.',
      rating: 5,
      avatar: 'PP'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-5 w-5 ${index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
        aria-hidden="true"
      />
    ));
  };

  return (
    <section
      className="py-16 md:py-24 bg-gray-50"
      aria-labelledby="testimonials-heading"
    >
      <div className="container-responsive section-padding">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">
            User Stories
          </div>
          <h2
            id="testimonials-heading"
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Loved by{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
              Thousands
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            Join our community of users who have transformed their mental wellbeing.
          </p>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          role="list"
          aria-label="Customer testimonials"
        >
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="relative"
              role="listitem"
            >
              <Card className="h-full">
                <Quote
                  className="absolute top-6 right-6 h-8 w-8 text-primary-100"
                  aria-hidden="true"
                />

                {/* Rating */}
                <div
                  className="flex mb-4"
                  role="img"
                  aria-label={`Rating: ${testimonial.rating} out of 5 stars`}
                >
                  {renderStars(testimonial.rating)}
                </div>

                {/* Content */}
                <blockquote>
                  <p className="text-gray-700 mb-6 italic">
                    "{testimonial.content}"
                  </p>
                </blockquote>

                {/* Author */}
                <footer className="flex items-center">
                  <div
                    className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white font-bold mr-4"
                    aria-hidden="true"
                  >
                    {testimonial.avatar}
                  </div>
                  <div>
                    <cite className="font-bold text-gray-900 not-italic">
                      {testimonial.name}
                    </cite>
                    <p className="text-sm text-gray-600">
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                </footer>
              </Card>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}