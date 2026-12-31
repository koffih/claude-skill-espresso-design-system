
import { Chat } from "./_components/chat";
import { conversations } from "./_components/data";

export const metadata = { title: "Customer Support Chat" };

export default function Page() {
  return <Chat conversations={conversations} />;
}
