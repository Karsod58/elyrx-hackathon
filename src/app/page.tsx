import { member, healthEvents, currentStatus } from '@/lib/mock-data';
import DashboardClient from '@/components/dashboard/dashboard-client';

export default function DashboardPage() {
  // In a real app, you would fetch this data from an API
  const memberData = member;
  const eventsData = healthEvents;
  const statusData = currentStatus;

  return (
    <DashboardClient
      member={memberData}
      events={eventsData}
      currentStatus={statusData}
    />
  );
}
