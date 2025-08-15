import type { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { CurrentStatusItem } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';

interface CurrentStatusGridProps {
  statusItems: CurrentStatusItem[];
  className?: string;
}

const TrendIcon: FC<{ change: string }> = ({ change }) => {
  if (change.startsWith('+')) {
    return <ArrowUp className="h-4 w-4 text-green-500" />;
  }
  if (change.startsWith('-')) {
    return <ArrowDown className="h-4 w-4 text-red-500" />;
  }
  return <Minus className="h-4 w-4 text-muted-foreground" />;
};

const CurrentStatusGrid: FC<CurrentStatusGridProps> = ({ statusItems, className }) => {
  return (
    <div className={cn('grid grid-cols-2 gap-4 md:grid-cols-2', className)}>
      {statusItems.map((item) => (
        <Card key={item.metric}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{item.metric}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {item.value}
              <span className="text-base font-normal text-muted-foreground ml-1">{item.unit}</span>
            </div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendIcon change={item.change} />
              <span className="ml-1">{item.change} from last month</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default CurrentStatusGrid;
