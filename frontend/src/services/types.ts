export type Stance = "REGULAR" | "GOOFY";

export interface UserType {
  id: number;
  username: string;
  email: string;
  age: number | null;
  hometown: string | null;
  stance: Stance;
  role: "USER" | "ADMIN";
  profileImage: string | null;
}

export interface SignUpUser {
  username: string;
  email: string;
  password: string;
  age?: number;
  hometown?: string;
  stance?: Stance;
}

export interface LoginUser {
  email: string;
  password: string;
}

export interface EditUserData {
  username?: string;
  age?: number;
  hometown?: string;
  stance?: Stance;
  image?: File | null;
  deleteImage?: boolean;
}

export interface ForgotPasswordData {
  email: string;
}

export interface ResetPasswordData {
  resetToken: string;
  newPassword: string;
  confirmPassword: string;
}
export interface StreetImage {
  id: number;
  url: string;
}

export interface StreetSpot {
  id: number;
  name: string;
  spotType: string;
  description: string;
  bestTimeType: string;
  parkingType: string;
  surfaceType: string;
  pedestriansType: string;
  latitude: number;
  longitude: number;
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
  updatedAt: string;
  createdById: number | null;
  images: StreetImage[];
  createdBy: {
    id: number;
    username: string;
    profileImageUrl: string | null;
  } | null;
}

export interface StreetListResponse {
  data: StreetSpot[];
  total: number;
  page: number;
  totalPages: number;
}

export interface CheckIn {
  id: number;
  streetId: number;
  userId: number;
  createdAt: string;
  user?: { id: number; username: string; profileImageUrl: string | null };
}

export interface CreateStreetSpotData {
  name: string;
  spotType: string;
  bestTimeType: string;
  parkingType: string;
  surfaceType: string;
  pedestriansType: string;
  description?: string;
  latitude: number;
  longitude: number;
  images: File[];
}

export interface AdminUser extends Omit<UserType, "profileImage"> {
  isBlocked: boolean;
  profileImageUrl: string | null;
}

export interface FavoritePayload {
  streetSpotId: number;
  favorite?: boolean;
}

export interface PaginationParams {
  limit?: number;
  offset?: number;
}

export interface StreetFavorite {
  id: number;
  userId: number;
  streetSpotId: number;
  createdAt: string;
  streetSpot: Omit<StreetSpot, "createdBy">;
}

export interface FavoritesResponse {
  data: StreetFavorite[];
  total: number;
  limit: number;
  offset: number;
  nextPage: number | null;
}

export interface EventItem {
  id: number;
  title: string | null;
  description: string;
  date: string; // 'YYYY-MM-DD'
  createdAt: string;
  updatedAt: string;
}

export interface CreateEventData {
  title?: string;
  description: string;
  date: string;
}

export type UpdateEventData = Partial<CreateEventData>;

export type UpdateEventVariables = UpdateEventData & { id: number };

export interface ArticleImageItem {
  id: number;
  url: string;
}

export interface ArticleItem {
  id: number;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  images: ArticleImageItem[];
}

export interface CreateArticleData {
  title: string;
  description: string;
  images: File[];
}

export interface UpdateArticleVariables {
  id: number;
  title?: string;
  description?: string;
  images?: File[];
}

export interface DeleteArticleImageVariables {
  articleId: number;
  imageId: number;
}
