import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion } from "@/components/ui/accordion";
import RationaleView from "@/components/decisions/rationale-view";
import { decisions, member } from "@/lib/mock-data";

export default function DecisionsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Decision Rationale</CardTitle>
        <CardDescription>
          An explanation for each key decision made in {member.name}'s health journey.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {decisions.map((decision) => (
            <RationaleView key={decision.id} decision={decision} />
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
