import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import ChatInterface from "@/components/communications/chat-interface";
import { chatLog, member } from "@/lib/mock-data";

export default function CommunicationsPage() {
  return (
    <div className="flex h-full flex-col">
      <Card className="flex-1">
        <CardHeader>
          <CardTitle>Communication Log</CardTitle>
          <CardDescription>
            A log of all interactions between {member.name} and the Elyx team.
          </CardDescription>
        </CardHeader>
        <CardContent className="h-[calc(100vh-14rem)]">
            <ChatInterface messages={chatLog} />
        </CardContent>
      </Card>
    </div>
  );
}
