import { Home, Search, Mail, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button';

export default function NotFound() {
  const navigate = useNavigate();

  const handleGoBack = (): void => {
    navigate(-1);
  };

  const commonPages = [
    { name: 'Home', path: '/', icon: <Home className="h-4 w-4" /> },
    { name: 'Features', path: '/features', icon: <Search className="h-4 w-4" /> },
    { name: 'About', path: '/about', icon: <Mail className="h-4 w-4" /> },
    { name: 'Blog', path: '/blog', icon: <Mail className="h-4 w-4" /> }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white py-12">
      <div className="container-responsive section-padding">
        <div className="max-w-2xl mx-auto text-center">
          {/* Error Code */}
          <div className="relative mb-8">
            <div className="text-9xl font-bold text-gray-200 select-none">404</div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="text-6xl md:text-7xl font-bold text-gray-900">Oops!</div>
            </div>
          </div>

          {/* Message */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Page Not Found
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-lg mx-auto">
            The page you're looking for doesn't exist or has been moved.
            Let's get you back on track to finding your inner peace.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              onClick={handleGoBack}
              className="inline-flex items-center justify-center group"
            >
              <ArrowLeft className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              Go Back
            </Button>
            <Link to="/">
              <Button variant="secondary" className="inline-flex items-center">
                <Home className="mr-2 h-5 w-5" />
                Go Home
              </Button>
            </Link>
          </div>

          {/* Quick Links */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Popular Pages</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {commonPages.map((page) => (
                <Link
                  key={page.name}
                  to={page.path}
                  className="flex flex-col items-center justify-center p-4 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-all duration-200 group"
                >
                  <div className="p-2 bg-primary-100 text-primary-600 rounded-lg mb-2 group-hover:bg-primary-200 transition-colors">
                    {page.icon}
                  </div>
                  <span className="font-medium text-gray-700 group-hover:text-primary-600 transition-colors">
                    {page.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Search Suggestion */}
          <div className="mt-8">
            <p className="text-gray-600 mb-4">
              Can't find what you're looking for? Try searching:
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="max-w-md mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="search"
                  placeholder="Search MindfulSpace..."
                  className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  aria-label="Search MindfulSpace website"
                />
                <Button type="submit" className="absolute right-2 top-1/2 transform -translate-y-1/2">
                  Search
                </Button>
              </div>
            </form>
          </div>

          {/* Contact Link */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-gray-600">
              Still having trouble?{' '}
              <Link to="/contact" className="text-primary-600 hover:text-primary-700 font-medium hover:underline">
                Contact our support team
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}