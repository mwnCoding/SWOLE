# Decisions

Each entry has three parts: **Decision** (what was chosen), **Why** (the reason) and **Open** (what's still unanswered).

**Deadline:** anything that can't be reconstructed from existing data later must be decided before SWOLE replaces the notes app. Unilateral sides are the main case.

---

## Made

### Planned values are copied into each exercise record
- **Decision:** `ExerciseRecord` stores `minPlannedReps`, `maxPlannedReps` and `plannedSets` itself.
- **Why:** plans can change or be deleted. The record must still show what was planned at the time of the workout.

### Records link to the planned exercise
- **Decision:** `ExerciseRecord.plannedExerciseId` references the `PlannedExercise` it was logged against.
- **Why:** it powers an overview of where an exercise was used, comparisons after a plan changes, and fetching all records of a plan. The link can't be recovered later, so it's stored from the start.
- **Open:** see "Referencing the plan from records".

### Plans are archived, not deleted
- **Decision:** a plan can be deleted only if no records exist for it. Otherwise it is archived.
- **Why:** keep the data for summaries and history.
- **Open:** see "Removing a planned exercise".

### Day is embedded, Exercise is referenced
- **Decision:** `Plan.days` embeds `Day` objects, and `Day.plannedExercises` embeds `PlannedExercise`s. `PlannedExercise` and `ExerciseRecord` reference `Exercise` by ID.
- **Why:** a day belongs to exactly one plan and goes when the plan goes. An exercise is shared across plans and has its own history.

### Duplicate exercise names are allowed
- **Decision:** users pick an existing exercise or create a new one. Creating "benchpress" when "Bench Press" exists is allowed.
- **Why:** keep it simple and assume the user means it. The cost is that the two histories stay separate.

### Rep ranges, not exact reps
- **Decision:** `PlannedExercise` has `minReps`, `maxReps` and `plannedSets`. A plan no longer lists reps per set.
- **Why:** this matches how I train.
- **Open:** see "Last weight rule".

### `dateRecorded` includes the time
- **Decision:** stored as an ISO date-time, e.g. `2026-11-23T08:12:00`.
- **Why:** makes "last" unambiguous when an exercise is done twice on one day.
- **Open:** see "Time zones".

---

## Open

### Last weight rule
- With rep ranges, which previous record does "last weight" come from? Write it as one sentence.
- Which weight is shown when the sets of that record differ?

### Referencing the plan from records
- The record points to a `PlannedExercise`, which can be removed. How do we trace back to the plan then?
- From a record, the plan can only be found by searching all plans. What could be stored to make that cheap, and what would it cost?
- `plannedExerciseId` is required. Can an exercise be done outside any plan?

### Map out `getRecordsForExercise(exerciseId)`
- Write the signature and describe what it has to scan, to check how well the data structure works.

### Map out `getRecordsForPlan(planId)`
- Same as above. Compare how easy the forward and backward lookups are.

### Time zones
- `2026-11-23T08:12:00` has no offset. Is it local time? What happens when a workout is logged on vacation?

### Removing a planned exercise
- If a `PlannedExercise` with records is removed from an active plan, where does it live? It shouldn't be deleted, so the data stays consistent.
- Should a single planned exercise be archivable, like a plan?

### Supersets
- **My first idea:** prev/next references between planned exercises plus a `superset` boolean flag.
- **Problem:** `Day.plannedExercises` already stores order, so prev/next would store it a second time and the flag a third.
- **Check which of these invalid states a design allows:**
  - `superset: true`, but no next and no prev.
  - A's next is B, but B's prev is C.
  - A's next points to an exercise on another day.
  - Moving B up: how many fields must change to stay consistent?
- **To do:**
  - Sketch two or three alternative shapes, e.g. groups inside the day list.
  - Test each with a tri-set (three exercises).
  - Read up on "make invalid states unrepresentable" (see `readinglist.md`).

### Unilateral exercises
- **Idea:** a boolean flag, with sets recorded with a left/right indicator.
- **Open:**
  - Is one set both sides, or is each side its own set?
  - What does `plannedSets: 3` mean then?
  - Can the weight differ per side?
  - Does "last weight" compare per side?
- **Read:** discriminated unions in TypeScript (see `readinglist.md`).
- **Deadline:** decide before logging real data.

### Bodyweight exercises
- What goes in `weight` for pull-ups or dips? This conflicts with "empty means no previous weight".

### Units
- Is weight always kg?

### Web Version
- **Idea** have a Web version for the app too
- **Open**
  -What is the purpose of the web app?
  -Should it be an easier way to manage plas?
  -Maybe a good way too to display analytics