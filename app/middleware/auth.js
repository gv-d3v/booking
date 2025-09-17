import { getSession } from "next-auth/react";

export default async function auth(req, res, next) {
  const session = await getSession({ req });

  if (!session) {
    res.writeHead(302, { Location: "/" });
    res.end();
    return;
  }

  return next();
}
