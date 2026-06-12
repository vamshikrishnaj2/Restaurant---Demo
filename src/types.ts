/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  isPopular?: boolean;
  isVeg?: boolean;
  spicyLevel?: 0 | 1 | 2 | 3;
}

export interface SpecialOffer {
  id: string;
  title: string;
  description: string;
  discount: string;
  code: string;
  badge: string;
  bgGradient: string;
}

export interface Testimony {
  id: string;
  name: string;
  role: string;
  review: string;
  rating: number;
  image: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  createdAt: string;
}

export interface ClubMember {
  id: string;
  name: string;
  phone: string;
  email: string;
  dob: string;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  category: 'food' | 'dining' | 'kitchen' | 'events';
  title: string;
  image: string;
}
