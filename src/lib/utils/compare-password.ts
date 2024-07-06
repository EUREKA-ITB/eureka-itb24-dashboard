import bcrypt from "bcryptjs";

export default function comparePassword(unhashed: string, hashed: string) {
  return bcrypt.compare(unhashed, hashed).then((result) => ({
    passwordIsSame: result,
  }));
}
