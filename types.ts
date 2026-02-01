
export enum UserRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  GUARD = 'GUARD'
}

export type CheckpointType = 'QR' | 'NFC';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Optional because we might not want to send it everywhere in a real app
  role: UserRole;
  assignedLocationIds: string[];
  avatar?: string;
}

export interface Checkpoint {
  id: string;
  name: string;
  locationId: string;
  type: CheckpointType;
  qrCode?: string;
  nfcTag?: string;
  description?: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  managerIds: string[];
  guardIds: string[];
  checkpoints: Checkpoint[];
}

export interface PatrolScan {
  id: string;
  checkpointId: string;
  locationId: string;
  guardId: string;
  timestamp: string;
  remarks?: string;
  synced: boolean;
  scanMethod: CheckpointType;
}

export type PatrolInterval = '15min' | '30min' | '1hr' | '2hr' | 'None';

export interface PatrolSchedule {
  id: string;
  guardId: string;
  locationId: string;
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  frequency: 'Daily' | 'Weekly' | 'Shift';
  interval: PatrolInterval;
  mandatoryCheckpointIds: string[];
}

export interface SmtpConfig {
  host: string;
  port: number;
  user: string;
  pass: string;
  fromEmail: string;
}

export interface NotificationSettings {
  emailEnabled: boolean;
  frequency: 'Real-time' | 'Shift-based' | 'Daily Summary';
  alerts: {
    missedCheckpoints: boolean;
    guardLateArrival: boolean;
    incidentReports: boolean;
    lowBattery: boolean;
  };
}

export interface AppState {
  users: User[];
  locations: Location[];
  schedules: PatrolSchedule[];
  scans: PatrolScan[];
  currentUser: User | null;
  notificationSettings: NotificationSettings;
  smtpConfig: SmtpConfig;
}
