import type { Member, HealthEvent, CurrentStatusItem, ChatMessage, Decision, Metric } from './types';

export const member: Member = {
  id: 'usr_001',
  name: 'Alex Johnson',
  age: 42,
  persona: 'A busy executive trying to balance a high-stress job with personal health goals. Tech-savvy and data-driven, but time-poor. Primary goals are stress reduction and improving cardiovascular fitness.',
  avatarUrl: 'https://i.pravatar.cc/150?u=alexjohnson',
};

export const healthEvents: HealthEvent[] = [
  { id: 'evt_001', date: '2024-01-15', type: 'Consultation', title: 'Initial Consultation', responsible: 'Dr. Evans', details: 'Discussed health goals, medical history, and established baseline.', value: 10 },
  { id: 'evt_002', date: '2024-01-20', type: 'Test', title: 'Blood Panel', responsible: 'LabCorp', details: 'Comprehensive blood test.', value: 20 },
  { id: 'evt_003', date: '2024-02-05', type: 'Intervention', title: 'Nutrition Plan Started', responsible: 'Coach Sarah', details: 'Introduced to a Mediterranean diet.', value: 30 },
  { id: 'evt_004', date: '2024-02-15', type: 'Wearable', title: 'Oura Ring Data Sync', responsible: 'System', details: 'Avg. Sleep Score: 78', value: 78 },
  { id: 'evt_005', date: '2024-03-10', type: 'Consultation', title: 'Follow-up on Diet', responsible: 'Coach Sarah', details: 'Positive feedback, minor adjustments made.', value: 40 },
  { id: 'evt_006', date: '2024-04-01', type: 'Intervention', title: 'New Fitness Regimen', responsible: 'Coach Mike', details: 'Started HIIT program 3x/week.', value: 50 },
  { id: 'evt_007', date: '2024-05-18', type: 'Test', title: 'Stress Test (ECG)', responsible: 'Dr. Evans', details: 'Results show improved cardiovascular response.', value: 60 },
  { id: 'evt_008', date: '2024-06-20', type: 'Wearable', title: 'Oura Ring Data Sync', responsible: 'System', details: 'Avg. Sleep Score: 85', value: 85 },
  { id: 'evt_009', date: '2024-07-15', type: 'Consultation', title: '6-Month Review', responsible: 'Dr. Evans', details: 'Significant progress towards goals.', value: 70 },
  { id: 'evt_010', date: '2024-08-05', type: 'Intervention', title: 'Mindfulness Practice', responsible: 'Coach Sarah', details: 'Introduced 10-min daily meditation.', value: 80 },
];

export const currentStatus: CurrentStatusItem[] = [
    { metric: "Resting Heart Rate", value: "62", change: "-8%", unit: "bpm" },
    { metric: "Sleep Score", value: "85", change: "+12%", unit: "/100" },
    { metric: "VO2 Max", value: "45", change: "+15%", unit: "mL/kg/min" },
    { metric: "Stress Level", value: "Low", change: "-25%", unit: "" },
    { metric: "Blood Pressure", value: "120/80", change: "-5%", unit: "mmHg" },
    { metric: "HRV", value: "55", change: "+10%", unit: "ms" },
    { metric: "Body Fat %", value: "18", change: "-2%", unit: "%" },
    { metric: "Active Calories", value: "500", change: "+20%", unit: "kcal" },
];

export const chatLog: ChatMessage[] = [
  { id: 'msg_001', sender: 'Elyx Team', timestamp: '2024-02-05 09:00', content: 'Hi Alex, Coach Sarah here! Excited to kick off your new nutrition plan. How are you feeling about it?', avatarUrl: 'https://i.pravatar.cc/150?u=sarah' },
  { id: 'msg_002', sender: 'Member', timestamp: '2024-02-05 09:15', content: 'Morning Sarah! A bit nervous but mostly excited. The meal prep looks intense.', avatarUrl: member.avatarUrl },
  { id: 'msg_003', sender: 'Elyx Team', timestamp: '2024-02-05 09:20', content: 'Totally understandable! Let\'s start with just 3 days of prep this week and see how it goes. No pressure.', avatarUrl: 'https://i.pravatar.cc/150?u=sarah' },
  { id: 'msg_004', sender: 'Member', timestamp: '2024-02-08 18:30', content: 'The salmon was amazing! I actually feel more energetic.', avatarUrl: member.avatarUrl },
  { id: 'msg_005', sender: 'Elyx Team', timestamp: '2024-04-01 10:00', content: 'Alex, Coach Mike checking in. Your new HIIT workout is in your app. Remember to warm up properly!', avatarUrl: 'https://i.pravatar.cc/150?u=mike' },
  { id: 'msg_006', sender: 'Member', timestamp: '2024-04-02 08:00', content: 'Just did the first HIIT session. Tough but felt great after. Pushed myself a little.', avatarUrl: member.avatarUrl },
];

export const decisions: Decision[] = [
  { id: 'dec_001', date: '2024-02-01', title: 'Start Mediterranean Diet', decisionText: 'Based on Alex\'s goal of improving cardiovascular health and the results from his initial blood panel (slightly elevated LDL), a Mediterranean diet was recommended. This diet is well-supported by clinical evidence for heart health.', relatedData: 'Blood Panel Results from 2024-01-20', constraints: 'Client is time-poor, so meal plans need to be simple and allow for batch cooking.' },
  { id: 'dec_002', date: '2024-03-25', title: 'Introduce HIIT Program', decisionText: 'After a month of consistent nutritional improvements, Alex reported higher energy levels. To leverage this and accelerate progress towards his cardiovascular fitness goal, a High-Intensity Interval Training (HIIT) program was designed. This is efficient for a time-poor executive.', relatedData: 'Member feedback from 2024-03-10 consultation, Oura Ring activity data.', constraints: 'Program must be adaptable for home or hotel gym environments due to frequent travel.' },
  { id: 'dec_003', date: '2024-08-01', title: 'Implement Mindfulness Practice', decisionText: 'While physical metrics have improved, Alex still reports high levels of work-related stress. Oura ring data shows variable sleep quality tied to work deadlines. A daily 10-minute mindfulness meditation practice was introduced to directly address the stress reduction goal.', relatedData: 'Oura Ring Sleep/Readiness scores, self-reported stress levels in chat.', constraints: 'Practice must be short and accessible via a mobile app for consistency.' },
];

export const metrics: Metric[] = [
  { month: 'Jan', doctorHours: 2, coachHours: 1 },
  { month: 'Feb', doctorHours: 0.5, coachHours: 4 },
  { month: 'Mar', doctorHours: 1, coachHours: 3 },
  { month: 'Apr', doctorHours: 0.5, coachHours: 5 },
  { month: 'May', doctorHours: 2, coachHours: 2 },
  { month: 'Jun', doctorHours: 0, coachHours: 4 },
  { month: 'Jul', doctorHours: 1.5, coachHours: 3 },
  { month: 'Aug', doctorHours: 0.5, coachHours: 4 },
];
