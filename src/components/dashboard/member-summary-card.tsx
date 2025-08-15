import type { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Member } from '@/lib/types';
import { cn } from '@/lib/utils';
import { User } from 'lucide-react';

interface MemberSummaryCardProps {
  member: Member;
  className?: string;
}

const MemberSummaryCard: FC<MemberSummaryCardProps> = ({ member, className }) => {
  return (
    <Card className={cn("flex flex-col", className)}>
      <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src={member.avatarUrl} alt={member.name} />
          <AvatarFallback>
            {member.name.split(' ').map((n) => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div className="grid gap-1">
          <CardTitle>{member.name}</CardTitle>
          <p className="text-sm text-muted-foreground">{member.age} years old</p>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex items-start gap-3">
          <User className="h-5 w-5 flex-shrink-0 text-primary mt-1" />
          <p className="text-sm text-muted-foreground">{member.persona}</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default MemberSummaryCard;
