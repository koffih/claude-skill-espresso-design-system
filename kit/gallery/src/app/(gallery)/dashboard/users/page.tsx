
import { users } from "./_components/data";
import { Users } from "./_components/users";

export const metadata = { title: "User Directory" };

export default function Page() {
  return <Users users={users} />;
}
