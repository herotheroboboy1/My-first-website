import React, { useState, useEffect } from 'react';
import { Star, MessageSquareQuote, Plus, X, CheckCircle, ShieldCheck } from 'lucide-react';
import { INITIAL_REVIEWS } from '../data/restaurantData';
import { Review } from '../types';
import { supabase } from '../lib/supabase';

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    heroTitle: 'Agra Foodie',
    comment: '',
    dishRecommended: 'Golden Special Pizza'
  });
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReviews = async () => {
      if (!supabase) return;
      const { data, error } = await supabase
        .from('reviews')
        .select('id, name, rating, hero_title, dish_recommended, comment, avatar_url, created_at')
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        const dbReviews: Review[] = data.map((row) => ({
          id: row.id,
          name: row.name,
          avatar:
            row.avatar_url ||
            'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
          rating: row.rating,
          date: row.created_at
            ? new Date(row.created_at).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
              })
            : 'Recently',
          heroTitle: row.hero_title || 'Agra Hero',
          comment: row.comment,
          dishRecommended: row.dish_recommended || ''
        }));
        setReviews([...dbReviews, ...INITIAL_REVIEWS]);
      }
    };

    fetchReviews();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = newReview.name.trim();
    const trimmedComment = newReview.comment.trim();
    if (!trimmedName || !trimmedComment || isSubmitting) return;

    setSubmitError(null);

    if (!supabase) {
      setSubmitError('Database connection is not configured yet. Please set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.');
      return;
    }

    setIsSubmitting(true);
    const avatarUrl = `https://images.unsplash.com/photo-${1534528741775 + (reviews.length % 5)}?q=80&w=200&auto=format&fit=crop`;

    try {
      const { data, error } = await supabase
        .from('reviews')
        .insert([
          {
            name: trimmedName,
            rating: newReview.rating,
            hero_title: newReview.heroTitle.trim() || 'Agra Hero',
            dish_recommended: newReview.dishRecommended.trim() || null,
            comment: trimmedComment,
            avatar_url: avatarUrl
          }
        ])
        .select('id, created_at')
        .single();

      if (error) {
        setSubmitError(error.message || 'Unable to save review. Please try again.');
        return;
      }

      const added: Review = {
        id: data?.id || `r-${Date.now()}`,
        name: trimmedName,
        avatar: avatarUrl,
        rating: newReview.rating,
        date: 'Just now',
        heroTitle: newReview.heroTitle.trim() || 'Agra Hero',
        comment: trimmedComment,
        dishRecommended: newReview.dishRecommended.trim()
      };

      setReviews([added, ...reviews]);
      setSubmittedSuccess(true);
      setTimeout(() => {
        setSubmittedSuccess(false);
        setShowReviewModal(false);
        setNewReview({
          name: '',
          rating: 5,
          heroTitle: 'Agra Foodie',
          comment: '',
          dishRecommended: 'Golden Special Pizza'
        });
      }, 1200);
    } catch {
      setSubmitError('Network error while saving review. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="relative py-20 sm:py-28 bg-[#101010] overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/3 -right-32 w-80 h-80 bg-[#E62429]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -left-32 w-80 h-80 bg-[#F5B82E]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-14">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1e1e1e] border border-gray-800 text-[#F5B82E] text-xs font-bold uppercase tracking-widest mb-3">
              <MessageSquareQuote className="w-3.5 h-3.5" />
              <span>COMMUNITY EXPERIENCES</span>
            </div>

            <h2 className="font-superhero text-5xl sm:text-6xl md:text-7xl text-white tracking-wider leading-none mb-3">
              REAL HEROES. <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5B82E] via-[#ffd56b] to-[#E62429]">REAL REVIEWS.</span>
            </h2>

            <p className="text-gray-300 text-sm sm:text-base font-light">
              Read verified testimonials from food adventurers who have stepped inside our superhero dining universe in Agra.
            </p>
          </div>

          {/* Write a Review Button */}
          <button
            onClick={() => setShowReviewModal(true)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#1f1f1f] border border-[#F5B82E]/50 text-[#F5B82E] hover:text-white hover:bg-[#E62429] hover:border-[#E62429] font-condensed text-base font-bold uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(245,184,46,0.2)] shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Write A Review</span>
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#181818] rounded-xl p-6 border border-gray-800/80 hover:border-[#F5B82E]/40 transition-all duration-300 flex flex-col justify-between shadow-lg relative group"
            >
              <div>
                {/* 5-Star Rating & Date */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-0.5 text-[#F5B82E]">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rev.rating ? 'fill-[#F5B82E]' : 'text-gray-700'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-gray-500 font-medium">{rev.date}</span>
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed italic mb-6">
                  "{rev.comment}"
                </p>
              </div>

              {/* Reviewer Profile */}
              <div className="pt-4 border-t border-gray-800/80">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#F5B82E]/40 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-condensed text-base font-bold text-white tracking-wider truncate">
                        {rev.name}
                      </span>
                      <span title="Verified Customer" className="inline-flex items-center">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      </span>
                    </div>
                    <div className="text-[11px] text-gray-400 truncate">
                      {rev.heroTitle}
                    </div>
                  </div>
                </div>

                {/* Recommended Dish */}
                {rev.dishRecommended && (
                  <div className="mt-3 text-[11px] text-[#F5B82E] bg-[#222] px-2.5 py-1 rounded inline-block truncate max-w-full">
                    Favorite: <strong className="text-white">{rev.dishRecommended}</strong>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Write a Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-md bg-[#181818] border border-[#F5B82E]/40 rounded-2xl p-6 sm:p-7 shadow-2xl">
            <button
              onClick={() => setShowReviewModal(false)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-superhero text-3xl text-white tracking-wide mb-1">
              SHARE YOUR HERO REVIEW
            </h3>
            <p className="text-xs text-gray-400 mb-5">
              Tell the Agra universe about your experience at The Golden Food!
            </p>

            {submittedSuccess ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
                <h4 className="font-condensed text-xl text-white font-bold uppercase tracking-wider">
                  Review Published!
                </h4>
                <p className="text-xs text-gray-300">
                  Thank you for fighting hunger with us! Your review is now live.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-condensed tracking-wider uppercase text-gray-300 font-bold block mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={newReview.name}
                    onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                    placeholder="e.g. Vikramaditya Singh"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#121212] border border-gray-700 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#F5B82E]"
                  />
                </div>

                <div>
                  <label className="text-xs font-condensed tracking-wider uppercase text-gray-300 font-bold block mb-1">
                    Rating (Stars)
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewReview({ ...newReview, rating: star })}
                        className="p-1 focus:outline-none"
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            star <= newReview.rating
                              ? 'text-[#F5B82E] fill-[#F5B82E]'
                              : 'text-gray-600'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs text-[#F5B82E] font-bold ml-2">
                      {newReview.rating} of 5 Stars
                    </span>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-condensed tracking-wider uppercase text-gray-300 font-bold block mb-1">
                    Recommended Dish
                  </label>
                  <input
                    type="text"
                    value={newReview.dishRecommended}
                    onChange={(e) => setNewReview({ ...newReview, dishRecommended: e.target.value })}
                    placeholder="e.g. Double Trouble Burger"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#121212] border border-gray-700 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#F5B82E]"
                  />
                </div>

                <div>
                  <label className="text-xs font-condensed tracking-wider uppercase text-gray-300 font-bold block mb-1">
                    Your Experience
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    placeholder="Describe the taste, crunch, and superhero ambience..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#121212] border border-gray-700 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#F5B82E] resize-none"
                  />
                </div>

                {submitError && (
                  <div className="p-3 rounded-lg bg-red-950/60 border border-red-500/60 text-xs text-red-300">
                    {submitError}
                  </div>
                )}

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowReviewModal(false)}
                    className="px-4 py-2 rounded text-xs font-bold uppercase text-gray-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 rounded-md bg-[#E62429] hover:bg-[#c7181c] disabled:opacity-60 disabled:cursor-not-allowed text-white font-condensed text-base font-bold uppercase tracking-wider shadow-lg"
                  >
                    {isSubmitting ? 'Posting...' : 'Post Review'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
