export type UserRole = 'fan' | 'creator';

export interface Profile {
  id: string;
  email: string;
  role: UserRole;
  username: string;
  bio?: string;
  avatar_url?: string;
  banner_url?: string;
  created_at: string;
}

export type ContentType = 'video' | 'audio' | 'image';
export type ContentVisibility = 'free' | 'subscriber' | 'paid';

export interface Content {
  id: string;
  creator_id: string;
  title: string;
  description?: string;
  content_type: ContentType;
  file_url: string;
  thumbnail_url?: string;
  visibility: ContentVisibility;
  price?: number;
  created_at: string;
  // Augmented for UI
  is_locked?: boolean;
  views?: number;
  likes?: number;
}

export interface Subscription {
  id: string;
  fan_id: string;
  creator_id: string;
  stripe_subscription_id: string;
  status: 'active' | 'canceled' | 'past_due';
  created_at: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  type: 'subscription' | 'tip' | 'payout' | 'purchase' | 'credit';
  amount: number;
  status: 'succeeded' | 'pending' | 'failed' | 'completed';
  description: string;
  sender_name?: string;
  recipient_name?: string;
  method?: string;
  created_at: string;
}
