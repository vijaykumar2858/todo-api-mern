import bcrypt from "bcrypt";

export async function passwordHashing(userPassword) {
  const saltRounds = 10; // Typically a value between 10 and 12

  const salt = await bcrypt.genSalt(saltRounds);

  const hashedPassword = await bcrypt.hash(userPassword, salt);

  // Hashing successful, 'hash' contains the hashed password
  return hashedPassword;
}

export async function passwordComparing(password, storedPassword) {
  const passwordMatched = await bcrypt.compare(password, storedPassword);
  return passwordMatched;
}
