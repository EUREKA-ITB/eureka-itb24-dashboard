import bcrypt from "bcryptjs";

export default function hashPassword(unhashed: string) {
  return bcrypt.hash(unhashed, 10).then((hashed) => hashed);
}
