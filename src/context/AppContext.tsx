import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";
import {
  AppState,
  Cause,
  Crew,
  Mode,
  Opportunity,
  Skill,
  TimingMode,
  LocationPreference,
} from "@/types";
import { defaultCrew, opportunities } from "@/data/mockData";

interface AppContextValue extends AppState {
  hydrated: boolean;
  completeFirstLaunch: () => void;
  completeOnboarding: () => void;
  setName: (value: string) => void;
  setContact: (value: string) => void;
  toggleSkill: (value: Skill) => void;
  toggleCause: (value: Cause) => void;
  setMode: (value: Mode) => void;
  setTimeAmount: (value: number) => void;
  setTiming: (value: TimingMode) => void;
  setActiveCrew: (crew: Crew | null) => void;
  setSelectedOpportunity: (opportunity: Opportunity | null) => void;
  createCrew: (name: string) => void;
  joinCrew: (code: string) => boolean;
  startPoll: () => void;
  castVote: (optionId: string) => void;
  confirmSoloBooking: () => void;
  confirmCrewBooking: () => void;
  setCalendarConnected: (value: boolean) => void;
  setNotificationsEnabled: (value: boolean) => void;
  setLocationPreference: (value: LocationPreference) => void;
  toggleSavedOpportunity: (opportunityId: string) => void;
  markMatchSearchStarted: () => void;
  resetDemo: () => void;
}

const STORAGE_KEY = "doable.app-state.v2";

const initialState: AppState = {
  firstLaunchComplete: false,
  onboardingComplete: false,
  name: "",
  contact: "",
  skills: [],
  causes: [],
  mode: "solo",
  timeAmount: 30,
  timing: "right-now",
  activeCrew: null,
  selectedOpportunity: null,
  poll: null,
  bookings: [],
  hours: 0,
  tasks: 0,
  calendarConnected: false,
  notificationsEnabled: false,
  locationPreference: "either",
  savedOpportunityIds: [],
  matchSearchStarted: false,
};

const AppContext = createContext<AppContextValue | null>(null);

