import { Exercise, Plan } from "@/types/types";

export const plan: Plan = {
    name: "PPL",
    id: "1p",
    dateCreated: "2026-11-25",
    dateModified: "2026-11-25",
    days: [
        {
            id: "1d",
            name: "Pull",
            dateLastTrained: "2026-11-23",
            plannedExercises: [
                {
                    id: "1pe",
                    exerciseId: "1e",
                    plannedSets: 3,
                    minReps: 8,
                    maxReps: 12
                },
                {
                    id: "2pe",
                    exerciseId: "2e",
                    plannedSets: 3,
                    minReps: 8,
                    maxReps: 12
                },
                {
                    id: "3pe",
                    exerciseId: "3e",
                    plannedSets: 3,
                    minReps: 8,
                    maxReps: 12
                },
                {
                    id: "4pe",
                    exerciseId: "4e",
                    plannedSets: 3,
                    minReps: 8,
                    maxReps: 12
                },
                {
                    id: "5pe",
                    exerciseId: "5e",
                    plannedSets: 3,
                    minReps: 10,
                    maxReps: 15
                },
                {
                    id: "6pe",
                    exerciseId: "6e",
                    plannedSets: 3,
                    minReps: 8,
                    maxReps: 12
                },
                {
                    id: "7pe",
                    exerciseId: "7e",
                    plannedSets: 3,
                    minReps: 8,
                    maxReps: 12
                }
            ]
        }
    ]
}

export const exercises: Array<Exercise> = [
    {
        id: "1e",
        name: "Deadlifts",
        history: [
            {
                id: "1er",
                exerciseId: "1e",
                plannedExerciseId: "1pe",
                dateRecorded: "2026-11-23",
                minPlannedReps: 8,
                maxPlannedReps: 12,
                plannedSets: 3,
                sets: [
                    {
                        reps: 12,
                        weight: 80
                    },
                    {
                        reps: 12,
                        weight: 80
                    },
                    {
                        reps: 11,
                        weight: 80
                    }
                ]
            }
        ]
    },
    {
        id: "2e",
        name: "Rows",
        history: [
            {
                id: "2er",
                exerciseId: "2e",
                plannedExerciseId: "2pe",
                dateRecorded: "2026-11-23",
                minPlannedReps: 8,
                maxPlannedReps: 12,
                plannedSets: 3,
                sets: [
                    {
                        reps: 12,
                        weight: 45
                    },
                    {
                        reps: 12,
                        weight: 45
                    },
                    {
                        reps: 10,
                        weight: 45
                    }
                ]
            }
        ]
    },
    {
        id: "3e",
        name: "Lat Pulldown",
        history: [
            {
                id: "3er",
                exerciseId: "3e",
                plannedExerciseId: "3pe",
                dateRecorded: "2026-11-23",
                minPlannedReps: 8,
                maxPlannedReps: 12,
                plannedSets: 3,
                sets: [
                    {
                        reps: 12,
                        weight: 55
                    },
                    {
                        reps: 11,
                        weight: 55
                    },
                    {
                        reps: 10,
                        weight: 55
                    }
                ]
            }
        ]
    },
    {
        id: "4e",
        name: "Cable Rows",
        history: [
            {
                id: "4er",
                exerciseId: "4e",
                plannedExerciseId: "4pe",
                dateRecorded: "2026-11-23",
                minPlannedReps: 8,
                maxPlannedReps: 12,
                plannedSets: 3,
                sets: [
                    {
                        reps: 12,
                        weight: 50
                    },
                    {
                        reps: 12,
                        weight: 50
                    },
                    {
                        reps: 12,
                        weight: 50
                    }
                ]
            }
        ]
    },
    {
        id: "5e",
        name: "Facepulls",
        history: [
            {
                id: "5er",
                exerciseId: "5e",
                plannedExerciseId: "5pe",
                dateRecorded: "2026-11-23",
                minPlannedReps: 10,
                maxPlannedReps: 15,
                plannedSets: 3,
                sets: [
                    {
                        reps: 15,
                        weight: 20
                    },
                    {
                        reps: 15,
                        weight: 20
                    },
                    {
                        reps: 15,
                        weight: 20
                    }
                ]
            }
        ]
    },
    {
        id: "6e",
        name: "Hammercurls",
        history: [
            {
                id: "6er",
                exerciseId: "6e",
                plannedExerciseId: "6pe",
                dateRecorded: "2026-11-23",
                minPlannedReps: 8,
                maxPlannedReps: 12,
                plannedSets: 3,
                sets: [
                    {
                        reps: 12,
                        weight: 10
                    },
                    {
                        reps: 12,
                        weight: 10
                    },
                    {
                        reps: 12,
                        weight: 10
                    }
                ]
            }
        ]
    },
    {
        id: "7e",
        name: "Curls",
        history: [
            {
                id: "7er",
                exerciseId: "7e",
                plannedExerciseId: "7pe",
                dateRecorded: "2026-11-23",
                minPlannedReps: 8,
                maxPlannedReps: 12,
                plannedSets: 3,
                sets: [
                    {
                        reps: 12,
                        weight: 7
                    },
                    {
                        reps: 12,
                        weight: 7
                    },
                    {
                        reps: 12,
                        weight: 7
                    }
                ]
            }
        ]
    }
]