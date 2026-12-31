import { cookies } from "next/headers";

import { mails } from "./_components/data";
import { MailComponent } from "./_components/mail";
import { formatMailDates } from "./_components/mail-dates";
import { getMailLayout, MAIL_LAYOUT_COOKIE } from "./_components/mail-layout-config";

export const metadata = { title: "Email Inbox" };

export default async function Page() {
  const layoutCookie = (await cookies()).get(MAIL_LAYOUT_COOKIE)?.value;
  const now = new Date();
  const messages = mails.map((mail) => ({ ...mail, ...formatMailDates(mail.receivedAt, now) }));

  return (
    <div className="h-dvh min-h-0 overflow-hidden">
      <MailComponent mails={messages} defaultLayout={getMailLayout(layoutCookie)} />
    </div>
  );
}
