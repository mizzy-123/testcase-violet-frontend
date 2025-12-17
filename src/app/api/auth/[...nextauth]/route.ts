import { ILoginResponse } from "@/types/auth";
import axios from "axios";
import NextAuth from "next-auth/next";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          console.log(credentials);
          const res = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/login`,
            {
              email: credentials?.email,
              password: credentials?.password,
            }
          );

          console.log("loginResponse: ", res);

          const responseData: ILoginResponse = res.data;

          if (res.status === 200 && responseData.code === 200) {
            return {
              id: responseData.data.id,
              name: responseData.data.name,
              email: responseData.data.email,
              accessToken: responseData.data.access_token,
            };
          }
          return null;
        } catch (error) {
          console.error("Authorize error:", error);
          console.log("error next login", error);
          return null;
        }
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.accessToken = user.accessToken;
      }

      return token;
    },
    async session({ session, token }) {
      session.id = token.id;
      session.name = token.name;
      session.email = token.email;
      session.accessToken = token.accessToken;
      return session;
    },
  },

  pages: {
    signIn: "/login",
  },
  debug: process.env.NODE_ENV === "development", // Lebih baik nonaktifkan debug di produksi
});

export { handler as GET, handler as POST };
