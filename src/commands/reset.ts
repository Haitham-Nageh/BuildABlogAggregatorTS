import { deleteAllUsers } from "../lib/db/queries/users";

export async function handlerReset() {
  try {
    await deleteAllUsers();
    console.log("Database reset.");
    process.exit(0);
  } catch (err) {
    console.error("Failed to reset database.");
    process.exit(1);
  }
}
