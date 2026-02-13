import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
constgoogle = Google({

})

export default NextAuth({
  callbacks: {
    session({ session, token, user }) {
      return session // The return type will match the one returned in `useSession()`
    },
  },
  providers: 
})