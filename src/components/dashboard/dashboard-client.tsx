'use client';

import type { FC } from 'react';
import { useState } from 'react';
import type { DateRange } from 'react-day-picker';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Calendar as CalendarIcon, Save, Search } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import MemberSummaryCard from './member-summary-card';
import CurrentStatusGrid from './current-status-grid';
import HealthJourneyChart from './health-journey-chart';
import type { Member, HealthEvent, CurrentStatusItem } from '@/lib/types';
import { healthEvents } from '@/lib/mock-data';

interface DashboardClientProps {
  member: Member;
  events: HealthEvent[];
  currentStatus: CurrentStatusItem[];
  onMetricChange: (index: number, field: keyof CurrentStatusItem, value: string) => void;
  onSaveMetrics: () => void;
}

const DashboardClient: FC<DashboardClientProps> = ({ member, events, currentStatus, onMetricChange, onSaveMetrics }) => {
  const [date, setDate] = useState<DateRange | undefined>();
  const [searchTerm, setSearchTerm] = useState('');
  const [eventType, setEventType] = useState('all');
  const [responsible, setResponsible] = useState('all');

  const uniqueEventTypes = ['all', ...Array.from(new Set(healthEvents.map(e => e.type)))];
  const uniqueResponsible = ['all', ...Array.from(new Set(healthEvents.map(e => e.responsible)))];
  
  const filteredEvents = events.filter((event) => {
    const eventDate = new Date(event.date);
    const from = date?.from;
    const to = date?.to;
    const dateMatch = !from || !to || (eventDate >= from && eventDate <= to);
    const searchMatch = !searchTerm || event.title.toLowerCase().includes(searchTerm.toLowerCase()) || event.details.toLowerCase().includes(searchTerm.toLowerCase());
    const typeMatch = eventType === 'all' || event.type === eventType;
    const responsibleMatch = responsible === 'all' || event.responsible === responsible;
    return dateMatch && searchMatch && typeMatch && responsibleMatch;
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <MemberSummaryCard member={member} className="lg:col-span-1" />
        <div className="lg:col-span-2 space-y-4">
            <CurrentStatusGrid statusItems={currentStatus} onMetricChange={onMetricChange} />
             <Button onClick={onSaveMetrics}>
                <Save className="mr-2 h-4 w-4" />
                Save Metrics
            </Button>
        </div>
      </div>

      <div className="space-y-4 rounded-lg border bg-card p-4 shadow-sm">
        <h2 className="text-lg font-semibold">Filters</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search events..." className="pl-9" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  id="date"
                  variant={'outline'}
                  className={cn(
                    'justify-start text-left font-normal',
                    !date && 'text-muted-foreground'
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date?.from ? (
                    date.to ? (
                      <>
                        {format(date.from, 'LLL dd, y')} -{' '}
                        {format(date.to, 'LLL dd, y')}
                      </>
                    ) : (
                      format(date.from, 'LLL dd, y')
                    )
                  ) : (
                    <span>Pick a date range</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  initialFocus
                  mode="range"
                  defaultMonth={date?.from}
                  selected={date}
                  onSelect={setDate}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>
          <Select value={eventType} onValueChange={setEventType}>
            <SelectTrigger><SelectValue placeholder="Filter by type" /></SelectTrigger>
            <SelectContent>
              {uniqueEventTypes.map(type => <SelectItem key={type} value={type}>{type === 'all' ? 'All Types' : type}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={responsible} onValueChange={setResponsible}>
            <SelectTrigger><SelectValue placeholder="Filter by team member" /></SelectTrigger>
            <SelectContent>
              {uniqueResponsible.map(person => <SelectItem key={person} value={person}>{person === 'all' ? 'All Members' : person}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button onClick={() => {
              setDate(undefined);
              setSearchTerm('');
              setEventType('all');
              setResponsible('all');
          }} variant="outline">Reset</Button>
        </div>
      </div>
      
      <HealthJourneyChart data={filteredEvents} />
    </div>
  );
};

export default DashboardClient;
