import { defineStore } from 'pinia'

      interface Review {
          id: number;
          courseId: number;
          userId: number;
          rating: number;
          comment: string;
          date: string;
      }
      
      export const useReviewsStore = defineStore('reviews', {
        state: () => ({
          reviews: [] as Review[],
          currentReview: null as Review | null,
        }),
        actions: {
          async fetchReviews() {
            try {
              const response = await fetch('/api/reviews');
              const data: Review[] = await response.json();
              this.reviews = data;
              if (this.reviews.length > 0) {
                this.setCurrentReview(this.reviews[0] as Review);
              }
            } catch (error) {
              console.error('Error fetching reviews:', error);
            }
          },
          setCurrentReview(review: Review) {
            this.currentReview = review;
          },
        },
      })
