export interface ExerciseSet {
  id: string;
  weightUsed: number | null;
  actualReps: number | null;
  targetReps: number;
  completed: boolean;
}

export interface WorkoutExercise {
  id: string;
  name: string;
  targetSets: number;
  targetRepsString: string;
  restTimerSeconds: number;
  instructions: string;
  proTip: string;
  targetMuscle: string;
  sets: ExerciseSet[];
  imageUrl?: string;
  aiImageUrl?: string;
  detailedSteps?: string[];
  youtubeUrl?: string;
}

export interface BodyMeasurements {
  thigh: number;
  hips: number;
  belly: number;
  waist: number;
  chest: number;
  arms: number;
}

export interface CardioSession {
  name: string;
  duration: string;
  detail: string;
  imageUrl?: string;
}

export interface Meal {
  id: string;
  timeLabel: string;
  type: 'Breakfast' | 'Mid-Morning' | 'Lunch' | 'Pre-Gym Snack' | 'Dinner';
  description: string;
  notes: string;
  completed: boolean;
}

export interface DailyPlan {
  id: string;
  dayName: string;
  workoutTitle: string;
  workoutDuration: string;
  primaryFocus: string;
  cardio: CardioSession | null;
  exercises: WorkoutExercise[];
  meals: Meal[];
}

export interface BiWeeklyMeasurementLog {
  date: string;
  weight: number;
  waist: number;
  chest: number;
  hips: number;
  belly: number;
  thigh: number;
  arms: number;
  frontPhotoUrl: string | null;
  sidePhotoUrl: string | null;
}

export type ViewId = 'home' | 'training' | 'fuel' | 'analytics' | 'library';
