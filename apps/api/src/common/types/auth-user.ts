/** JWT-authenticated user attached to Express requests. */
export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}
