export interface User {
  id: string;
  publicKey: string;
  name?: string;
}

export interface Ticket {
  id: string;
  eventId: string;
  ownerId: string;
  purchaseDate: string;
  isValid: boolean;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  price: number;
  imageUrl?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
  error: string | null;
}
