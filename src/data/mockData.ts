import { Cause, Opportunity, Skill } from "@/types";

export const skills: Skill[] = [
  "Tutoring",
  "Organizing",
  "Design",
  "Tech",
  "Driving",
  "Cooking",
  "Cleanup",
  "Just time",
];

export const causes: Cause[] = [
  "Kids",
  "Hunger",
  "Seniors",
  "Animals",
  "Environment",
  "Community",
  "Faith",
  "Education",
  "Mental health",
];

export const opportunities: Opportunity[] = [
  {
    id: "pack-food",
    title: "Pack food bags",
    organization: "City Harvest",
    durationMinutes: 30,
    skill: "Just time",
    cause: "Hunger",
    location: "Local warehouse",
    remote: false,
    description: "Help pack easy-to-carry food bags for families in need.",
    whoItHelps: "Food-insecure neighbors",
    instructions:
      "Arrive 10 minutes early and follow volunteer lead instructions.",
    crewFriendly: true,
    color: "dooey",
  },
  {
    id: "tutor-student",
    title: "Tutor a student",
    organization: "Bright Futures",
    durationMinutes: 60,
    skill: "Tutoring",
    cause: "Education",
    location: "Community center",
    remote: false,
    description: "Work one-on-one with a student on reading or math.",
    whoItHelps: "Local learners",
    instructions: "Bring patience and a supportive attitude.",
    crewFriendly: false,
    color: "grow",
  },
  {
    id: "sort-donations",
    title: "Sort donations",
    organization: "Neighbor Up",
    durationMinutes: 45,
    skill: "Organizing",
    cause: "Community",
    location: "Donation hub",
    remote: false,
    description: "Sort and label donated goods for neighborhood distribution.",
    whoItHelps: "Families and shelters",
    instructions: "Wear comfortable clothes and follow sorting categories.",
    crewFriendly: true,
    color: "pink",
  },
  {
    id: "encouragement-notes",
    title: "Write encouragement notes",
    organization: "Elder Circle",
    durationMinutes: 15,
    skill: "Just time",
    cause: "Seniors",
    location: "Remote",
    remote: true,
    description: "Write kind notes to brighten the day for elders in care.",
    whoItHelps: "Older adults",
    instructions: "Use the note templates and add a personal message.",
    crewFriendly: false,
    color: "sun",
  },
  {
    id: "care-kits",
    title: "Assemble care kits",
    organization: "Neighbor Up",
    durationMinutes: 60,
    skill: "Organizing",
    cause: "Community",
    location: "Volunteer space",
    remote: false,
    description: "Build care packages with hygiene and snacks for outreach.",
    whoItHelps: "Community members experiencing hardship",
    instructions: "Follow the list and stack items neatly in each kit.",
    crewFriendly: true,
    color: "belle",
  },
  {
    id: "walk-dog",
    title: "Walk a shelter dog",
    organization: "Paws Rescue",
    durationMinutes: 30,
    skill: "Just time",
    cause: "Animals",
    location: "Animal shelter",
    remote: false,
    description: "Take a dog for a gentle walk and help socialize them.",
    whoItHelps: "Rescue animals",
    instructions: "Use the shelter leash and follow staff guidance.",
    crewFriendly: false,
    color: "dooey",
  },
  {
    id: "beach-cleanup",
    title: "Beach Cleanup",
    organization: "Coastal Guardians",
    durationMinutes: 120,
    skill: "Cleanup",
    cause: "Environment",
    location: "Beachfront park",
    remote: false,
    description: "Collect trash along the shoreline with your crew.",
    whoItHelps: "Local wildlife and visitors",
    instructions: "Bring water and wear gloves; we provide bags.",
    crewFriendly: true,
    color: "belle",
  },
  {
    id: "garden-day",
    title: "Community Garden Day",
    organization: "Green Thumb Project",
    durationMinutes: 240,
    skill: "Driving",
    cause: "Environment",
    location: "Urban garden",
    remote: false,
    description:
      "Help plant, weed, and harvest with the neighborhood garden team.",
    whoItHelps: "Garden volunteers and local food banks",
    instructions: "Wear sturdy shoes and bring sun protection.",
    crewFriendly: true,
    color: "grow",
  },
  {
    id: "food-bank-shift",
    title: "Food Bank Shift",
    organization: "Local Food Hub",
    durationMinutes: 180,
    skill: "Organizing",
    cause: "Hunger",
    location: "Food bank",
    remote: false,
    description: "Help sort packages and support meal prep for neighbors.",
    whoItHelps: "People facing food insecurity",
    instructions: "Follow safety guidelines and staff direction.",
    crewFriendly: true,
    color: "sun",
  },
  {
    id: "drive-senior",
    title: "Drive a senior",
    organization: "Golden Miles",
    durationMinutes: 60,
    skill: "Driving",
    cause: "Seniors",
    location: "Local rides",
    remote: false,
    description: "Give a short ride to a senior for errands or appointments.",
    whoItHelps: "Older adults",
    instructions: "Use your own vehicle and follow the route plan.",
    crewFriendly: false,
    color: "sun",
  },
  {
    id: "meal-kit-delivery",
    title: "Meal kit delivery",
    organization: "Community Pantry",
    durationMinutes: 30,
    skill: "Driving",
    cause: "Community",
    location: "Neighborhood",
    remote: false,
    description: "Deliver prepared meal kits to local families.",
    whoItHelps: "Neighbors in need",
    instructions: "Start from the pantry and follow the route list.",
    crewFriendly: true,
    color: "pink",
  },
  {
    id: "design-poster",
    title: "Design a flyer",
    organization: "Youth Spark",
    durationMinutes: 60,
    skill: "Design",
    cause: "Education",
    location: "Remote",
    remote: true,
    description: "Create a simple event flyer using provided brand assets.",
    whoItHelps: "Youth program organizers",
    instructions: "Use the template and share a PNG when ready.",
    crewFriendly: false,
    color: "belle",
  },
];

export const defaultCrew = {
  id: "demo-crew",
  name: "Belle’s Crew",
  code: "DOABLE26",
  members: ["Amina", "Jordan", "Tariq", "Riley", "Sofia"],
};

export const timingOptions = {
  solo: ["right-now", "today", "this-week", "custom"] as const,
  crew: ["this-week", "next-week", "next-month", "custom"] as const,
};

export function getMatches(
  mode: "solo" | "crew",
  skills: Skill[],
  causes: Cause[],
  duration: number,
) {
  const preferred = opportunities
    .filter((item) => (mode === "crew" ? item.crewFriendly : true))
    .map((item) => {
      let score = 0;
      const durationDiff = Math.abs(item.durationMinutes - duration);
      score -= durationDiff;
      if (
        skills.length === 0 ||
        skills.includes(item.skill as Skill) ||
        item.skill === "Just time"
      ) {
        score += 20;
      }
      if (causes.length === 0 || causes.includes(item.cause)) {
        score += 10;
      }
      if (item.skill === "Just time") {
        score += 5;
      }
      return { item, score };
    })
    .sort(
      (a, b) =>
        b.score - a.score || a.item.durationMinutes - b.item.durationMinutes,
    )
    .map((entry) => entry.item);

  return preferred.slice(0, 3);
}

export function getOpportunityById(id: string) {
  return opportunities.find((item) => item.id === id) ?? null;
}
