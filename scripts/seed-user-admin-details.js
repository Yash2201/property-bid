import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../src/auth/model.js";

dotenv.config();

const USER_PASSWORD = "User@123";
const ADMIN_PASSWORD = "Admin@123";
const BCRYPT_SALT_ROUNDS = 10;

const makeSavedLocation = (index) => {
  const lat = (23.0200 + index * 0.011).toFixed(6);
  const long = (72.5700 + index * 0.013).toFixed(6);
  return `${lat},${long}`;
};

const buildUsers = () => {
  const regularUsers = Array.from({ length: 20 }, (_, index) => ({
    name: `Fake User ${index + 1}`,
    email: `fake.user${index + 1}@example.com`,
    role: "user",
    savedLocations: makeSavedLocation(index + 1),
    plainPassword: USER_PASSWORD,
  }));

  const adminUsers = Array.from({ length: 5 }, (_, index) => ({
    name: `Fake Admin ${index + 1}`,
    email: `fake.admin${index + 1}@example.com`,
    role: "admin",
    savedLocations: makeSavedLocation(index + 21),
    plainPassword: ADMIN_PASSWORD,
  }));

  return [...regularUsers, ...adminUsers];
};

const hashUsersPasswords = async(users) => {
  return Promise.all(
    users.map(async({ plainPassword, ...user }) => ({
      ...user,
      password: await bcrypt.hash(plainPassword, BCRYPT_SALT_ROUNDS),
    }))
  );
};

const seedUserAdminDetails = async() => {
  if (!process.env.DB_URL) {
    throw new Error("DB_URL is not configured.");
  }

  await mongoose.connect(process.env.DB_URL);

  const users = await hashUsersPasswords(buildUsers());
  const seedResult = await User.bulkWrite(
    users.map((user) => ({
      updateOne: {
        filter: {
          $or: [
            { email: user.email },
            { name: user.name, role: user.role },
          ],
        },
        update: {
          $set: user,
        },
        upsert: true,
      },
    }))
  );

  console.log(`Seeded ${users.length} fake user/admin records.`);
  console.log("Breakdown: 20 users, 5 admins.");
  console.log(`User password: ${USER_PASSWORD}`);
  console.log(`Admin password: ${ADMIN_PASSWORD}`);
  console.log(`Inserted: ${seedResult.upsertedCount}, updated: ${seedResult.modifiedCount}`);

  await mongoose.disconnect();
};

seedUserAdminDetails().catch(async(error) => {
  console.error("Failed to seed fake user/admin records:", error.message);
  await mongoose.disconnect();
  process.exit(1);
});
