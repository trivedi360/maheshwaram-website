export type GuestReview = {
  quote: string;
  attribution: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** Local, permission-cleared profile photo. */
  avatar?: string;
};

export const approvedGuestReviews: readonly GuestReview[] = [];
export const approvedFeedbackUrl: string | undefined = undefined;
