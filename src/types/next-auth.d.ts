import NextAuth, { DefaultSession, DefaultUser } from "next-auth";

declare module "next-auth" {
  interface Session extends DefaultSession {
    id?: string;
    name?: string;
    email?: string;
    accessToken?: string;
  }

  interface User extends DefaultUser {
    id?: string;
    name?: string;
    email?: string;
    accessToken?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    name?: string;
    email?: string;
    accessToken?: string;
  }
}
