import React, { createContext, useContext, useMemo, useState } from "react";
import {
  AppState,
  Cause,
  Crew,
  Mode,
  Opportunity,
  Skill,
  TimingMode,
} from "@/types";
import { defaultCrew, opportunities } from "@/data/mockData";

interface AppContextValue extends AppState {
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
  resetDemo: () => void;
}

const initialState: AppState = {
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
  hours: 24.5,
  tasks: 18,
};

const AppContext = createContext<AppContextValue | null>(null);

const voteSequence = ["pack-food", "sort-donations", "beach-cleanup", "pack-food"];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);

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
      timing: value === "crew" ? "this-week" : "right-now",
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
            const winnerId = "pack-food";
            return {
              ...current,
              poll: {
                ...current.poll,
                votes: nextVotes,
                totalVotes: nextTotal,
                winnerId: nextTotal >= 5 ? winnerId : current.poll!.winnerId,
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
      ...prev,
      bookings: [...prev.bookings, booking],
      hours: Math.round((prev.hours + booking.durationMinutes / 60) * 10) / 10,
      tasks: prev.tasks + 1,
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
      ...prev,
      bookings: [...prev.bookings, booking],
      hours: Math.round((prev.hours + booking.durationMinutes / 60) * 10) / 10,
      tasks: prev.tasks + 1,
    }));
  };

  const resetDemo = () => setState(initialState);

  const value = useMemo(
    () => ({
      ...state,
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
      resetDemo,
    }),
    [state],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("AppContext must be used within AppProvider");
  }
  return context;
}
