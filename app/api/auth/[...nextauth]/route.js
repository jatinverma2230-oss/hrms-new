


import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { pool } from "@/lib/db";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        const { email, password } = credentials;

        const result = await pool.query(
          "SELECT * FROM users WHERE email=$1",
          [email]
        );

        if (result.rows.length === 0) return null;

        const user = result.rows[0];

        if (password !== user.password) return null;

        return {
          id: user.id.toString(),
          name: user.first_name + " " + user.last_name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
      }
      return token;
    },

    async session({ session, token }) {
      session.user.role = token.role;
      return session;
    },
  },


  events: {

    async signIn({ user }) {

       const today = new Date().toLocaleDateString("en-CA");

      await pool.query(
        `
        INSERT INTO attendance (employee_id,date,login_time)
        VALUES ($1,$2,NOW())
        `,
        [user.id, today]
      );

    },

    async signOut({ token }) {

        const today = new Date().toLocaleDateString("en-CA");

      const result = await pool.query(
        `
    SELECT id
    FROM attendance
    WHERE employee_id = $1 AND date = $2 order by login_time desc limit 1
    `,
        [token.sub, today]
      );

      if (result.rows.length === 0) return;
      try{
      await pool.query(
        `
    UPDATE attendance
    SET logout_time = NOW()
    WHERE employee_id = $1 AND date = $2 AND id = $3
    `,
        [token.sub, today, result?.rows[0]?.id]
      );
      } catch (ex) {
        console.log(ex)
      }

    }
  },

  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: "/",
  },

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };