import { getUsers } from "../lib/db/queries/users";
import { getUser } from "../config";

export async function handlerUsers(cmdName: string, ...args: string[]) {
  const currentUserName = getUser();
  const usersList = await getUsers();

  for (const user of usersList) {
    const name = user.name;
    if (name === currentUserName) {
      console.log(`* ${name} (current)`);
    } else {
      console.log(`* ${name}`);
    }
  }
}

