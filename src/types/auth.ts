export interface Auth {
  loggedIn: boolean;
  user: User | null;
}

export type User = {
  userId: string;
  userName: string;
};
