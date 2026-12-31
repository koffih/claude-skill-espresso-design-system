
import { Roles } from "./_components/roles";
import { roles } from "./_components/roles-table/data";

export const metadata = { title: "Roles and Permissions" };

export default function Page() {
  return <Roles roles={roles} />;
}
