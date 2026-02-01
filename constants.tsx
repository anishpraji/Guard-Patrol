
import { UserRole, User, Location, PatrolSchedule } from './types';

export const INITIAL_USERS: User[] = [
  {
    id: 'admin-001',
    name: 'System Administrator',
    email: 'admin@s-guard.com',
    password: 'Admin@2025!',
    role: UserRole.ADMIN,
    assignedLocationIds: [],
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin-security'
  }
];

export const INITIAL_LOCATIONS: Location[] = [];

export const INITIAL_SCHEDULES: PatrolSchedule[] = [];
