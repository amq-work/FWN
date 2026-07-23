export interface Initiative {
  id: string;
  title: string;
  category: string;
  description: string;
  fullStory: string;
  icon: string;
  image: string;
  stats: { label: string; value: string }[];
  completedCount: number;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  location: string;
  image: string;
  initiativeName?: string;
}

export interface Update {
  id: string;
  date: string;
  title: string;
  content: string;
  image: string;
  category: string;
  readTime: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: 'food' | 'water' | 'family' | 'visits' | 'all';
  date: string;
}

export interface Milestone {
  id: string;
  year: string;
  title: string;
  description: string;
}

export interface VolunteerApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  interests: string[];
  availability: string;
  message: string;
  status: 'pending' | 'approved' | 'declined';
  submittedAt: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  seatsLeft: number;
  totalSeats: number;
  description: string;
  image: string;
}

export interface EventRegistration {
  id: string;
  eventId: string;
  eventTitle: string;
  name: string;
  email: string;
  phone: string;
  ticketCode: string;
  registeredAt: string;
}
