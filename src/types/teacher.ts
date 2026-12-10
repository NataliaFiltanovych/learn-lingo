export interface Teacher {
  id: string;
  name: string;
  surname: string;
  languages: string[];
  levels: string[];
  rating: number;
  price_per_hour: number;
  lessons_done: number;
  avatar_url: string;
  lesson_info: string;
  experience: string;
  conditions: string[];
  reviews?: {
    reviewer_name: string;
    reviewer_rating: number;
    comment: string;
  }[];
}

export interface TeacherFiltersState {
  language: string;
  level: string;
  maxPrice: number | "";
}
