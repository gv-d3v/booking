export {default} from 'next-auth/middleware'
//"/api/:path*"
export const config = {matcher: ["/profile", "/profile/:path*"]}
