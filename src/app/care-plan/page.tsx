import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { member } from "@/lib/mock-data";

export default function CarePlanPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Dynamic Care Plan</CardTitle>
        <CardDescription>
          An AI-generated, dynamic care plan for {member.name}.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>Care plan content will be generated here.</p>
      </CardContent>
    </Card>
  );
}
