import { auth } from "@/lib/auth";
import PageWrapper from "../components/Layout/PageWrapper";
import  {prisma} from "@/lib/prisma";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  const  userId = session?.user?.id;

  const unreadCount =  userId
  ? await prisma.notification.count({where: {userId, read: false}})
      : 0;

  return (
    <PageWrapper user={session?.user} unreadCount = {unreadCount}>
      {children}
    </PageWrapper>
  );
}
