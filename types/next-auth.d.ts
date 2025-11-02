import NextAuth from 'next-auth'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      email: string
      name: string
      generation: string
      position: string
      avatar?: string
    }
  }

  interface User {
    id: string
    email: string
    name: string
    generation: string
    position: string
    avatar?: string
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    generation: string
    position: string
    avatar?: string
  }
}
