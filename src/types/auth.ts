export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'developer' | 'architect' | 'admin';
  tier: 'developer' | 'pro' | 'enterprise';
  createdAt: string;
}
