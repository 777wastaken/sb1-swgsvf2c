import React, { useState } from 'react';
import { Star, X, Plus } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useReviews } from '../hooks/useReviews';

// Timezone configuration for consistent date display
const TIMEZONE = 'Europe/Belgrade'; // GMT+2 Belgrade timezone

const ReviewManager: React.FC = () => {
  const { user } = useAuth();
  const { reviews, loading, createReview } = useReviews();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    rating: 5,
    text: ''
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get the 3 most recent reviews for display
  const getDisplayReviews = () => {
    const screenshotReviewNames = ['Kacper', 'Tilen', 'Ziga', 'Nik'];
    const screenshotReviews = reviews.filter(review => 
      screenshotReviewNames.includes(review.name)
    ).sort((a, b) => {
      const aHasText = a.text && a.text.trim().length > 0;
      const bHasText = b.text && b.text.trim().length > 0;
      
      if (aHasText && !bHasText) return -1;
      if (!aHasText && bHasText) return 1;
      
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
    
    return screenshotReviews.slice(0, 3);
  };

  const validateForm = (): boolean => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.text.trim()) {
      newErrors.text = 'Review text is required';
    } else if (formData.text.trim().length < 10) {
      newErrors.text = 'Review must be at least 10 characters';
    } else if (formData.text.trim().length > 500) {
      newErrors.text = 'Review must be less than 500 characters';
    }

    if (formData.rating < 1 || formData.rating > 5) {
      newErrors.rating = 'Rating must be between 1 and 5 stars';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await createReview({
        name: formData.name.trim(),
        rating: formData.rating,
        text: formData.text.trim(),
        user_id: user?.id
      });

      setFormData({ 
        name: user?.name || '', 
        rating: 5, 
        text: '' 
      });
      setShowForm(false);
      setErrors({});

      alert('Thank you for your review! It has been added successfully.');

    } catch (error: any) {
      console.error('Error submitting review:', error);
      alert('There was an error submitting your review. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const renderStars = (rating: number, interactive: boolean = false, onRatingChange?: (rating: number) => void) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => interactive && onRatingChange?.(star)}
            className={`${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'} transition-transform`}
            disabled={!interactive}
          >
            <Star
              className={`w-5 h-5 ${
                star <= rating ? 'text-amber-400 fill-current' : 'text-zinc-600'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-400 mx-auto mb-4"></div>
        <p className="text-zinc-400">Loading reviews...</p>
      </div>
    );
  }

  const displayReviews = getDisplayReviews();

  return (
    <div className="space-y-12">
      {/* Reviews Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayReviews.map((review) => (
          <div key={review.id} className="bg-zinc-900 border-2 border-zinc-800 p-8 hover:border-amber-400 transition-all duration-500 transform hover:-translate-y-2">
            <div className="flex items-center mb-6">
              {renderStars(review.rating)}
              <span className="text-sm text-zinc-400 font-medium ml-4 tracking-wide">{review.rating}.0</span>
              {review.is_verified && (
                <span className="ml-3 text-xs bg-amber-400/20 text-amber-400 px-2 py-1 rounded-none font-black tracking-wider uppercase">
                  Verified
                </span>
              )}
            </div>
            <p className="text-zinc-300 mb-8 leading-relaxed font-light text-lg">
              {review.text && `"${review.text}"`}
            </p>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-500 rounded-none flex items-center justify-center text-zinc-950 font-black text-lg mr-4">
                {review.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-black text-white tracking-tight uppercase">{review.name}</p>
                <p className="text-sm text-zinc-500 font-light tracking-wide">
                  {new Date(review.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    timeZone: TIMEZONE
                  })}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Write Review Button */}
      <div className="text-center">
        <button
          onClick={() => setShowForm(true)}
          className="inline-flex items-center bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 px-12 py-6 rounded-none text-xl font-black tracking-wider uppercase hover:from-amber-300 hover:to-amber-400 transition-all duration-300 transform hover:scale-105 shadow-2xl"
        >
          <Plus className="w-6 h-6 mr-3" />
          Write Review
        </button>
        <div className="mt-6">
          <button
            onClick={() => {
              const event = new CustomEvent('navigateToReviews');
              window.dispatchEvent(event);
            }}
            className="text-amber-400 hover:text-amber-300 transition-colors font-medium tracking-wider uppercase text-sm"
          >
            Read All Reviews ({reviews.filter(review => ['Kacper', 'Tilen', 'Ziga', 'Nik'].includes(review.name)).length})
          </button>
        </div>
      </div>

      {/* Review Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-zinc-900 border-2 border-zinc-800 rounded-none p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-black text-white tracking-tight uppercase">Write Review</h3>
              <button
                onClick={() => setShowForm(false)}
                className="text-zinc-400 hover:text-amber-400 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-black text-amber-400 mb-2 tracking-wider uppercase">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className={`w-full px-4 py-3 bg-zinc-800 border-2 rounded-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors font-light text-white placeholder-zinc-500 ${
                    errors.name ? 'border-red-500' : 'border-zinc-700'
                  }`}
                  placeholder="Enter your name"
                  maxLength={50}
                  disabled={isSubmitting}
                />
                {errors.name && (
                  <p className="text-red-400 text-sm mt-1 font-light">{errors.name}</p>
                )}
              </div>

              {/* Rating Field */}
              <div>
                <label className="block text-sm font-black text-amber-400 mb-2 tracking-wider uppercase">
                  Rating *
                </label>
                <div className="flex items-center space-x-4">
                  {renderStars(formData.rating, true, (rating) => handleInputChange('rating', rating))}
                  <span className="text-sm text-zinc-400 font-light tracking-wide">
                    ({formData.rating} star{formData.rating !== 1 ? 's' : ''})
                  </span>
                </div>
                {errors.rating && (
                  <p className="text-red-400 text-sm mt-1 font-light">{errors.rating}</p>
                )}
              </div>

              {/* Review Text Field */}
              <div>
                <label htmlFor="text" className="block text-sm font-black text-amber-400 mb-2 tracking-wider uppercase">
                  Your Review *
                </label>
                <textarea
                  id="text"
                  value={formData.text}
                  onChange={(e) => handleInputChange('text', e.target.value)}
                  rows={4}
                  className={`w-full px-4 py-3 bg-zinc-800 border-2 rounded-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors resize-none font-light text-white placeholder-zinc-500 ${
                    errors.text ? 'border-red-500' : 'border-zinc-700'
                  }`}
                  placeholder="Share your experience with Zupne Cuts..."
                  maxLength={500}
                  disabled={isSubmitting}
                />
                <div className="flex justify-between items-center mt-1">
                  {errors.text ? (
                    <p className="text-red-400 text-sm font-light">{errors.text}</p>
                  ) : (
                    <p className="text-zinc-500 text-sm font-light">
                      {formData.text.length}/500 characters
                    </p>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex space-x-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 px-6 py-3 bg-zinc-800 border-2 border-zinc-700 text-zinc-300 rounded-none hover:border-amber-400 hover:text-amber-400 transition-colors font-medium tracking-wider uppercase text-sm"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 px-6 py-3 rounded-none font-black tracking-wider uppercase text-sm hover:from-amber-300 hover:to-amber-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-zinc-950 mr-2"></div>
                      Submitting...
                    </div>
                  ) : (
                    'Submit Review'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewManager;