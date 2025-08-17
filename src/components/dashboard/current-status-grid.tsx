import type { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { CurrentStatusItem } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface CurrentStatusGridProps {
  statusItems: CurrentStatusItem[];
  onMetricChange: (index: number, field: keyof CurrentStatusItem, value: string) => void;
  className?: string;
}

const CurrentStatusGrid: FC<CurrentStatusGridProps> = ({ statusItems, onMetricChange, className }) => {
  return (
    <div className={cn('grid grid-cols-1 gap-4 md:grid-cols-2', className)}>
      {statusItems.map((item, index) => (
        <Card key={item.metric}>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium">{item.metric}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
             <div className="grid grid-cols-2 gap-2">
                <div>
                    <Label htmlFor={`value-${index}`} className="text-xs text-muted-foreground">Value</Label>
                    <Input 
                        id={`value-${index}`}
                        value={item.value}
                        onChange={(e) => onMetricChange(index, 'value', e.target.value)}
                        className="text-lg font-bold p-1 h-8"
                    />
                </div>
                 <div>
                    <Label htmlFor={`unit-${index}`} className="text-xs text-muted-foreground">Unit</Label>
                    <Input 
                        id={`unit-${index}`}
                        value={item.unit}
                        onChange={(e) => onMetricChange(index, 'unit', e.target.value)}
                        className="p-1 h-8"
                    />
                </div>
            </div>
             <div>
                <Label htmlFor={`change-${index}`} className="text-xs text-muted-foreground">Change (vs last month)</Label>
                <Input 
                    id={`change-${index}`}
                    value={item.change}
                    onChange={(e) => onMetricChange(index, 'change', e.target.value)}
                    className="p-1 h-8"
                />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default CurrentStatusGrid;
