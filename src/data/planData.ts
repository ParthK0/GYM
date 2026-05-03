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
  cardio: [
    { name: 'Jump Rope', duration: '20 min', detail: 'Steady pace · Post-session', imageUrl: '/exercises/jump rope.jpg' },
    { name: 'Shadow Boxing', duration: '25–30 min', detail: 'Active arms, light legs · Post-session', imageUrl: '/exercises/shadow boxing.jpg' },
    { name: 'Rowing Machine', duration: '25 min', detail: 'Moderate pace · Post-session', imageUrl: '/exercises/rowing machine.jpg' }
  ],
  exercises: [
    { id: 'mon-1', name: 'Dumbbell Bench Press (flat)', targetSets: 4, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Lie flat on bench. Press dumbbells upward, squeeze chest. Lower until elbows at 90°.', proTip: 'Squeeze your chest at the top.', targetMuscle: 'Chest · Front Shoulders · Triceps', sets: genSets(4, 12), imageUrl: '/exercises/dumbell bench press.jpg', aiImageUrl: '/ai-exercises/db_bench_press.png', detailedSteps: [
      "Lie flat on the bench with a dumbbell in each hand, resting on your thighs.",
      "Kick the weights up and hold them over your chest, arms extended.",
      "Lower the weights slowly until your elbows are at a 90-degree angle.",
      "Press the weights back up to the start and squeeze your chest hard."
    ] },
    { id: 'mon-2', name: 'Dumbbell Shoulder Press (seated)', targetSets: 3, targetRepsString: '10', restTimerSeconds: 60, instructions: 'Start light (5–7 kg). Push straight up, don\'t flare elbows too wide. Control the lowering.', proTip: 'Start light.', targetMuscle: 'Front + side deltoids · Upper traps', sets: genSets(3, 10), imageUrl: '/exercises/dumbbell shoulder press.jpg', aiImageUrl: '/ai-exercises/db_shoulder_press.png', detailedSteps: [
      "Sit upright on a supported bench, feet flat.",
      "Start with dumbbells at ear level, palms facing forward.",
      "Press straight up until arms are extended but not locked.",
      "Lower slowly back to the starting position."
    ] },
    { id: 'mon-3', name: 'Dumbbell Lateral Raises', targetSets: 3, targetRepsString: '15', restTimerSeconds: 45, instructions: 'Very light weight (3–5 kg). Raise arms to shoulder height only. Slow and controlled — no swinging.', proTip: 'Very light weight. No swinging.', targetMuscle: 'Side deltoids', sets: genSets(3, 15), imageUrl: '/exercises/Dumbbell Lateral Raises.jpg', aiImageUrl: '/ai-exercises/lateral_raises.png', detailedSteps: [
      "Stand tall, dumbbells at sides, slight bend in elbows.",
      "Lift the weights out to your sides until they reach shoulder height.",
      "Maintain a slight forward tilt of the dumbbells (as if pouring water).",
      "Control the descent to maximize time under tension."
    ] },
    { id: 'mon-4', name: 'Cable / Machine Chest Flyes', targetSets: 3, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Feel the stretch in your chest at the opening. Keep slight bend in elbows throughout.', proTip: 'Keep slight bend in elbows.', targetMuscle: 'Inner chest · Pec stretch', sets: genSets(3, 12), imageUrl: '/exercises/Machine Chest Flyes.jpg', aiImageUrl: '/ai-exercises/chest_flyes.png', detailedSteps: [
      "Sit back firmly, grab handles with a slight bend in elbows.",
      "Bring the handles together in a wide arc in front of your chest.",
      "Squeeze the chest muscles hard at the point of contraction.",
      "Return slowly to the start, feeling the stretch across the pecs."
    ] },
    { id: 'mon-5', name: 'Tricep Pushdown (cable)', targetSets: 3, targetRepsString: '15', restTimerSeconds: 45, instructions: 'Side profile: Elbows pinned to ribs. Lean slightly forward. Full extension to thighs.', proTip: 'Elbows locked to sides.', targetMuscle: 'Triceps', sets: genSets(3, 15), imageUrl: '/exercises/tricep pushdown.jpg', aiImageUrl: '/ai-exercises/tricep_pushdown.png', detailedSteps: [
      "Stand with a slight forward lean, elbows pinned to your ribs.",
      "Grip the bar and push straight down until arms are fully locked.",
      "Squeeze the triceps at the bottom for maximum contraction.",
      "Control the return until the bar reaches chest height."
    ] },
    { id: 'mon-6', name: 'Overhead Tricep Extension', targetSets: 3, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Hold 1 dumbbell with both hands behind head. Lower slowly, extend fully. Keep elbows close.', proTip: 'Keep elbows close to head.', targetMuscle: 'Long head of tricep', sets: genSets(3, 12), imageUrl: '/exercises/overhead tricep extension.jpg', aiImageUrl: '/ai-exercises/overhead_tricep.png', detailedSteps: [
      "Hold one dumbbell with both hands behind your head.",
      "Lower the weight by bending at the elbows until forearms are below parallel.",
      "Extend your arms upward to lift the weight back up.",
      "Keep elbows tucked in close to your ears throughout."
    ] },
    { id: 'mon-7', name: 'Incline Dumbbell Press', targetSets: 3, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Bench at 30–45°. Same form as flat press. Upper chest is often underdeveloped.', proTip: 'Bench at 30–45 degrees.', targetMuscle: 'Upper chest', sets: genSets(3, 12), imageUrl: '/exercises/incline Dumbbell Press.jpg', aiImageUrl: '/ai-exercises/incline_db_press.png', detailedSteps: [
      "Set the bench to a 30-45 degree incline.",
      "Hold dumbbells at chest level, elbows flared slightly.",
      "Press the weights toward the ceiling above your upper chest.",
      "Lower slowly until you feel the stretch in your upper pecs."
    ] },
    { id: 'mon-8', name: 'Low to High Cable Flyes', targetSets: 3, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Cables at lowest position. Pull upward and inward toward upper chest height.', proTip: 'Cables at lowest position.', targetMuscle: 'Upper chest contraction', sets: genSets(3, 12), imageUrl: '/exercises/Low to High Cable Flyes.jpg', aiImageUrl: '/ai-exercises/low_high_flyes.png', detailedSteps: [
      "Set cable pulleys to the lowest possible notch.",
      "Step forward and pull handles upward and inward in an arc.",
      "Bring hands together at upper chest / chin height.",
      "Focus on squeezing the upper pecs at the top of the move."
    ] },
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
  cardio: [
    { name: 'Brisk Walk', duration: '30–35 min', detail: 'Pre-session · Protect leg recovery', imageUrl: '/exercises/brisk walk.jpg' }
  ],
  exercises: [
    { id: 'tue-1', name: 'Leg Press (machine)', targetSets: 3, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Feet shoulder-width on platform. Lower until knees are at 90°. Don’t lock knees at the top.', proTip: 'Don\'t lock knees.', targetMuscle: 'Quads · Glutes', sets: genSets(3, 12), imageUrl: '/exercises/Leg Press.jpg', aiImageUrl: '/ai-exercises/leg_press.png', detailedSteps: [
      "Sit in the machine and place feet hip-width apart on the platform.",
      "Lower the platform toward you until your knees are at a 90-degree angle.",
      "Push the platform away by driving through your heels.",
      "Stop just before your knees lock to maintain muscle tension."
    ] },
    { id: 'tue-2', name: 'Goblet Squat (DB/KB)', targetSets: 4, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Hold 1 dumbbell at chest. Squat deep (elbows inside knees). Keep chest up and back flat.', proTip: 'Keep your chest up.', targetMuscle: 'Quads · Glutes · Core', sets: genSets(4, 12), imageUrl: '/exercises/Goblet Squat.jpg', aiImageUrl: '/ai-exercises/goblet_squat.png', detailedSteps: [
      "Hold one dumbbell with both hands against your upper chest.",
      "Stand with feet slightly wider than shoulder-width, toes out.",
      "Squat down until your thighs are below parallel to the floor.",
      "Bring your elbows to the inside of your knees at the bottom."
    ] },
    { id: 'tue-3', name: 'Lying Leg Curl (machine)', targetSets: 3, targetRepsString: '12', restTimerSeconds: 45, instructions: 'Focus on squeezing your hamstrings at the top of the move. Control the descent.', proTip: 'Squeeze hamstrings at top.', targetMuscle: 'Hamstrings', sets: genSets(3, 12), imageUrl: '/exercises/Lying Leg Curl.jpg', aiImageUrl: '/ai-exercises/lying_leg_curl.png', detailedSteps: [
      "Lie face down on the machine with the pad against your lower calves.",
      "Curl your legs upward toward your glutes by squeezing your hamstrings.",
      "Pause and squeeze at the top of the movement.",
      "Lower the weight back down slowly and with full control."
    ] },
    { id: 'tue-4', name: 'Sumo Deadlift (dumbbell)', targetSets: 3, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Wide stance, toes pointed out. Keep dumbbell close to your body as you stand up.', proTip: 'Wide stance, toes out.', targetMuscle: 'Glutes · Inner thighs · Lower back', sets: genSets(3, 12), imageUrl: '/exercises/Sumo Deadlift.jpg', aiImageUrl: '/ai-exercises/sumo_deadlift.png', detailedSteps: [
      "Stand with a very wide stance, toes pointed outward at 45 degrees.",
      "Hold a single heavy dumbbell vertically between your legs with both hands.",
      "Hinge at the hips and bend knees to lower the weight toward the floor.",
      "Drive through your heels to return to a standing position, squeezing glutes."
    ] },
    { id: 'tue-5', name: 'Glute Bridge (bodyweight)', targetSets: 3, targetRepsString: '20', restTimerSeconds: 30, instructions: 'Lie on back, knees bent. Squeeze glutes and lift hips toward the ceiling. Hold for 1 sec at top.', proTip: 'Hold for 1 sec at top.', targetMuscle: 'Glutes · Lower back', sets: genSets(3, 20), imageUrl: '/exercises/Glute Bridge.jpg', aiImageUrl: '/ai-exercises/glute_bridge.png', detailedSteps: [
      "Lie on your back with knees bent and feet flat on the floor.",
      "Tighten your core and squeeze your glutes hard.",
      "Lift your hips toward the ceiling until knees, hips, and shoulders form a straight line.",
      "Hold the contraction at the top for one second before lowering slowly."
    ] },
    { id: 'tue-6', name: 'Sumo Squat (dumbbell)', targetSets: 3, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Similar to deadlift but focus more on the "sit" than the hinge. Target inner thighs.', proTip: 'Focus on the "sit".', targetMuscle: 'Inner thighs (Adductors) · Glutes', sets: genSets(3, 12), imageUrl: '/exercises/Sumo Squat.jpg', aiImageUrl: '/ai-exercises/sumo_squat.png', detailedSteps: [
      "Take a wide stance and hold a heavy dumbbell against your chest.",
      "Lower your hips vertically, keeping your spine neutral and chest up.",
      "Squat until your thighs are parallel with the floor.",
      "Push back up to the start, focusing on squeezing your inner thighs."
    ] },
    { id: 'tue-7', name: 'Standing Calf Raises', targetSets: 3, targetRepsString: '20', restTimerSeconds: 30, instructions: 'Use a step if possible to get full range. Rise onto toes, hold, then lower heels slowly.', proTip: 'Use a step for range.', targetMuscle: 'Calves', sets: genSets(3, 20), imageUrl: '/exercises/Standing Calf Raises.jpg', aiImageUrl: '/ai-exercises/calf_raises.png', detailedSteps: [
      "Stand on the edge of a step or ledge with your heels hanging off.",
      "Rise as high as possible on the balls of your feet by contracting your calves.",
      "Squeeze your calves hard at the top and hold for one second.",
      "Lower your heels below the level of the step slowly for a deep stretch."
    ] },
    { id: 'tue-8', name: 'Wall Sit (isometric hold)', targetSets: 3, targetRepsString: '45s', restTimerSeconds: 45, instructions: 'Back against wall, sit at 90°. Hold for as long as possible (aim for 45s). Feel the burn.', proTip: 'Back against wall, sit at 90.', targetMuscle: 'Quad endurance · Core stability', sets: genSets(3, 1), imageUrl: '/exercises/wall sit.jpg', aiImageUrl: '/ai-exercises/wall_sit.png', detailedSteps: [
      "Lean your back flat against a minimalist wall and slide down.",
      "Lower your hips until your thighs are parallel to the floor (90-degree angle).",
      "Keep your weight on your heels and your back pressed firmly against the wall.",
      "Hold this position for the target duration, focusing on steady breathing."
    ] },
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
  cardio: [
    { name: 'HIIT Sprints', duration: '20 min', detail: '20s on / 40s off · Main cardio day', imageUrl: '/exercises/hiit sprints.jpg' },
    { name: 'Jump Rope Intervals', duration: '30 min', detail: 'Go hard', imageUrl: '/exercises/jump rope.jpg' },
    { name: 'Circuit', duration: '25 min', detail: 'Mountain Climbers + High Knees', imageUrl: '/exercises/circuit.jpg' }
  ],
  exercises: [
    { id: 'wed-1', name: 'Crunches', targetSets: 3, targetRepsString: '20', restTimerSeconds: 30, instructions: 'Hands behind ears, not pulling neck. Exhale on the way up. Control the lowering.', proTip: 'Don\'t pull your neck.', targetMuscle: 'Upper abs', sets: genSets(3, 20), imageUrl: '/exercises/crunches.jpg', aiImageUrl: '/ai-exercises/crunches.png', detailedSteps: [
      "Lie on your back with knees bent and feet flat on the floor.",
      "Place your hands lightly behind your head, elbows wide.",
      "Exhale and lift only your shoulder blades off the floor by contracting your abs.",
      "Lower back down slowly with control, keeping your core engaged."
    ] },
    { id: 'wed-2', name: 'Reverse Crunches', targetSets: 3, targetRepsString: '15', restTimerSeconds: 30, instructions: 'Lie flat, hands by sides. Pull knees to chest, lift hips slightly off floor. Lower slowly.', proTip: 'Lower back stays pressed down.', targetMuscle: 'Lower abs', sets: genSets(3, 15), imageUrl: '/exercises/reverse crunches.jpg', aiImageUrl: '/ai-exercises/reverse_crunches.png', detailedSteps: [
      "Lie on your back with hands at your sides for support.",
      "Bring your knees toward your chest by contracting your lower abs.",
      "Lift your hips slightly off the floor at the peak of the movement.",
      "Lower your legs back down slowly, keeping your lower back pressed to the mat."
    ] },
    { id: 'wed-3', name: 'Bicycle Crunches', targetSets: 3, targetRepsString: '20', restTimerSeconds: 30, instructions: 'Slow and deliberate. Elbow to opposite knee. Don\'t pull your head with your hands.', proTip: 'Slow and deliberate.', targetMuscle: 'Obliques + upper abs', sets: genSets(3, 20), imageUrl: '/exercises/bicycle crunches.jpg', aiImageUrl: '/ai-exercises/bicycle_crunches.png', detailedSteps: [
      "Lie on your back with hands behind your head, elbows wide.",
      "Bring one knee toward your chest while rotating your torso so the opposite elbow touches it.",
      "Extend the other leg straight out, keeping it off the floor.",
      "Continue alternating sides in a slow, controlled cycling motion."
    ] },
    { id: 'wed-4', name: 'Russian Twist', targetSets: 3, targetRepsString: '20 (10 each side)', restTimerSeconds: 30, instructions: 'Feet off ground, lean back 45°. Rotate side to side. Use a light weight plate or water bottle.', proTip: 'Use light weight plate.', targetMuscle: 'Obliques — love handles', sets: genSets(3, 20), imageUrl: '/exercises/russian twist.jpg', aiImageUrl: '/ai-exercises/russian_twist.png', detailedSteps: [
      "Sit on the floor with knees bent and feet slightly elevated or on the floor.",
      "Lean back until your torso is at a 45-degree angle to the floor.",
      "Hold a weight or clasp your hands in front of your chest.",
      "Rotate your torso from side to side, bringing the weight toward the floor on each side."
    ] },
    { id: 'wed-5', name: 'Cable Woodchopper', targetSets: 3, targetRepsString: '15 each side', restTimerSeconds: 30, instructions: 'Set cable high. Pull diagonally down across body, rotating torso. Keep arms straight.', proTip: 'Best for love handle area.', targetMuscle: 'Obliques · Side belly', sets: genSets(3, 15), imageUrl: '/exercises/cable woodchopper.jpg', aiImageUrl: '/ai-exercises/cable_woodchopper.png', detailedSteps: [
      "Stand sideways to a cable machine with the handle set at the highest notch.",
      "Grip the handle with both hands and pull it diagonally down across your body.",
      "Rotate your torso and pivot your back foot as you move the handle toward your opposite knee.",
      "Return the handle to the top position slowly to maintain tension."
    ] },
    { id: 'wed-6', name: 'Side Plank + Oblique Crunches', targetSets: 3, targetRepsString: '25 sec + 15 crunches', restTimerSeconds: 45, instructions: 'Side plank: body straight, one forearm down. Then stand and crunch elbow to same-side knee.', proTip: 'Both in same set.', targetMuscle: 'Obliques · Side core', sets: genSets(3, 15), imageUrl: '/exercises/side plank.jpg', aiImageUrl: '/ai-exercises/side_plank.png', detailedSteps: [
      "Hold a side plank for 25 seconds, keeping your body in a perfectly straight line.",
      "Support your weight on one forearm and the side of your bottom foot.",
      "Immediately transition to standing and perform 15 oblique crunches.",
      "Bring your elbow down to meet your knee on the same side for each crunch."
    ] },
    { id: 'wed-7', name: 'Plank (forearm)', targetSets: 3, targetRepsString: '40 sec', restTimerSeconds: 45, instructions: 'Straight line from head to heel. Don\'t let hips drop or rise. Breathe steadily.', proTip: 'Head to heel — straight line.', targetMuscle: 'Full core · Deep stability', sets: genSets(3, 1), imageUrl: '/exercises/plank.jpg', aiImageUrl: '/ai-exercises/plank.png', detailedSteps: [
      "Place your forearms on the floor with elbows directly under your shoulders.",
      "Extend your legs back and support your weight on your toes.",
      "Keep your body in a perfectly straight line from head to heels.",
      "Engage your core and squeeze your glutes to prevent your hips from sagging."
    ] },
    { id: 'wed-8', name: 'Pallof Press (cable)', targetSets: 3, targetRepsString: '12 each side', restTimerSeconds: 45, instructions: 'Set cable at chest height. Stand sideways. Press straight out and hold 2 sec. Resist rotating.', proTip: 'Incredibly effective for side belly.', targetMuscle: 'Deep core · Anti-rotation', sets: genSets(3, 12), imageUrl: '/exercises/pallof press.jpg', aiImageUrl: '/ai-exercises/pallof_press.png', detailedSteps: [
      "Stand sideways to a cable machine with the handle at chest height.",
      "Grip the handle with both hands and step away to create tension.",
      "Press the handle straight out in front of your chest until arms are locked.",
      "Hold for 2 seconds, resisting the cable's pull to twist you, then return slowly."
    ] },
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
  cardio: [
    { name: 'Cycling', duration: '30–35 min', detail: 'Stationary or outdoor · Moderate', imageUrl: '/exercises/cycling.jpg' },
    { name: 'Jump Rope', duration: '25 min', detail: 'Post-session', imageUrl: '/exercises/jump rope.jpg' },
    { name: 'Stair Climbing', duration: '30 min', detail: 'Post-session', imageUrl: '/exercises/stair climbing.jpg' }
  ],
  exercises: [
    { id: 'thu-1', name: 'Lat Pulldown (cable machine)', targetSets: 4, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Grip wide, pull bar to upper chest. Lean back slightly. Squeeze shoulder blades at bottom.', proTip: 'Squeeze shoulder blades.', targetMuscle: 'Lats · Biceps', sets: genSets(4, 12), imageUrl: '/exercises/Lat Pulldown (cable machine).jpg', aiImageUrl: '/ai-exercises/lat_pulldown.png', detailedSteps: [
      "Sit in the machine and secure your thighs firmly under the pads.",
      "Grip the bar slightly wider than shoulder-width with a secure overhand grip.",
      "Pull the bar down toward your upper chest while leaning back just slightly.",
      "Focus on driving your elbows down and squeezing your lats at the bottom."
    ] },
    { id: 'thu-2', name: 'Seated Cable Row', targetSets: 3, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Sit upright, pull handle to belly button. Elbows drive back — not flared.', proTip: 'Elbows drive back.', targetMuscle: 'Middle back · Rear delts · Biceps', sets: genSets(3, 12), imageUrl: '/exercises/Seated Cable Row.jpg', aiImageUrl: '/ai-exercises/seated_row.png', detailedSteps: [
      "Sit at the machine with feet secured and knees slightly bent.",
      "Grip the handle and sit upright with a neutral spine.",
      "Pull the handle toward your midsection, driving your elbows back and squeezing your shoulder blades.",
      "Return the weight with control, allowing your lats to stretch without rounding your back."
    ] },
    { id: 'thu-3', name: 'Dumbbell Single-Arm Row', targetSets: 3, targetRepsString: '10 each arm', restTimerSeconds: 60, instructions: 'Support on bench with one knee + hand. Pull dumbbell to hip. Elbow close to body.', proTip: 'Elbow close to body throughout.', targetMuscle: 'Mid-back · Lats', sets: genSets(3, 10), imageUrl: '/exercises/Dumbbell Single-Arm Row.jpg', aiImageUrl: '/ai-exercises/one_arm_row.png', detailedSteps: [
      "Place one knee and one hand on a flat bench for support, keeping your back parallel to the floor.",
      "Hold a dumbbell in the other hand with your arm extended.",
      "Drive your elbow up and back, pulling the weight toward your hip rather than your chest.",
      "Squeeze your lat at the top and lower the weight with a full stretch."
    ] },
    { id: 'thu-4', name: 'Face Pulls (cable)', targetSets: 3, targetRepsString: '15', restTimerSeconds: 45, instructions: 'Cable at head height. Pull rope to face, elbows flared out.', proTip: 'Critical for shoulder health and posture.', targetMuscle: 'Rear deltoids · Rotator cuff', sets: genSets(3, 15), imageUrl: '/exercises/Face Pulls (cable).jpg', aiImageUrl: '/ai-exercises/face_pulls.png', detailedSteps: [
      "Set the cable pulley to forehead height and attach a double-rope handle.",
      "Grip the rope with your thumbs facing you and step back to create tension.",
      "Pull the rope toward your face while pulling the ends apart.",
      "Flare your elbows out and squeeze your rear deltoids at the end of the movement."
    ] },
    { id: 'thu-5', name: 'Dumbbell Bicep Curl', targetSets: 3, targetRepsString: '12', restTimerSeconds: 45, instructions: 'Elbows pinned to sides. Curl fully, lower slowly (3 seconds down). No swinging.', proTip: '3 seconds on the negative.', targetMuscle: 'Biceps', sets: genSets(3, 12), imageUrl: '/exercises/Dumbbell Bicep Curl.jpg', aiImageUrl: '/ai-exercises/bicep_curl.png', detailedSteps: [
      "Stand with a dumbbell in each hand, feet shoulder-width apart.",
      "Pin your elbows to your sides and curl the weights up toward your shoulders.",
      "Squeeze your biceps hard at the peak of the contraction.",
      "Lower the weights slowly over a count of 3 seconds to maximize tension."
    ] },
    { id: 'thu-6', name: 'Hammer Curl (neutral grip)', targetSets: 3, targetRepsString: '12', restTimerSeconds: 45, instructions: 'Thumbs up grip. Same motion as bicep curl but neutral grip.', proTip: 'Works brachialis for thickness.', targetMuscle: 'Brachialis + Forearm', sets: genSets(3, 12), imageUrl: '/exercises/Hammer Curl (neutral grip).jpg', aiImageUrl: '/ai-exercises/hammer_curl.png', detailedSteps: [
      "Hold dumbbells with a neutral grip (palms facing your body).",
      "Keep your elbows pinned to your sides and curl the weights up.",
      "Focus on the contraction in the brachialis and forearm.",
      "Lower the weights slowly to maintain control and tension."
    ] },
    { id: 'thu-7', name: 'Romanian Deadlift', targetSets: 3, targetRepsString: '10', restTimerSeconds: 60, instructions: 'Hinge at hips, push bum back, feel hamstring stretch. Keep back flat.', proTip: 'Keeps lower body burning 3x a week.', targetMuscle: 'Hamstrings · Glutes · Lower back', sets: genSets(3, 10), imageUrl: '/exercises/romanian deadlift.jpg', aiImageUrl: '/ai-exercises/rdl.png', detailedSteps: [
      "Stand with feet hip-width apart, holding dumbbells in front of your thighs.",
      "Hinge at your hips and push your glutes back while keeping your back perfectly flat.",
      "Lower the weights slowly down your legs until you feel a deep stretch in your hamstrings.",
      "Drive your hips forward to return to the starting position, squeezing your glutes at the top."
    ] },
    { id: 'thu-8', name: 'Reverse Fly (dumbbell)', targetSets: 3, targetRepsString: '15', restTimerSeconds: 45, instructions: 'Hinge forward 45°. Arms hanging. Raise both arms out to sides, squeezing rear delts.', proTip: 'Very light weight. Slow.', targetMuscle: 'Rear deltoids · Upper back', sets: genSets(3, 15), imageUrl: '/exercises/Reverse Fly (dumbbell).jpg', aiImageUrl: '/ai-exercises/reverse_fly.png', detailedSteps: [
      "Hinge forward at the hips until your torso is nearly parallel to the floor.",
      "Hold a pair of light dumbbells with a neutral grip, arms hanging down naturally.",
      "Raise your arms out to the sides with a slight bend in the elbows, squeezing your rear delts.",
      "Lower the weights slowly to the starting position without swinging."
    ] },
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
  cardio: [
    { name: 'Brisk Walk', duration: '25–30 min', detail: 'Pre-session if possible', imageUrl: '/exercises/brisk walk.jpg' },
    { name: 'Light Cycling', duration: '20 min', detail: 'Low resistance', imageUrl: '/exercises/cycling.jpg' }
  ],
  exercises: [
    { id: 'fri-1', name: 'Romanian Deadlift (dumbbells)', targetSets: 4, targetRepsString: '10', restTimerSeconds: 90, instructions: 'Feet hip-width. Hinge at hips, push bum back. Feel hamstring stretch. Keep back FLAT.', proTip: 'Keep back FLAT always.', targetMuscle: 'Hamstrings · Glutes · Lower back', sets: genSets(4, 10), imageUrl: '/exercises/romanian deadlift.jpg', aiImageUrl: '/ai-exercises/rdl.png', detailedSteps: [
      "Stand with dumbbells in front of your thighs, feet hip-width apart.",
      "Hinge at your hips and push your glutes back as far as possible.",
      "Lower the weights slowly until you feel a deep stretch in your hamstrings.",
      "Squeeze your glutes and push your hips forward to stand back up."
    ] },
    { id: 'fri-2', name: 'Smith Machine Hip Thrust', targetSets: 4, targetRepsString: '15', restTimerSeconds: 60, instructions: 'Shoulders on bench, bar across hips (use pad). Drive hips up, squeeze glutes hard at top. Hold 2 sec.', proTip: 'Hold 2 sec at top squeeze.', targetMuscle: 'Glutes', sets: genSets(4, 15), imageUrl: '/exercises/Smith Machine Hip Thrust.jpg', aiImageUrl: '/ai-exercises/smith_machine_hip_thrust.png', detailedSteps: [
      "Sit on the floor with your upper back against a bench and the bar across your hips.",
      "Drive through your heels to lift your hips toward the ceiling.",
      "Squeeze your glutes hard at the top and hold for 2 full seconds.",
      "Lower your hips back down toward the floor slowly."
    ] },
    { id: 'fri-3', name: 'Walking Lunges', targetSets: 3, targetRepsString: '10 each leg', restTimerSeconds: 60, instructions: 'Step forward, drop back knee toward floor. Knee doesn\'t go past toe.', proTip: 'Step through and continue walking.', targetMuscle: 'Quads · Glutes · Balance', sets: genSets(3, 10), imageUrl: '/exercises/Walking Lunges.jpg', aiImageUrl: '/ai-exercises/walking_lunges.png', detailedSteps: [
      "Stand tall and take a large controlled step forward with your right leg.",
      "Lower your hips until both knees are bent at approximately a 90-degree angle.",
      "Your back knee should hover just above the floor without touching it.",
      "Drive through your front heel to step forward into the next lunge with your left leg."
    ] },
    { id: 'fri-4', name: 'Leg Extension Machine', targetSets: 3, targetRepsString: '15', restTimerSeconds: 45, instructions: 'Extend fully, hold 1 second at top. Lower slowly. Don\'t use momentum.', proTip: 'Feel the quad burn.', targetMuscle: 'Quads', sets: genSets(3, 15), imageUrl: '/exercises/leg extension.jpg', aiImageUrl: '/ai-exercises/leg_extension.png', detailedSteps: [
      "Sit in the machine and adjust the pad so it rests comfortably against your lower shins.",
      "Extend your legs fully until they are straight in front of you, focusing on the quad squeeze.",
      "Hold the contraction at the peak for one full second.",
      "Lower the weight slowly under full control to the starting position."
    ] },
    { id: 'fri-5', name: 'Donkey Kicks (bodyweight)', targetSets: 3, targetRepsString: '15 each leg', restTimerSeconds: 45, instructions: 'On hands and knees. Kick one leg back and up, squeeze glute at top. Keep hips level.', proTip: 'Progress to ankle weights at week 3.', targetMuscle: 'Glutes', sets: genSets(3, 15), imageUrl: '/exercises/donkey kicks.png', aiImageUrl: '/ai-exercises/donkey_kicks.png', detailedSteps: [
      "Start on all fours with hands under shoulders and knees under hips.",
      "Keep one knee bent at 90 degrees and lift that leg up behind you.",
      "Squeeze your glutes hard at the top as if pushing your foot toward the ceiling.",
      "Lower back to the start without touching the knee to the floor."
    ] },
    { id: 'fri-6', name: 'Step-Ups (bench or box)', targetSets: 3, targetRepsString: '10 each leg', restTimerSeconds: 60, instructions: 'Drive through the heel. Don\'t push off the floor leg. Full hip extension at top.', proTip: 'Drive through the heel.', targetMuscle: 'Quads · Glutes · Balance', sets: genSets(3, 10), imageUrl: '/exercises/step ups.jpg', aiImageUrl: '/ai-exercises/step_ups.png', detailedSteps: [
      "Place one foot firmly on a stable bench or box.",
      "Drive through that heel to lift your entire body up until the leg is straight.",
      "Avoid pushing off with the foot on the floor; let the top leg do the work.",
      "Lower yourself back down with control, keeping your core engaged."
    ] },
    { id: 'fri-7', name: 'Hip Abductor Machine', targetSets: 3, targetRepsString: '15', restTimerSeconds: 45, instructions: 'Push knees outward against resistance. Slow and controlled. Full range.', proTip: 'Targets pear-shape area.', targetMuscle: 'Outer thigh · Hip muscles', sets: genSets(3, 15), imageUrl: '/exercises/Leg Press (machine).jpg', aiImageUrl: '/ai-exercises/hip_abductor.png', detailedSteps: [
      "Sit in the machine and place your outer knees against the pads.",
      "Push your knees outward as far as possible against the resistance.",
      "Hold the outward contraction for a second.",
      "Return slowly to the starting position."
    ] },
    { id: 'fri-8', name: 'Hip Adductor Machine', targetSets: 3, targetRepsString: '15', restTimerSeconds: 45, instructions: 'Squeeze knees together against resistance. Full range of motion. Do right after abductor.', proTip: 'Do right after abductor machine.', targetMuscle: 'Inner thighs', sets: genSets(3, 15), imageUrl: '/exercises/sumo squat.jpg', aiImageUrl: '/ai-exercises/hip_adductor.png', detailedSteps: [
      "Sit in the machine and place your inner knees against the pads.",
      "Squeeze your legs together toward the center against the resistance.",
      "Contract the inner thigh muscles hard at the point of contact.",
      "Return slowly to a wide stretch position."
    ] },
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
  cardio: [
    { name: 'Jump Rope', duration: '25 min', detail: 'Steady pace · Post-session', imageUrl: '/exercises/jump rope.jpg' },
    { name: 'HIIT Circuit', duration: '20–25 min', detail: 'Burpees + High Knees + Jumping Jacks', imageUrl: '/exercises/hiit circuit.jpg' },
    { name: 'Brisk Walk', duration: '40 min', detail: 'Add if fatigued from lifting', imageUrl: '/exercises/brisk walk.jpg' }
  ],
  exercises: [
    { id: 'sat-1', name: 'Goblet Squat with pause', targetSets: 3, targetRepsString: '12', restTimerSeconds: 60, instructions: 'Pause 2 seconds at the bottom. Builds strength and mind-muscle connection faster.', proTip: 'Pause 2 sec at the bottom.', targetMuscle: 'Quads · Glutes · Core', sets: genSets(3, 12), imageUrl: '/exercises/goblet squat.jpg', aiImageUrl: '/ai-exercises/goblet_squat.png', detailedSteps: [
      "Hold a dumbbell at chest height and squat down until thighs are parallel to floor.",
      "Hold the bottom position for 2 full seconds, staying tight.",
      "Drive back up to a standing position.",
      "Focus on maintaining perfect posture during the pause."
    ] },
    { id: 'sat-2', name: 'Bulgarian Split Squat', targetSets: 3, targetRepsString: '10 each leg', restTimerSeconds: 75, instructions: 'Rear foot on bench, front foot forward. Lower back knee toward floor. Keep torso upright.', proTip: 'Start bodyweight only.', targetMuscle: 'Quads · Glutes · Single leg strength', sets: genSets(3, 10), imageUrl: '/exercises/bulgarian split squat.jpg', aiImageUrl: '/ai-exercises/bulgarian_split_squat.png', detailedSteps: [
      "Place your back foot on a bench behind you and step your front foot forward.",
      "Lower your back knee toward the floor until your front thigh is parallel to the ground.",
      "Drive through the front heel to return to a standing position.",
      "Keep your torso upright and don't let your front knee drift past your toes."
    ] },
    { id: 'sat-3', name: 'Dumbbell Bench Press (flat)', targetSets: 3, targetRepsString: '10', restTimerSeconds: 60, instructions: 'Lie on bench, dumbbells at chest. Press up, bring slightly inward at top.', proTip: 'Full range of motion.', targetMuscle: 'Chest · Shoulders · Triceps', sets: genSets(3, 10), imageUrl: '/exercises/dumbell bench press.jpg', aiImageUrl: '/ai-exercises/db_bench_press.png', detailedSteps: [
      "Lie on a flat bench with dumbbells held over your chest.",
      "Lower the weights slowly to the sides of your chest.",
      "Press the weights back up and slightly inward toward each other.",
      "Squeeze your chest at the top of every rep."
    ] },
    { id: 'sat-4', name: 'Dumbbell Row (both arms)', targetSets: 3, targetRepsString: '10 each', restTimerSeconds: 60, instructions: 'Full body session — hit back too. Keep it moving, not super heavy today.', proTip: 'Not super heavy today.', targetMuscle: 'Back · Biceps', sets: genSets(3, 10), imageUrl: '/exercises/Seated Cable Row.jpg', aiImageUrl: '/ai-exercises/bent_over_row.png', detailedSteps: [
      "Hinge forward at the hips while holding dumbbells, keeping back flat.",
      "Pull both dumbbells toward your hips, driving your elbows back.",
      "Squeeze your back muscles at the top of the row.",
      "Lower the weights slowly to the starting position."
    ] },
    { id: 'sat-5', name: 'Dumbbell Romanian Deadlift', targetSets: 3, targetRepsString: '10', restTimerSeconds: 60, instructions: 'Lower body is the priority all week. Hitting it again Saturday locks in the habit.', proTip: 'Locks in the habit.', targetMuscle: 'Hamstrings · Glutes · Lower back', sets: genSets(3, 10), imageUrl: '/exercises/romanian deadlift.jpg', aiImageUrl: '/ai-exercises/rdl.png', detailedSteps: [
      "Hold dumbbells at your thighs and hinge at the hips.",
      "Lower the weights slowly while pushing your glutes back.",
      "Stop when you feel a deep stretch in your hamstrings.",
      "Push your hips forward to return to a standing position."
    ] },
    { id: 'sat-6', name: 'Plank + Side Plank combo', targetSets: 3, targetRepsString: '30 sec + 25 sec each side', restTimerSeconds: 45, instructions: 'Finish every Saturday with this combo. End-of-week core burnout.', proTip: 'End-of-week core burnout.', targetMuscle: 'Full core · Obliques', sets: genSets(3, 1), imageUrl: '/exercises/plank.jpg', aiImageUrl: '/ai-exercises/plank.png', detailedSteps: [
      "Hold a standard forearm plank for 30 seconds.",
      "Immediately transition to a side plank for 25 seconds on each side.",
      "Focus on keeping your body straight and core tight throughout the entire cycle.",
      "Rest for 45 seconds after completing one full round of all three planks."
    ] },
    { id: 'sat-7', name: 'Standing Calf Raises', targetSets: 3, targetRepsString: '20', restTimerSeconds: 45, instructions: 'Full range, hold at top. Calves respond well to high reps.', proTip: 'Don\'t rush.', targetMuscle: 'Calves', sets: genSets(3, 20), imageUrl: '/exercises/standing calf raises.jpg', aiImageUrl: '/ai-exercises/calf_raises.png', detailedSteps: [
      "Stand on the edge of a step and rise onto your toes.",
      "Hold the peak contraction for a full second.",
      "Lower your heels as far as they can go for a deep stretch.",
      "Maintain a slow, controlled tempo for all reps."
    ] },
    { id: 'sat-8', name: 'Dumbbell Shoulder Press', targetSets: 3, targetRepsString: '10', restTimerSeconds: 60, instructions: 'Seated or standing. Saturday full body means touching every major group. Moderate weight.', proTip: 'Moderate weight.', targetMuscle: 'Shoulders', sets: genSets(3, 10), imageUrl: '/exercises/dumbbell shoulder press.jpg', aiImageUrl: '/ai-exercises/db_shoulder_press.png', detailedSteps: [
      "Hold dumbbells at shoulder height with palms facing forward.",
      "Press the weights straight up over your head.",
      "Stop just before your elbows lock out.",
      "Lower slowly back to the starting position."
    ] },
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
