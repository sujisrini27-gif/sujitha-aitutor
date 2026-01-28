export type Review = {
  id: string;
  name: string;
  avatarUrl: string;
  rating: number;
  comment: string;
};

export type Tutor = {
  id: string;
  name: string;
  avatarUrl: string;
  imageUrl: string;
  headline: string;
  subjects: string[];
  rating: number;
  reviewCount: number;
  reviews: Review[];
  bio: string;
  qualifications: string[];
  availability: string[];
  pricePerHour: number;
};

export type Session = {
  id: string;
  tutor: Pick<Tutor, 'id' | 'name' | 'avatarUrl'>;
  studentName: string;
  subject: string;
  date: string;
  time: string;
  duration: number; // in minutes
  status: 'upcoming' | 'completed' | 'cancelled';
};
