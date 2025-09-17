import NextAuth from "next-auth/next";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import BookingUser from "@/app/models/bookinguser";
import { connectMongoDB } from "@/app/lib/mongodb";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {},

      async authorize(credentials) {
        const { email, password } = credentials;

        try {
          await connectMongoDB();
          const user = await BookingUser.findOne({ email });
          if (!user) {
            return null;
          }
          const passwordsMatch = await bcrypt.compare(password, user.password);
          if (!passwordsMatch) {
            return null;
          }

          return user;
        } catch (error) {
          console.log(error);
        }
      },
    }),
  ],

  callbacks: {
    jwt({ token, user }) {
      // If a user is authenticated, store userId and username in the token
      if (user) {
        token.userId = user.userId;
        token.username = user.username;  // Add username to the token
      }
      return token;
    },
    session({ session, token }) {
      // Attach userId and username to the session
      session.user.userId = token.userId;
      session.user.username = token.username;  // Add username to the session
      return session;
    },
  },

  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 12, // Set the session expiration time to 1 hour (in seconds)
  },

  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/",
    signOut: "/",
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
