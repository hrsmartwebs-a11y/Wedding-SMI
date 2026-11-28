export type GalleryCategory = 'all' | 'bride-groom' | 'wedding' | 'pre-wedding' | 'family' | 'haldi' | 'sangeet' | 'destination';
export type VideoCategory = 'featured' | 'pre-wedding' | 'wedding' | 'highlights' | 'sangeet' | 'reels';

export interface MediaItem {
  id: string;
  title: string;
  category: GalleryCategory;
  url: string;
  thumbnailUrl?: string;
  type: 'image' | 'video';
  videoUrl?: string;
  aspectRatio?: 'portrait' | 'landscape' | 'square';
  coupleSlug?: string;
  coupleName?: string;
  location?: string;
  year?: string | number;
  caption?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  subtitle?: string;
  category: VideoCategory;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  embedUrl?: string;
  coupleSlug?: string;
  coupleName?: string;
  location?: string;
}

export interface StoryBlock {
  heading: string;
  text: string;
  image: string;
  caption?: string;
}

export interface PrivateClientVault {
  passcode: string;
  clientName: string;
  welcomeNote: string;
  downloadAvailable: boolean;
  totalHighResPhotos: number;
  total4KFilms: number;
  items: MediaItem[];
  rawClips?: string[];
}

export interface Couple {
  id: string;
  slug: string;
  name: string;
  partner1: string;
  partner2: string;
  location: string;
  year: number;
  date: string;
  coverImage: string;
  heroVideo: string;
  heroFallbackImage: string;
  weddingStory: StoryBlock;
  lifeStory: StoryBlock;
  hasPreWedding: boolean; // Configurable toggle per couple
  preWeddingStory?: StoryBlock;
  gallery: MediaItem[];
  videos: VideoItem[];
  privateVault: PrivateClientVault;
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  contactNumber?: string;
  photo: string;
  bio: string;
  instagram?: string;
  specialty?: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  features: string[];
}

export interface HowWeWorkStep {
  step: number;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  duration: string;
}

export interface BookingRequest {
  fullName: string;
  email: string;
  phoneNumber: string;
  weddingDate: string;
  weddingLocation: string;
  eventType: string;
  services: string[];
  estimatedBudget?: string;
  message?: string;
  submissionDate?: string;
}

export interface BookingResponse {
  success: boolean;
  referenceNumber: string;
  message: string;
  isDemoMode: boolean;
}
