import type { DailyPlan } from '../types';

function genSets(count: number, targetReps: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: `set-${i + 1}`,
    targetReps,
    weightUsed: null,
    actualReps: null,
    completed: false,
  }));
}

/* ─────────────────────── MONDAY ─────────────────────── */
const monday: DailyPlan = {
  id: 'mon',
  dayName: 'Monday',
  workoutTitle: 'Upper Body Push',
  workoutDuration: '75 min',
  primaryFocus: 'Chest, Shoulders, Triceps',
  cardio: { name: 'Incline Treadmill Walk', duration: '30 min', detail: 'Speed 5–6 kmph · Incline 5–6' },
  exercises: [
    { id: 'mon-1', name: 'Dumbbell Bench Press (flat)', targetSets: 3, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Lie flat on bench. Dumbbells at chest level, elbows 45°. Press up and slightly inward. Full stretch at bottom.', proTip: 'More range than machine.', targetMuscle: 'Chest · Front shoulders · Triceps', sets: genSets(3, 12) },
    { id: 'mon-2', name: 'Dumbbell Shoulder Press (seated)', targetSets: 3, targetRepsString: '10', restTimerSeconds: 60, instructions: 'Start light (5–7 kg). Push straight up, don\'t flare elbows too wide. Control the lowering.', proTip: 'Start light.', targetMuscle: 'Front + side deltoids · Upper traps', sets: genSets(3, 10) },
    { id: 'mon-3', name: 'Dumbbell Lateral Raises', targetSets: 3, targetRepsString: '15', restTimerSeconds: 45, instructions: 'Very light weight (3–5 kg). Raise arms to shoulder height only. Slow and controlled — no swinging.', proTip: 'Very light weight. No swinging.', targetMuscle: 'Side deltoids', sets: genSets(3, 15) },
    { id: 'mon-4', name: 'Cable / Machine Chest Flyes', targetSets: 3, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Feel the stretch in your chest at the opening. Keep slight bend in elbows throughout.', proTip: 'Keep slight bend in elbows.', targetMuscle: 'Inner chest · Pec stretch', sets: genSets(3, 12) },
    { id: 'mon-5', name: 'Tricep Pushdown (cable)', targetSets: 3, targetRepsString: '15', restTimerSeconds: 45, instructions: 'Elbows locked to your sides. Only your forearm moves downward. Full extension at bottom.', proTip: 'Elbows locked to sides.', targetMuscle: 'Triceps', sets: genSets(3, 15) },
    { id: 'mon-6', name: 'Overhead Tricep Extension', targetSets: 3, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Hold 1 dumbbell with both hands behind head. Lower slowly, extend fully. Keep elbows close.', proTip: 'Keep elbows close to head.', targetMuscle: 'Long head of tricep', sets: genSets(3, 12) },
    { id: 'mon-7', name: 'Incline Dumbbell Press', targetSets: 3, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Bench at 30–45°. Same form as flat press. Upper chest is often underdeveloped.', proTip: 'Bench at 30–45 degrees.', targetMuscle: 'Upper chest', sets: genSets(3, 12) },
    { id: 'mon-8', name: 'Cable Chest Flyes (low to high)', targetSets: 3, targetRepsString: '12', restTimerSeconds: 45, instructions: 'Set cable low, pull upward and inward. Squeeze chest at top. Great finisher to fully exhaust chest.', proTip: 'Great finisher move.', targetMuscle: 'Inner chest · Chest definition', sets: genSets(3, 12) },
  ],
  meals: [
    { id: 'meal-mon-1', timeLabel: '7–9 AM', type: 'Breakfast', description: 'Methi Paratha (1–2, no extra butter) + Aloo Tamatar Tari (small bowl) + Tea (no sugar)', notes: 'Methi is high in fibre. Add curd on the side if available.', completed: false },
    { id: 'meal-mon-2', timeLabel: '10:30 AM', type: 'Mid-Morning', description: '1 banana + 6 soaked almonds + 1 glass water', notes: 'Keeps metabolism active, prevents overeating at lunch.', completed: false },
    { id: 'meal-mon-3', timeLabel: '1–2 PM', type: 'Lunch', description: 'Mix Dal (full bowl) + Aloo Gobhi / Matar Wala (1 serving) + 2 Roti + Salad', notes: 'Have salad first before eating roti + dal. Skip rice today.', completed: false },
    { id: 'meal-mon-4', timeLabel: '5:30 PM', type: 'Pre-Gym Snack', description: 'Bread Pakoda (1 piece only) + Chana Chat (small bowl) + Tea', notes: 'Eat 45–60 min before gym. Don\'t go on empty stomach.', completed: false },
    { id: 'meal-mon-5', timeLabel: '8–9:30 PM', type: 'Dinner', description: 'Tadka Dal (full bowl) + Matar Masroom (1 serving) + 2 Roti + Salad', notes: 'Eat within 1 hour of gym. Protein from dal helps muscle recovery.', completed: false },
  ],
};

/* ─────────────────────── TUESDAY ─────────────────────── */
const tuesday: DailyPlan = {
  id: 'tue',
  dayName: 'Tuesday',
  workoutTitle: 'Leg Day',
  workoutDuration: '70 min',
  primaryFocus: 'Legs, Glutes, Inner Thigh',
  cardio: { name: 'Stationary Bike — Moderate', duration: '25 min', detail: 'Resistance 4–6 · RPM 60–70' },
  exercises: [
    { id: 'tue-1', name: 'Leg Press (machine)', targetSets: 4, targetRepsString: '12', restTimerSeconds: 90, instructions: 'Feet shoulder-width on platform. Lower till 90° knee bend. Don\'t lock knees at top.', proTip: 'Don\'t lock knees at top.', targetMuscle: 'Quads · Hamstrings · Glutes', sets: genSets(4, 12) },
    { id: 'tue-2', name: 'Goblet Squat (dumbbell)', targetSets: 3, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Hold 1 dumbbell at chest. Feet slightly wider than hips, toes out. Squat deep, chest up.', proTip: 'Chest up, squat deep.', targetMuscle: 'Quads · Inner thighs · Glutes', sets: genSets(3, 12) },
    { id: 'tue-3', name: 'Lying Leg Curl (machine)', targetSets: 3, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Lie face down on machine. Curl heels toward glutes slowly. Hold 1 sec at top.', proTip: 'Hold 1 sec at top.', targetMuscle: 'Hamstrings', sets: genSets(3, 12) },
    { id: 'tue-4', name: 'Sumo Deadlift (dumbbell)', targetSets: 3, targetRepsString: '12', restTimerSeconds: 75, instructions: 'Feet very wide, toes out 45°. Hold dumbbells between legs. Hinge at hips. Keep back flat.', proTip: 'Feel inner thigh stretch.', targetMuscle: 'Inner thighs · Glutes · Hamstrings', sets: genSets(3, 12) },
    { id: 'tue-5', name: 'Glute Bridge (bodyweight)', targetSets: 3, targetRepsString: '20', restTimerSeconds: 45, instructions: 'Lie on back, feet flat, knees bent. Push hips up, squeeze glutes at top. Hold 2 sec.', proTip: 'Progress by adding weight plate on hips.', targetMuscle: 'Glutes · Hamstrings', sets: genSets(3, 20) },
    { id: 'tue-6', name: 'Sumo Squat (dumbbell)', targetSets: 3, targetRepsString: '15', restTimerSeconds: 45, instructions: 'Feet very wide, toes out 45°. Hold dumbbell between legs. Squat down, chest up.', proTip: 'Feel inner thigh stretch at bottom.', targetMuscle: 'Inner thighs · Glutes · Quads', sets: genSets(3, 15) },
    { id: 'tue-7', name: 'Standing Calf Raises', targetSets: 3, targetRepsString: '20', restTimerSeconds: 45, instructions: 'Rise up on toes fully, lower heel below platform edge. Hold 1 sec at top.', proTip: 'Slow and controlled.', targetMuscle: 'Calves', sets: genSets(3, 20) },
    { id: 'tue-8', name: 'Wall Sit (isometric hold)', targetSets: 3, targetRepsString: '60 sec hold', restTimerSeconds: 60, instructions: 'Back flat against wall, thighs parallel to floor. Hold without moving.', proTip: 'Burn is normal — breathe through it.', targetMuscle: 'Quads · Glutes', sets: genSets(3, 1) },
  ],
  meals: [
    { id: 'meal-tue-1', timeLabel: '7–9 AM', type: 'Breakfast', description: 'Veg Idli (3–4 pieces) + Sambar (full bowl) + Matar Kulchhe (1 piece) + Tea', notes: 'Idli + Sambar is the best hostel breakfast. High protein, low fat, filling.', completed: false },
    { id: 'meal-tue-2', timeLabel: '10:30 AM', type: 'Mid-Morning', description: '1 apple + 1 boiled egg', notes: 'Leg day needs extra fuel. Egg gives quality protein.', completed: false },
    { id: 'meal-tue-3', timeLabel: '1–2 PM', type: 'Lunch', description: 'Chole (full bowl) + Poori (2 pieces only) + Kaddu ki Sabzi + Salad', notes: 'Chole is high protein. Limit poori to 2 — they are fried.', completed: false },
    { id: 'meal-tue-4', timeLabel: '5:30 PM', type: 'Pre-Gym Snack', description: 'Chowmein (small serving) + Tea', notes: 'Quick carbs before heavy leg session. Keep it small.', completed: false },
    { id: 'meal-tue-5', timeLabel: '8–9:30 PM', type: 'Dinner', description: 'Dal Makhani (full bowl) + Maithi Aloo (1 serving) + Palak Matar Pareen + 2 Roti + Salad', notes: 'Dal Makhani is protein-rich. Great recovery meal after leg day.', completed: false },
  ],
};

/* ─────────────────────── WEDNESDAY ─────────────────────── */
const wednesday: DailyPlan = {
  id: 'wed',
  dayName: 'Wednesday',
  workoutTitle: 'Cardio + Core + Side Belly',
  workoutDuration: '80 min',
  primaryFocus: 'Core, Obliques, Fat Burn',
  cardio: { name: 'Incline Treadmill Walk', duration: '40 min', detail: 'Speed 5.5–6.5 kmph · Incline 5–6 — Biggest fat burn of the week' },
  exercises: [
    { id: 'wed-1', name: 'Crunches', targetSets: 3, targetRepsString: '20', restTimerSeconds: 30, instructions: 'Hands behind ears, not pulling neck. Exhale on the way up. Control the lowering.', proTip: 'Don\'t pull your neck.', targetMuscle: 'Upper abs', sets: genSets(3, 20) },
    { id: 'wed-2', name: 'Reverse Crunches', targetSets: 3, targetRepsString: '15', restTimerSeconds: 30, instructions: 'Lie flat, hands by sides. Pull knees to chest, lift hips slightly off floor. Lower slowly.', proTip: 'Lower back stays pressed down.', targetMuscle: 'Lower abs', sets: genSets(3, 15) },
    { id: 'wed-3', name: 'Bicycle Crunches', targetSets: 3, targetRepsString: '20', restTimerSeconds: 30, instructions: 'Slow and deliberate. Elbow to opposite knee. Don\'t pull your head with your hands.', proTip: 'Slow and deliberate.', targetMuscle: 'Obliques + upper abs', sets: genSets(3, 20) },
    { id: 'wed-4', name: 'Russian Twist', targetSets: 3, targetRepsString: '20 (10 each side)', restTimerSeconds: 30, instructions: 'Feet off ground, lean back 45°. Rotate side to side. Use a light weight plate or water bottle.', proTip: 'Use light weight plate.', targetMuscle: 'Obliques — love handles', sets: genSets(3, 20) },
    { id: 'wed-5', name: 'Cable Woodchopper', targetSets: 3, targetRepsString: '15 each side', restTimerSeconds: 30, instructions: 'Set cable high. Pull diagonally down across body, rotating torso. Keep arms straight.', proTip: 'Best for love handle area.', targetMuscle: 'Obliques · Side belly', sets: genSets(3, 15) },
    { id: 'wed-6', name: 'Side Plank + Oblique Crunches', targetSets: 3, targetRepsString: '25 sec + 15 crunches', restTimerSeconds: 45, instructions: 'Side plank: body straight, one forearm down. Then stand and crunch elbow to same-side knee.', proTip: 'Both in same set.', targetMuscle: 'Obliques · Side core', sets: genSets(3, 15) },
    { id: 'wed-7', name: 'Plank (forearm)', targetSets: 3, targetRepsString: '40 sec', restTimerSeconds: 45, instructions: 'Straight line from head to heel. Don\'t let hips drop or rise. Breathe steadily.', proTip: 'Head to heel — straight line.', targetMuscle: 'Full core · Deep stability', sets: genSets(3, 1) },
    { id: 'wed-8', name: 'Pallof Press (cable)', targetSets: 3, targetRepsString: '12 each side', restTimerSeconds: 45, instructions: 'Set cable at chest height. Stand sideways. Press straight out and hold 2 sec. Resist rotating.', proTip: 'Incredibly effective for side belly.', targetMuscle: 'Deep core · Anti-rotation', sets: genSets(3, 12) },
  ],
  meals: [
    { id: 'meal-wed-1', timeLabel: '7–9 AM', type: 'Breakfast', description: 'Aloo Paratha (1 piece, no extra butter) + Curd + Pickle + Tea', notes: 'Curd gives probiotics and protein. Add to paratha instead of butter.', completed: false },
    { id: 'meal-wed-2', timeLabel: '10:30 AM', type: 'Mid-Morning', description: '1 banana + 1 glass lemon water (no sugar)', notes: '', completed: false },
    { id: 'meal-wed-3', timeLabel: '1–2 PM', type: 'Lunch', description: 'Arhar Dal (full bowl) + Aloo Gobhi (1 serving) + 2 Roti + Salad', notes: 'Arhar dal is lighter — good for a cardio-focused day.', completed: false },
    { id: 'meal-wed-4', timeLabel: '5:30 PM', type: 'Pre-Gym Snack', description: 'Golgappa / Tikki (small serving) + Chutney + Tea', notes: 'Lighter day so snack can be slightly more relaxed.', completed: false },
    { id: 'meal-wed-5', timeLabel: '8–9:30 PM', type: 'Dinner', description: 'Dal (any) + Palak Matar Pareen (full serving) + 2 Roti + Salad', notes: 'Palak is excellent — iron, fibre, very low calorie.', completed: false },
  ],
};

/* ─────────────────────── THURSDAY ─────────────────────── */
const thursday: DailyPlan = {
  id: 'thu',
  dayName: 'Thursday',
  workoutTitle: 'Upper Body Pull',
  workoutDuration: '75 min',
  primaryFocus: 'Back, Biceps, Rear Delts',
  cardio: { name: 'Elliptical — Steady State', duration: '30 min', detail: 'Resistance 5–7 · Use arm handles actively' },
  exercises: [
    { id: 'thu-1', name: 'Lat Pulldown (cable machine)', targetSets: 4, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Grip wide, pull bar to upper chest. Lean back slightly. Squeeze shoulder blades at bottom.', proTip: 'Squeeze shoulder blades.', targetMuscle: 'Lats · Biceps', sets: genSets(4, 12) },
    { id: 'thu-2', name: 'Seated Cable Row', targetSets: 3, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Sit upright, pull handle to belly button. Elbows drive back — not flared.', proTip: 'Elbows drive back.', targetMuscle: 'Middle back · Rear delts · Biceps', sets: genSets(3, 12) },
    { id: 'thu-3', name: 'Dumbbell Single-Arm Row', targetSets: 3, targetRepsString: '10 each arm', restTimerSeconds: 60, instructions: 'Support on bench with one knee + hand. Pull dumbbell to hip. Elbow close to body.', proTip: 'Elbow close to body throughout.', targetMuscle: 'Mid-back · Lats', sets: genSets(3, 10) },
    { id: 'thu-4', name: 'Face Pulls (cable)', targetSets: 3, targetRepsString: '15', restTimerSeconds: 45, instructions: 'Cable at head height. Pull rope to face, elbows flared out.', proTip: 'Critical for shoulder health and posture.', targetMuscle: 'Rear deltoids · Rotator cuff', sets: genSets(3, 15) },
    { id: 'thu-5', name: 'Dumbbell Bicep Curl', targetSets: 3, targetRepsString: '12', restTimerSeconds: 45, instructions: 'Elbows pinned to sides. Curl fully, lower slowly (3 seconds down). No swinging.', proTip: '3 seconds on the negative.', targetMuscle: 'Biceps', sets: genSets(3, 12) },
    { id: 'thu-6', name: 'Hammer Curl (neutral grip)', targetSets: 3, targetRepsString: '12', restTimerSeconds: 45, instructions: 'Thumbs up grip. Same motion as bicep curl but neutral grip.', proTip: 'Works brachialis for thickness.', targetMuscle: 'Brachialis + Forearm', sets: genSets(3, 12) },
    { id: 'thu-7', name: 'Romanian Deadlift', targetSets: 3, targetRepsString: '10', restTimerSeconds: 60, instructions: 'Hinge at hips, push bum back, feel hamstring stretch. Keep back flat.', proTip: 'Keeps lower body burning 3x a week.', targetMuscle: 'Hamstrings · Glutes · Lower back', sets: genSets(3, 10) },
    { id: 'thu-8', name: 'Reverse Fly (dumbbell)', targetSets: 3, targetRepsString: '15', restTimerSeconds: 45, instructions: 'Hinge forward 45°. Arms hanging. Raise both arms out to sides, squeezing rear delts.', proTip: 'Very light weight. Slow.', targetMuscle: 'Rear deltoids · Upper back', sets: genSets(3, 15) },
  ],
  meals: [
    { id: 'meal-thu-1', timeLabel: '7–9 AM', type: 'Breakfast', description: 'Pav Bhaji (1 pav, small bhaji) + Milk / Tea + Fruits', notes: 'Take fruits if offered. Skip extra butter on pav.', completed: false },
    { id: 'meal-thu-2', timeLabel: '10:30 AM', type: 'Mid-Morning', description: '6 soaked almonds + 1 glass water', notes: '', completed: false },
    { id: 'meal-thu-3', timeLabel: '1–2 PM', type: 'Lunch', description: 'Kadhi Pakoda (full bowl) + Aloo Palak (1 serving) + 2 Roti + Salad', notes: 'Kadhi has good protein from besan. Aloo Palak adds iron.', completed: false },
    { id: 'meal-thu-4', timeLabel: '5:30 PM', type: 'Pre-Gym Snack', description: 'Pasta (small bowl) + Tea', notes: 'Good pre-workout carbs. Sustained energy.', completed: false },
    { id: 'meal-thu-5', timeLabel: '8–9:30 PM', type: 'Dinner', description: 'Chana Dal (full bowl) + Malai Kopta (1 serving) + 2 Roti + Salad + Kheer (half bowl)', notes: 'Chana dal excellent protein. Kheer is earned — half bowl only.', completed: false },
  ],
};

/* ─────────────────────── FRIDAY ─────────────────────── */
const friday: DailyPlan = {
  id: 'fri',
  dayName: 'Friday',
  workoutTitle: 'Legs + Glutes Focus',
  workoutDuration: '70 min',
  primaryFocus: 'Glutes, Hamstrings, Quads',
  cardio: { name: 'Stationary Bike — Moderate', duration: '25 min', detail: 'Resistance 4–6 · RPM 65–75' },
  exercises: [
    { id: 'fri-1', name: 'Romanian Deadlift (dumbbells)', targetSets: 4, targetRepsString: '10', restTimerSeconds: 90, instructions: 'Feet hip-width. Hinge at hips, push bum back. Feel hamstring stretch. Keep back FLAT.', proTip: 'Keep back FLAT always.', targetMuscle: 'Hamstrings · Glutes · Lower back', sets: genSets(4, 10) },
    { id: 'fri-2', name: 'Smith Machine Hip Thrust', targetSets: 4, targetRepsString: '15', restTimerSeconds: 60, instructions: 'Shoulders on bench, bar across hips (use pad). Drive hips up, squeeze glutes hard at top. Hold 2 sec.', proTip: 'Hold 2 sec at top squeeze.', targetMuscle: 'Glutes', sets: genSets(4, 15) },
    { id: 'fri-3', name: 'Walking Lunges', targetSets: 3, targetRepsString: '10 each leg', restTimerSeconds: 60, instructions: 'Step forward, drop back knee toward floor. Knee doesn\'t go past toe.', proTip: 'Step through and continue walking.', targetMuscle: 'Quads · Glutes · Balance', sets: genSets(3, 10) },
    { id: 'fri-4', name: 'Leg Extension Machine', targetSets: 3, targetRepsString: '15', restTimerSeconds: 45, instructions: 'Extend fully, hold 1 second at top. Lower slowly. Don\'t use momentum.', proTip: 'Feel the quad burn.', targetMuscle: 'Quads', sets: genSets(3, 15) },
    { id: 'fri-5', name: 'Donkey Kicks (bodyweight)', targetSets: 3, targetRepsString: '15 each leg', restTimerSeconds: 45, instructions: 'On hands and knees. Kick one leg back and up, squeeze glute at top. Keep hips level.', proTip: 'Progress to ankle weights at week 3.', targetMuscle: 'Glutes', sets: genSets(3, 15) },
    { id: 'fri-6', name: 'Step-Ups (bench or box)', targetSets: 3, targetRepsString: '10 each leg', restTimerSeconds: 60, instructions: 'Drive through the heel. Don\'t push off the floor leg. Full hip extension at top.', proTip: 'Drive through the heel.', targetMuscle: 'Quads · Glutes · Balance', sets: genSets(3, 10) },
    { id: 'fri-7', name: 'Hip Abductor Machine', targetSets: 3, targetRepsString: '15', restTimerSeconds: 45, instructions: 'Push knees outward against resistance. Slow and controlled. Full range.', proTip: 'Targets pear-shape area.', targetMuscle: 'Outer thigh · Hip muscles', sets: genSets(3, 15) },
    { id: 'fri-8', name: 'Hip Adductor Machine', targetSets: 3, targetRepsString: '15', restTimerSeconds: 45, instructions: 'Squeeze knees together against resistance. Full range of motion. Do right after abductor.', proTip: 'Do right after abductor machine.', targetMuscle: 'Inner thighs', sets: genSets(3, 15) },
  ],
  meals: [
    { id: 'meal-fri-1', timeLabel: '7–9 AM', type: 'Breakfast', description: 'Uttapam or Dosa (1–2) + Sambhar Chutney + Tea', notes: 'Dosa/Uttapam with sambar is a complete protein meal.', completed: false },
    { id: 'meal-fri-2', timeLabel: '10:30 AM', type: 'Mid-Morning', description: '2 boiled eggs + 1 banana', notes: 'Friday is heavy leg day. Extra protein pre-workout.', completed: false },
    { id: 'meal-fri-3', timeLabel: '1–2 PM', type: 'Lunch', description: 'Black Masoor Dal (full bowl) + Mix Veg (1 serving) + 2 Roti + Salad', notes: 'Black masoor is iron + protein rich.', completed: false },
    { id: 'meal-fri-4', timeLabel: '5:30 PM', type: 'Pre-Gym Snack', description: 'Samosa (1 piece only) + Tea', notes: '1 samosa is fine as pre-workout. Quick carbs.', completed: false },
    { id: 'meal-fri-5', timeLabel: '8–9:30 PM', type: 'Dinner', description: 'Chicken Biryani (1 serving) + Raita + Salad', notes: 'Best day to have Chicken Biryani — highest protein need.', completed: false },
  ],
};

/* ─────────────────────── SATURDAY ─────────────────────── */
const saturday: DailyPlan = {
  id: 'sat',
  dayName: 'Saturday',
  workoutTitle: 'Full Body',
  workoutDuration: '80 min',
  primaryFocus: 'Full Body Compound',
  cardio: { name: 'Walk / Jog Intervals', duration: '35 min', detail: '2 min brisk walk → 1 min light jog · 11–12 rounds' },
  exercises: [
    { id: 'sat-1', name: 'Goblet Squat with pause', targetSets: 3, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Pause 2 seconds at the bottom. Builds strength and mind-muscle connection faster.', proTip: 'Pause 2 sec at the bottom.', targetMuscle: 'Quads · Glutes · Core', sets: genSets(3, 12) },
    { id: 'sat-2', name: 'Bulgarian Split Squat', targetSets: 3, targetRepsString: '10 each leg', restTimerSeconds: 75, instructions: 'Rear foot on bench, front foot forward. Lower back knee toward floor. Keep torso upright.', proTip: 'Start bodyweight only.', targetMuscle: 'Quads · Glutes · Single leg strength', sets: genSets(3, 10) },
    { id: 'sat-3', name: 'Dumbbell Bench Press (flat)', targetSets: 3, targetRepsString: '10', restTimerSeconds: 60, instructions: 'Lie on bench, dumbbells at chest. Press up, bring slightly inward at top.', proTip: 'Full range of motion.', targetMuscle: 'Chest · Shoulders · Triceps', sets: genSets(3, 10) },
    { id: 'sat-4', name: 'Dumbbell Row (both arms)', targetSets: 3, targetRepsString: '10 each', restTimerSeconds: 60, instructions: 'Full body session — hit back too. Keep it moving, not super heavy today.', proTip: 'Not super heavy today.', targetMuscle: 'Back · Biceps', sets: genSets(3, 10) },
    { id: 'sat-5', name: 'Dumbbell Romanian Deadlift', targetSets: 3, targetRepsString: '10', restTimerSeconds: 60, instructions: 'Lower body is the priority all week. Hitting it again Saturday locks in the habit.', proTip: 'Locks in the habit.', targetMuscle: 'Hamstrings · Glutes · Lower back', sets: genSets(3, 10) },
    { id: 'sat-6', name: 'Plank + Side Plank combo', targetSets: 3, targetRepsString: '30 sec + 25 sec each side', restTimerSeconds: 45, instructions: 'Finish every Saturday with this combo. End-of-week core burnout.', proTip: 'End-of-week core burnout.', targetMuscle: 'Full core · Obliques', sets: genSets(3, 1) },
    { id: 'sat-7', name: 'Standing Calf Raises', targetSets: 3, targetRepsString: '20', restTimerSeconds: 45, instructions: 'Full range, hold at top. Calves respond well to high reps.', proTip: 'Don\'t rush.', targetMuscle: 'Calves', sets: genSets(3, 20) },
    { id: 'sat-8', name: 'Dumbbell Shoulder Press', targetSets: 3, targetRepsString: '10', restTimerSeconds: 60, instructions: 'Seated or standing. Saturday full body means touching every major group. Moderate weight.', proTip: 'Moderate weight.', targetMuscle: 'Shoulders', sets: genSets(3, 10) },
  ],
  meals: [
    { id: 'meal-sat-1', timeLabel: '7–9 AM', type: 'Breakfast', description: 'Puri (2 only) + Aloo Tamatar Tari Bala (1 bowl) + Tea', notes: 'Saturday you\'ve earned slightly more. 2 puris is fine.', completed: false },
    { id: 'meal-sat-2', timeLabel: '10:30 AM', type: 'Mid-Morning', description: '1 banana + 6 almonds + 1 glass water', notes: '', completed: false },
    { id: 'meal-sat-3', timeLabel: '1–2 PM', type: 'Lunch', description: 'Rajma (full bowl) + Dum / Jeera Aloo (1 serving) + 2 Roti + Salad', notes: 'Rajma is the highest protein plant option.', completed: false },
    { id: 'meal-sat-4', timeLabel: '5:30 PM', type: 'Pre-Gym Snack', description: 'SW / Patties (1 piece) + Hot Coffee (no sugar)', notes: 'Coffee before workout gives a natural performance boost.', completed: false },
    { id: 'meal-sat-5', timeLabel: '8–9:30 PM', type: 'Dinner', description: 'Chana Dal + Gobhi Matar Aloo + 2 Roti + Salad + Gulab Jamun (1 only)', notes: '6 days of training. 1 gulab jamun is a controlled reward.', completed: false },
  ],
};

/* ─────────────────────── SUNDAY ─────────────────────── */
const sunday: DailyPlan = {
  id: 'sun',
  dayName: 'Sunday',
  workoutTitle: 'REST + Recovery',
  workoutDuration: '0 min',
  primaryFocus: 'Active Recovery',
  cardio: null,
  exercises: [],
  meals: [
    { id: 'meal-sun-1', timeLabel: '7–9 AM', type: 'Breakfast', description: 'Bread (2 slices) + Egg Curry / Butter Omelette + Tea', notes: 'Sunday is the best day for eggs — high protein on rest day.', completed: false },
    { id: 'meal-sun-2', timeLabel: '10:30 AM', type: 'Mid-Morning', description: '1 banana + almonds', notes: '', completed: false },
    { id: 'meal-sun-3', timeLabel: '1–2 PM', type: 'Lunch', description: 'Chole (bowl) + Bhuture (2 only) + Salad + Raita', notes: 'Raita adds protein. Limit to 2 bhuture.', completed: false },
    { id: 'meal-sun-4', timeLabel: '5:30 PM', type: 'Pre-Gym Snack', description: 'Poha + Tea', notes: '', completed: false },
    { id: 'meal-sun-5', timeLabel: '8–9:30 PM', type: 'Dinner', description: 'Kadhai Paneer (1 serving) + Egg Curry + Rice (small) + 2 Roti + Salad', notes: 'Sunday dinner can be slightly more relaxed.', completed: false },
  ],
};

export const weeklyPlan: DailyPlan[] = [monday, tuesday, wednesday, thursday, friday, saturday, sunday];

export function getTodayPlan(): DailyPlan {
  const dayIndex = new Date().getDay(); // 0 = Sunday
  const reordered = [monday, tuesday, wednesday, thursday, friday, saturday, sunday];
  return reordered[dayIndex === 0 ? 6 : dayIndex - 1];
}

export const USER_PROFILE = {
  name: 'Parth',
  startWeight: 122,
  currentWeight: 102,
  goalWeight: 80,
  height: "5'11\"",
  dailyCalories: 1850,
  dailyWaterL: 3.5,
  proteinGoalG: 180,
  carbGoalG: 250,
  fatGoalG: 50,
};

export const LATEST_MEASUREMENTS = {
  thigh: 72,
  hips: 118,
  belly: 114,
  waist: 107,
  chest: 110,
  arms: 37,
};
