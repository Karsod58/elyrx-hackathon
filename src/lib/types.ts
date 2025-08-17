export interface Member {
  id: string;
  name: string;
  age: number;
  persona: string;
  avatarUrl: string;
  currentStatus: CurrentStatusItem[];
}

export interface HealthEvent {
  id: string;
  date: string;
  type: 'Consultation' | 'Test' | 'Intervention' | 'Wearable';
  title: string;
  responsible: string;
  details: string;
  value?: number;
}

export interface CurrentStatusItem {
  metric: string;
  value: string;
  change: string;
  unit: string;
}

export interface ChatMessage {
  id: string;
  sender: 'Member' | 'Elyx Team';
  timestamp: string;
  content: string;
  avatarUrl: string;
  memberId: string;
}

export interface Decision {
  id: string;
  date: string;
  title: string;
  decisionText: string;
  relatedData: string;
  constraints: string;
}

export interface Metric {
  month: string;
  doctorHours: number;
  coachHours: number;
}

export interface CarePlan {
  introduction: string;
  sections: CarePlanSection[];
}

export interface CarePlanSection {
  title: string;
  content: string;
  tasks: CarePlanTask[];
}

export interface CarePlanTask {
  id: string;
  description: string;
  isCompleted: boolean;
}
