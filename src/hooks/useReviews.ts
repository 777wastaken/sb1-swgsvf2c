import { useState, useEffect } from 'react';
import { supabase, Review } from '../lib/supabase';

export const useReviews = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .in('name', ['Kacper', 'Tilen', 'Ziga', 'Nik'])
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      setReviews(data || []);
    } catch (err) {
      console.error('Error fetching reviews:', err);
      setError('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  const createReview = async (reviewData: {
    name: string;
    rating: number;
    text: string;
    user_id?: string;
  }) => {
    // Ensure text is not empty string for database storage
    const reviewText = reviewData.text.trim() || '';
    
    const { data, error } = await supabase
      .from('reviews')
      .insert([{
        ...reviewData,
        text: reviewText,
        is_verified: !!reviewData.user_id, // Verified if user is logged in
      }])
      .select()
      .single();

    if (error) throw error;

    // Refresh reviews
    await fetchReviews();
    return data;
  };

  const updateReview = async (id: string, updates: Partial<Review>) => {
    const { data, error } = await supabase
      .from('reviews')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    // Refresh reviews
    await fetchReviews();
    return data;
  };

  const deleteReview = async (id: string) => {
    const { error } = await supabase
      .from('reviews')
      .delete()
      .eq('id', id);

    if (error) throw error;

    // Refresh reviews
    await fetchReviews();
  };

  const getAverageRating = (): number => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    return Math.round((sum / reviews.length) * 10) / 10;
  };

  const getRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(review => {
      distribution[review.rating as keyof typeof distribution]++;
    });
    return distribution;
  };

  return {
    reviews,
    loading,
    error,
    createReview,
    updateReview,
    deleteReview,
    getAverageRating,
    getRatingDistribution,
    refetch: fetchReviews,
  };
};