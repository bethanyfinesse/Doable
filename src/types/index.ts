export type Skill =
  | "Tutoring"
  | "Organizing"
  | "Design"
  | "Tech"
  | "Driving"
  | "Cooking"
  | "Cleanup"
  | "Just time";

export type Cause =
  | "Kids"
  | "Hunger"
  | "Seniors"
  | "Animals"
  | "Environment"
  | "Community"
  | "Faith"
  | "Education"
  | "Mental health";

export type TimingMode =
  | "right-now"
  | "today"
  | "this-week"
  | "next-week"
  | "next-month"
  | "custom";

export type Mode = "solo" | "crew";

export type LocationPreference = "nearby" | "remote" | "either";

export type PollStatus = "draft" | "open" | "complete" | "tied" | "expired" | "failed";

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  durationMinutes: number;
  skill: Skill | "Anyone";
  cause: Cause;
  location: string;
  remote: boolean;
  description: string;
  whoItHelps: string;
  instructions: string;
  dateTime?: string;
  accessibilityInfo?: string;
  whatToBring?: string;
  organizationInfo?: string;
  cancellationPolicy?: string;
  contactInfo?: string;
  crewFriendly: boolean;
  color: "dooey" | "belle" | "sun" | "grow" | "pink";
}

export interface Crew {
  id: string;
  name: string;
  code: string;
  members: string[];
}

export interface Booking {
  id: string;
  opportunityId: string;
  mode: Mode;
  durationMinutes: number;
  date: string;
  crewName?: string;
}

export interface PollState {
  optionId: string | null;
  votes: Record<string, number>;
  totalVotes: number;
  winnerId: string | null;
  status: PollStatus;
  expiresAt: string;
}

export interface AppState {
  firstLaunchComplete: boolean;
  onboardingComplete: boolean;
  name: string;
  contact: string;
  skills: Skill[];
  causes: Cause[];
  mode: Mode;
  timeAmount: number;
  timing: TimingMode;
  activeCrew: Crew | null;
  selectedOpportunity: Opportunity | null;
  poll: PollState | null;
  bookings: Booking[];
  hours: number;
  tasks: number;
  calendarConnected: boolean;
  notificationsEnabled: boolean;
  locationPreference: LocationPreference;
  savedOpportunityIds: string[];
  matchSearchStarted: boolean;
}
