export interface Plan {
    name: string;
    id: string;
    dateCreated: string;
    dateModified: string;
    days: Array<Day>;
}

export interface Day {
    id: string;
    name: string;
    dateLastTrained: string;
    plannedExercises: Array<PlannedExercise>;
}

export interface PlannedExercise {
    id: string;
    exerciseId: string;
    minReps: number;
    maxReps: number;
    plannedSets: number;
}

export interface Exercise {
    id: string;
    name: string;
    history: Array<ExerciseRecord>;
}

export interface ExerciseRecord {
    id: string;
    exerciseId: string;
    plannedExerciseId: string;
    dateRecorded: string;
    minPlannedReps: number;
    maxPlannedReps: number;
    plannedSets: number;
    sets: Array<ExerciseSet>;
    note?: string;
}

export interface ExerciseSet {
    reps: number;
    weight: number;
}