const voteSequence = ["pack-food", "sort-donations", "beach-cleanup", "pack-food"];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function hydrate() {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored && mounted) {
          const parsed = JSON.parse(stored) as Partial<AppState>;
          setState((current) => ({ ...current, ...parsed }));
        }
      } catch {
        // A corrupt local snapshot should never prevent the app from opening.
      } finally {
        if (mounted) setHydrated(true);
      }
    }

    hydrate();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {
      // The in-memory experience remains functional if local persistence fails.
    });
  }, [hydrated, state]);

  const completeFirstLaunch = () =>
    setState((prev) => ({ ...prev, firstLaunchComplete: true }));
  const completeOnboarding = () =>
    setState((prev) => ({ ...prev, onboardingComplete: true }));

  const setName = (value: string) =>
    setState((prev) => ({ ...prev, name: value }));
  const setContact = (value: string) =>
    setState((prev) => ({ ...prev, contact: value }));
  const toggleSkill = (value: Skill) =>
    setState((prev) => ({
      ...prev,
      skills: prev.skills.includes(value)
        ? prev.skills.filter((item) => item !== value)
        : [...prev.skills, value],
    }));

  const toggleCause = (value: Cause) =>
    setState((prev) => ({
      ...prev,
      causes: prev.causes.includes(value)
        ? prev.causes.filter((item) => item !== value)
        : [...prev.causes, value],
    }));

  const setMode = (value: Mode) =>
    setState((prev) => ({
      ...prev,
      mode: value,
      timing: prev.mode === value ? prev.timing : value === "crew" ? "this-week" : "right-now",
    }));

  const setTimeAmount = (value: number) =>
    setState((prev) => ({ ...prev, timeAmount: value }));
  const setTiming = (value: TimingMode) =>
    setState((prev) => ({ ...prev, timing: value }));
  const setActiveCrew = (crew: Crew | null) =>
    setState((prev) => ({ ...prev, activeCrew: crew }));
  const setSelectedOpportunity = (opportunity: Opportunity | null) =>
    setState((prev) => ({ ...prev, selectedOpportunity: opportunity }));

  const createCrew = (name: string) => {
    const crew: Crew = {
      id: `${name.toLowerCase().replace(/\s+/g, "-")}-crew`,
      name,
      code: "DOABLE26",
      members: ["Amina", "Jordan", "Tariq", "Riley", "Sofia"],
    };
    setState((prev) => ({ ...prev, activeCrew: crew, mode: "crew" }));
  };

  const joinCrew = (code: string) => {
    const normalized = code.trim().toUpperCase();
    if (normalized === "DOABLE26") {
      setState((prev) => ({ ...prev, activeCrew: defaultCrew, mode: "crew" }));
      return true;
    }
    return false;
  };

  const startPoll = () => {
    const votes: Record<string, number> = {};
    const firstThree = opportunities.slice(0, 3).map((item) => item.id);
    firstThree.forEach((id) => {
      votes[id] = 0;
    });
    setState((prev) => ({
      ...prev,
      poll: {
        optionId: null,
        votes,
        totalVotes: 0,
        winnerId: null,
        status: "open",
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      },
    }));
  };

  const castVote = (optionId: string) => {
    if (!state.poll) return;
    const newVotes = { ...state.poll.votes };
    newVotes[optionId] = (newVotes[optionId] ?? 0) + 1;
    const totalVotes = state.poll.totalVotes + 1;
    setState((prev) => ({
      ...prev,
      poll: {
        ...prev.poll!,
        optionId,
        votes: newVotes,
        totalVotes,
      },
    }));
    voteSequence.forEach((id, index) => {
      setTimeout(
        () => {
          setState((current) => {
            if (!current.poll) return current;
            const nextVotes = { ...current.poll.votes };
            nextVotes[id] = (nextVotes[id] ?? 0) + 1;
            const nextTotal = current.poll.totalVotes + 1;
            const highest = Math.max(...Object.values(nextVotes));
            const leaders = Object.entries(nextVotes)
              .filter(([, count]) => count === highest)
              .map(([option]) => option);
            const pollComplete = nextTotal >= Math.max(1, current.activeCrew?.members.length ?? 5);
            const winnerId = pollComplete && leaders.length === 1 ? leaders[0] : null;
            return {
              ...current,
              poll: {
                ...current.poll,
                votes: nextVotes,
                totalVotes: nextTotal,
                winnerId: winnerId ?? current.poll.winnerId,
                status: pollComplete ? (leaders.length === 1 ? "complete" : "tied") : "open",
              },
            };
          });
        },
        400 * (index + 1),
      );
    });
  };

  const confirmSoloBooking = () => {
    if (!state.selectedOpportunity) return;
    const booking = {
      id: `solo-${state.selectedOpportunity.id}-${Date.now()}`,
      opportunityId: state.selectedOpportunity.id,
      mode: "solo" as const,
      durationMinutes: state.selectedOpportunity.durationMinutes,
      date: new Date().toISOString(),
    };
    setState((prev) => ({
      ...(prev.bookings.some((item) => item.opportunityId === booking.opportunityId && item.mode === "solo")
        ? prev
        : {
            ...prev,
            bookings: [...prev.bookings, booking],
            hours: Math.round((prev.hours + booking.durationMinutes / 60) * 10) / 10,
            tasks: prev.tasks + 1,
          }),
    }));
  };

  const confirmCrewBooking = () => {
    if (!state.selectedOpportunity || !state.activeCrew) return;
    const booking = {
      id: `crew-${state.selectedOpportunity.id}-${Date.now()}`,
      opportunityId: state.selectedOpportunity.id,
      mode: "crew" as const,
      durationMinutes: state.selectedOpportunity.durationMinutes,
      date: new Date().toISOString(),
      crewName: state.activeCrew.name,
    };
    setState((prev) => ({
      ...(prev.bookings.some((item) => item.opportunityId === booking.opportunityId && item.mode === "crew")
        ? prev
        : {
            ...prev,
            bookings: [...prev.bookings, booking],
            hours: Math.round((prev.hours + booking.durationMinutes / 60) * 10) / 10,
            tasks: prev.tasks + 1,
          }),
    }));
  };

  const setCalendarConnected = (value: boolean) =>
    setState((prev) => ({ ...prev, calendarConnected: value }));
  const setNotificationsEnabled = (value: boolean) =>
    setState((prev) => ({ ...prev, notificationsEnabled: value }));
  const setLocationPreference = (value: LocationPreference) =>
    setState((prev) => ({ ...prev, locationPreference: value }));
  const toggleSavedOpportunity = (opportunityId: string) =>
    setState((prev) => ({
      ...prev,
      savedOpportunityIds: prev.savedOpportunityIds.includes(opportunityId)
        ? prev.savedOpportunityIds.filter((id) => id !== opportunityId)
        : [...prev.savedOpportunityIds, opportunityId],
    }));
  const markMatchSearchStarted = () =>
    setState((prev) => ({ ...prev, matchSearchStarted: true }));

  const resetDemo = () => setState(initialState);

  const value: AppContextValue = {
    ...state,
    hydrated,
    completeFirstLaunch,
    completeOnboarding,
    setName,
    setContact,
    toggleSkill,
    toggleCause,
    setMode,
    setTimeAmount,
    setTiming,
    setActiveCrew,
    setSelectedOpportunity,
    createCrew,
    joinCrew,
    startPoll,
    castVote,
    confirmSoloBooking,
    confirmCrewBooking,
    setCalendarConnected,
    setNotificationsEnabled,
    setLocationPreference,
    toggleSavedOpportunity,
    markMatchSearchStarted,
    resetDemo,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("AppContext must be used within AppProvider");
  }
  return context;
}
