import React, { useState, useMemo } from 'react';
import { ArrowLeft, Search, Filter, Star, Calendar, User, ChevronLeft, ChevronRight } from 'lucide-react';
import { useReviews } from '../hooks/useReviews';
import BookingFlow from './BookingFlow';

interface AllReviewsProps {
  onBackToHome: () => void;
}

// Timezone configuration for consistent date display
const TIMEZONE = 'Europe/Belgrade'; // GMT+2 Belgrade timezone

const AllReviews: React.FC<AllReviewsProps> = ({ onBackToHome }) => {
  const { reviews, loading, error } = useReviews();
  const [showBookingFlow, setShowBookingFlow] = useState(false);
  
  // Filter and search states
  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'highest' | 'lowest'>('newest');
  const [showFilters, setShowFilters] = useState(false);
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const reviewsPerPage = 12;

  // Filter and sort reviews
  const filteredAndSortedReviews = useMemo(() => {
    let filtered = reviews;

    if (searchTerm) {
      filtered = filtered.filter(review =>
        review.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        review.text.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (ratingFilter !== null) {
      filtered = filtered.filter(review => review.rating === ratingFilter);
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        case 'oldest':
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
        case 'highest':
          return b.rating - a.rating;
        case 'lowest':
          return a.rating - b.rating;
        default:
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      }
    });

    return filtered;
  }, [reviews, searchTerm, ratingFilter, sortBy]);

  // Pagination logic
  const totalPages = Math.ceil(filteredAndSortedReviews.length / reviewsPerPage);
  const startIndex = (currentPage - 1) * reviewsPerPage;
  const endIndex = startIndex + reviewsPerPage;
  const currentReviews = filteredAndSortedReviews.slice(startIndex, endIndex);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, ratingFilter, sortBy]);

  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: TIMEZONE
    });
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating ? 'text-amber-400 fill-current' : 'text-zinc-600'
            }`}
          />
        ))}
      </div>
    );
  };

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    return Math.round((sum / reviews.length) * 10) / 10;
  }, [reviews]);

  const ratingDistribution = useMemo(() => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(review => {
      distribution[review.rating as keyof typeof distribution]++;
    });
    return distribution;
  }, [reviews]);

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-400 mx-auto mb-4"></div>
          <p className="text-zinc-400">Loading reviews...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-black text-zinc-200 mb-2 tracking-tight uppercase">Error Loading Reviews</h2>
          <p className="text-zinc-400 mb-4 font-light">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-amber-400 text-zinc-950 px-6 py-2 rounded-none font-black tracking-wider uppercase text-sm hover:bg-amber-300 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans">
      {/* Header */}
      <header className="bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBackToHome}
                className="flex items-center text-zinc-400 hover:text-amber-400 transition-colors duration-200"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                <span className="hidden sm:inline font-medium tracking-wide uppercase text-sm">Back</span>
              </button>
              <div className="text-2xl font-black tracking-tighter text-white">
                ZUPNE <span className="text-amber-400">CUTS</span>
              </div>
            </div>
            
            <nav className="flex items-center space-x-6">
              <button
                onClick={onBackToHome}
                className="text-zinc-300 hover:text-amber-400 transition-colors duration-200 font-medium tracking-wide uppercase text-sm"
              >
                Home
              </button>
              <button 
                onClick={() => setShowBookingFlow(true)}
                className="bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 px-6 py-3 rounded-none font-black tracking-wider uppercase text-sm hover:from-amber-300 hover:to-amber-400 transition-all duration-200 shadow-lg"
              >
                Book Now
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-zinc-900 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <button
              onClick={onBackToHome}
              className="text-zinc-500 hover:text-amber-400 transition-colors font-medium tracking-wide uppercase"
            >
              Home
            </button>
            <span className="text-zinc-600">/</span>
            <span className="text-amber-400 font-medium tracking-wide uppercase">All Reviews</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 2px,
              rgba(245, 158, 11, 0.1) 2px,
              rgba(245, 158, 11, 0.1) 4px
            )`
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl sm:text-6xl font-black text-white mb-6 tracking-tighter">
            CLIENT <span className="text-amber-400">REVIEWS</span>
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mb-8"></div>
          <p className="text-xl text-zinc-300 max-w-3xl mx-auto font-light tracking-wide leading-relaxed">
            Read what our customers have to say about their experience at Zupne Cuts
          </p>
        </div>
      </section>

      {/* Review Statistics */}
      {reviews.length > 0 && (
        <section className="py-16 bg-zinc-900 border-t border-zinc-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-zinc-950 border-2 border-zinc-800 p-12 max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {/* Overall Rating */}
                <div className="text-center">
                  <div className="text-5xl font-black text-amber-400 mb-4 tracking-tighter">{averageRating}</div>
                  <div className="flex items-center justify-center mb-4">
                    {renderStars(Math.round(averageRating))}
                  </div>
                  <p className="text-white font-black tracking-tight uppercase">Overall Rating</p>
                  <p className="text-sm text-zinc-500 font-light tracking-wide">Based on {reviews.length} reviews</p>
                </div>

                {/* Rating Distribution */}
                <div className="md:col-span-2">
                  <h3 className="font-black text-white mb-6 tracking-tight uppercase">Rating Distribution</h3>
                  <div className="space-y-3">
                    {[5, 4, 3, 2, 1].map((rating) => (
                      <div key={rating} className="flex items-center space-x-4">
                        <span className="text-sm font-black w-8 text-amber-400">{rating}★</span>
                        <div className="flex-1 bg-zinc-800 rounded-none h-3">
                          <div
                            className="bg-gradient-to-r from-amber-400 to-amber-500 h-3 rounded-none transition-all duration-300"
                            style={{
                              width: reviews.length > 0 
                                ? `${(ratingDistribution[rating as keyof typeof ratingDistribution] / reviews.length) * 100}%`
                                : '0%'
                            }}
                          ></div>
                        </div>
                        <span className="text-sm text-zinc-400 w-8 font-light">
                          {ratingDistribution[rating as keyof typeof ratingDistribution]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Filters and Search */}
      <section className="py-12 bg-zinc-950 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-6 lg:space-y-0">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-zinc-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Search reviews..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-zinc-900 border-2 border-zinc-700 rounded-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors font-light text-white placeholder-zinc-500"
              />
            </div>

            {/* Filter Controls */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-6 py-3 bg-zinc-900 border-2 border-zinc-700 rounded-none hover:border-amber-400 hover:text-amber-400 transition-colors font-medium tracking-wider uppercase text-sm"
              >
                <Filter className="w-4 h-4" />
                <span>Filters</span>
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="px-6 py-3 bg-zinc-900 border-2 border-zinc-700 rounded-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 font-medium tracking-wider uppercase text-sm text-white"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="highest">Highest Rating</option>
                <option value="lowest">Lowest Rating</option>
              </select>
            </div>
          </div>

          {/* Expandable Filters */}
          {showFilters && (
            <div className="mt-8 p-8 bg-zinc-900 border-2 border-zinc-800">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-black text-amber-400 mb-4 tracking-wider uppercase">
                    Filter by Rating
                  </label>
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => setRatingFilter(null)}
                      className={`px-4 py-2 rounded-none text-sm font-black tracking-wider uppercase transition-colors ${
                        ratingFilter === null
                          ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950'
                          : 'bg-zinc-800 text-zinc-300 border-2 border-zinc-700 hover:border-amber-400 hover:text-amber-400'
                      }`}
                    >
                      All Ratings
                    </button>
                    {[5, 4, 3, 2, 1].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => setRatingFilter(rating)}
                        className={`px-4 py-2 rounded-none text-sm font-black tracking-wider uppercase transition-colors flex items-center space-x-2 ${
                          ratingFilter === rating
                            ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950'
                            : 'bg-zinc-800 text-zinc-300 border-2 border-zinc-700 hover:border-amber-400 hover:text-amber-400'
                        }`}
                      >
                        <span>{rating}</span>
                        <Star className="w-3 h-3 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-end">
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setRatingFilter(null);
                      setSortBy('newest');
                    }}
                    className="px-6 py-2 text-zinc-400 hover:text-amber-400 transition-colors text-sm font-medium tracking-wider uppercase"
                  >
                    Clear All Filters
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Results Summary */}
          <div className="mt-8 flex items-center justify-between">
            <p className="text-zinc-400 font-light tracking-wide">
              Showing {currentReviews.length} of {filteredAndSortedReviews.length} reviews
              {searchTerm && (
                <span className="ml-2 text-amber-400 font-medium">
                  for "{searchTerm}"
                </span>
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {currentReviews.length === 0 ? (
            <div className="text-center py-20">
              {(searchTerm || ratingFilter) && (
                <div>
                  <div className="text-zinc-600 text-6xl mb-6">🔍</div>
                  <h3 className="text-3xl font-black text-zinc-300 mb-4 tracking-tight uppercase">No Reviews Found</h3>
                  <p className="text-zinc-400 mb-8 font-light">
                    Try adjusting your search or filter criteria.
                  </p>
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setRatingFilter(null);
                    }}
                    className="bg-amber-400 text-zinc-950 px-8 py-3 rounded-none font-black tracking-wider uppercase text-sm hover:bg-amber-300 transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Reviews Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {currentReviews.map((review) => (
                  <div
                    key={review.id}
                    className="bg-zinc-900 border-2 border-zinc-800 p-8 hover:border-amber-400 transition-all duration-500 transform hover:-translate-y-2"
                  >
                    {/* Review Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-500 rounded-none flex items-center justify-center text-zinc-950 font-black">
                          {review.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="font-black text-white tracking-tight uppercase">{review.name}</h3>
                          <div className="flex items-center space-x-2">
                            {renderStars(review.rating)}
                            <span className="text-sm text-zinc-500 font-light">{review.rating}.0</span>
                          </div>
                        </div>
                      </div>
                      {review.is_verified && (
                        <span className="text-xs bg-amber-400/20 text-amber-400 px-2 py-1 rounded-none font-black tracking-wider uppercase">
                          Verified
                        </span>
                      )}
                    </div>

                    {/* Review Text */}
                    <p className="text-zinc-300 mb-6 leading-relaxed font-light">
                      {review.text && `"${review.text}"`}
                    </p>

                    {/* Review Footer */}
                    <div className="flex items-center justify-between text-sm text-zinc-500">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span className="font-light tracking-wide">{formatDate(review.created_at)}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4" />
                        <span className="font-light tracking-wide">{review.is_verified ? 'Verified' : 'Customer'}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center space-x-4">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="flex items-center space-x-2 px-6 py-3 bg-zinc-900 border-2 border-zinc-700 rounded-none hover:border-amber-400 hover:text-amber-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium tracking-wider uppercase text-sm"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>

                  <div className="flex items-center space-x-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                      const showPage = 
                        page === 1 || 
                        page === totalPages || 
                        Math.abs(page - currentPage) <= 1;

                      if (!showPage) {
                        if (page === 2 && currentPage > 4) {
                          return <span key={page} className="px-2 text-zinc-600">...</span>;
                        }
                        if (page === totalPages - 1 && currentPage < totalPages - 3) {
                          return <span key={page} className="px-2 text-zinc-600">...</span>;
                        }
                        return null;
                      }

                      return (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={`w-12 h-12 rounded-none font-black tracking-tight transition-colors ${
                            currentPage === page
                              ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950'
                              : 'bg-zinc-900 border-2 border-zinc-700 text-zinc-300 hover:border-amber-400 hover:text-amber-400'
                          }`}
                        >
                          {page}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="flex items-center space-x-2 px-6 py-3 bg-zinc-900 border-2 border-zinc-700 rounded-none hover:border-amber-400 hover:text-amber-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium tracking-wider uppercase text-sm"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-black mb-6 tracking-tighter">
            READY TO JOIN OUR SATISFIED CLIENTS?
          </h2>
          <p className="text-xl mb-12 font-medium tracking-wide opacity-90">
            Experience the precision and excellence that our customers rave about
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
            <button 
              onClick={() => setShowBookingFlow(true)}
              className="bg-zinc-950 text-amber-400 px-12 py-6 rounded-none text-xl font-black tracking-wider uppercase hover:bg-zinc-900 transition-all duration-300 transform hover:scale-105 shadow-2xl"
            >
              Book Appointment
            </button>
            <button
              onClick={onBackToHome}
              className="flex items-center space-x-2 text-zinc-950 hover:text-zinc-800 transition-colors font-medium tracking-wide uppercase"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </section>

      {/* Booking Flow Modal */}
      {showBookingFlow && <BookingFlow onClose={() => setShowBookingFlow(false)} />}
    </div>
  );
};

export default AllReviews;