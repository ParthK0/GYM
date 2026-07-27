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
  workoutTitle: 'Chest + Triceps',
  workoutDuration: '75 min',
  primaryFocus: 'Chest, Triceps',
  cardio: [
    { name: 'Jump Rope', duration: '20 min', detail: 'Steady pace · Post-session', imageUrl: '/exercises/jump rope.jpg' },
    { name: 'Shadow Boxing', duration: '25–30 min', detail: 'Active arms, light legs · Post-session', imageUrl: '/exercises/shadow boxing.jpg' },
    { name: 'Rowing Machine', duration: '25 min', detail: 'Moderate pace · Post-session', imageUrl: '/exercises/rowing machine.jpg' }
  ],
  exercises: [
    {
      id: 'mon-1',
      name: 'Flat Dumbbell Bench Press',
      targetSets: 4,
      targetRepsString: '12',
      restTimerSeconds: 60,
      instructions: 'Lie flat on bench. Press dumbbells upward, squeeze chest. Lower until elbows at 90°.',
      proTip: 'Squeeze your chest at the top.',
      targetMuscle: 'Chest · Front Shoulders · Triceps',
      sets: genSets(4, 12),
      imageUrl: '/exercises/dumbell bench press.jpg',
      aiImageUrl: '/ai-exercises/db_bench_press.png',
      detailedSteps: [
        "Lie flat on the bench with a dumbbell in each hand, resting on your thighs.",
        "Kick the weights up and hold them over your chest, arms extended.",
        "Lower the weights slowly until your elbows are at a 90-degree angle.",
        "Press the weights back up to the start and squeeze your chest hard."
      ]
    },
    {
      id: 'mon-2',
      name: 'Incline Chest Press',
      targetSets: 3,
      targetRepsString: '12',
      restTimerSeconds: 60,
      instructions: 'Bench at 30–45°. Press dumbbells upward above upper chest.',
      proTip: 'Focus on upper chest squeeze.',
      targetMuscle: 'Upper Chest · Front Delts',
      sets: genSets(3, 12),
      imageUrl: '/exercises/incline Dumbbell Press.jpg',
      aiImageUrl: '/ai-exercises/incline_db_press.png',
      detailedSteps: [
        "Set the bench to a 30-45 degree incline.",
        "Hold dumbbells at chest level, elbows flared slightly.",
        "Press the weights toward the ceiling above your upper chest.",
        "Lower slowly until you feel the stretch in your upper pecs."
      ]
    },
    {
      id: 'mon-3',
      name: 'Machine Chest Flyes',
      targetSets: 3,
      targetRepsString: '12',
      restTimerSeconds: 60,
      instructions: 'Sit back firmly, grab handles with slight bend in elbows. Bring handles together in a wide arc.',
      proTip: 'Keep slight bend in elbows.',
      targetMuscle: 'Inner Chest · Pec Stretch',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Machine Chest Flyes.jpg',
      aiImageUrl: '/ai-exercises/chest_flyes.png',
      detailedSteps: [
        "Sit back firmly, grab handles with a slight bend in elbows.",
        "Bring the handles together in a wide arc in front of your chest.",
        "Squeeze the chest muscles hard at the point of contraction.",
        "Return slowly to the start, feeling the stretch across the pecs."
      ]
    },
    {
      id: 'mon-4',
      name: 'Tricep Pushdown',
      targetSets: 3,
      targetRepsString: '15',
      restTimerSeconds: 45,
      instructions: 'Side profile: Elbows pinned to ribs. Lean slightly forward. Full extension to thighs.',
      proTip: 'Elbows locked to sides.',
      targetMuscle: 'Triceps',
      sets: genSets(3, 15),
      imageUrl: '/exercises/tricep pushdown.jpg',
      aiImageUrl: '/ai-exercises/tricep_pushdown.png',
      detailedSteps: [
        "Stand with a slight forward lean, elbows pinned to your ribs.",
        "Grip the bar and push straight down until arms are fully locked.",
        "Squeeze the triceps at the bottom for maximum contraction.",
        "Control the return until the bar reaches chest height."
      ]
    },
    {
      id: 'mon-5',
      name: 'Overhead Tricep Extension',
      targetSets: 3,
      targetRepsString: '12',
      restTimerSeconds: 60,
      instructions: 'Hold 1 dumbbell with both hands behind head. Lower slowly, extend fully. Keep elbows close.',
      proTip: 'Keep elbows close to head.',
      targetMuscle: 'Long Head of Triceps',
      sets: genSets(3, 12),
      imageUrl: '/exercises/overhead tricep extension.jpg',
      aiImageUrl: '/ai-exercises/overhead_tricep.png',
      detailedSteps: [
        "Hold one dumbbell with both hands behind your head.",
        "Lower the weight by bending at the elbows until forearms are below parallel.",
        "Extend your arms upward to lift the weight back up.",
        "Keep elbows tucked in close to your ears throughout."
      ]
    },
    {
      id: 'mon-6',
      name: 'Single-Arm Tricep Extension',
      targetSets: 3,
      targetRepsString: '12 each arm',
      restTimerSeconds: 45,
      instructions: 'Isolate each tricep independently. Keep upper arm stationary, extend forearm fully.',
      proTip: 'No momentum; squeeze tricep at full lockout.',
      targetMuscle: 'Triceps (Lateral & Medial Head)',
      sets: genSets(3, 12),
      imageUrl: '/exercises/tricep pushdown.jpg',
      aiImageUrl: '/ai-exercises/tricep_pushdown.png',
      detailedSteps: [
        "Stand facing cable machine or hold a single dumbbell overhead.",
        "Lock your upper arm in place next to your torso.",
        "Extend your arm fully down/out, contracting the tricep peak.",
        "Slowly return to the start and finish all reps before switching sides."
      ]
    }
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
  workoutTitle: 'Legs (Quad-dominant)',
  workoutDuration: '70 min',
  primaryFocus: 'Quads, Calves, Lower Body',
  cardio: [
    { name: 'Brisk Walk', duration: '30–35 min', detail: 'Pre-session · Protect leg recovery', imageUrl: '/exercises/brisk walk.jpg' }
  ],
  exercises: [
    {
      id: 'tue-1',
      name: 'Squats',
      targetSets: 4,
      targetRepsString: '12',
      restTimerSeconds: 60,
      instructions: 'Barbell or Goblet Squat. Squat deep with chest up and knees tracking in line with toes.',
      proTip: 'Drive through heels and keep chest upright.',
      targetMuscle: 'Quads · Glutes · Core',
      sets: genSets(4, 12),
      imageUrl: '/exercises/Goblet Squat.jpg',
      aiImageUrl: '/ai-exercises/goblet_squat.png',
      detailedSteps: [
        "Stand with feet shoulder-width apart, holding weight at chest or bar across upper back.",
        "Break at hips and knees simultaneously to lower into a deep squat.",
        "Keep back neutral and knees tracking over toes.",
        "Drive firmly through your heels to return to standing position."
      ]
    },
    {
      id: 'tue-2',
      name: 'Leg Press',
      targetSets: 3,
      targetRepsString: '12',
      restTimerSeconds: 60,
      instructions: 'Feet shoulder-width on platform. Lower until knees are at 90°. Don’t lock knees at top.',
      proTip: 'Don\'t lock knees at the top.',
      targetMuscle: 'Quads · Glutes',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Leg Press.jpg',
      aiImageUrl: '/ai-exercises/leg_press.png',
      detailedSteps: [
        "Sit in the machine and place feet hip-width apart on the platform.",
        "Lower the platform toward you until your knees are at a 90-degree angle.",
        "Push the platform away by driving through your heels.",
        "Stop just before your knees lock to maintain muscle tension."
      ]
    },
    {
      id: 'tue-3',
      name: 'Leg Curl (both sides)',
      targetSets: 3,
      targetRepsString: '12',
      restTimerSeconds: 45,
      instructions: 'Focus on squeezing your hamstrings at the top of the move. Control the descent.',
      proTip: 'Squeeze hamstrings at top.',
      targetMuscle: 'Hamstrings',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Lying Leg Curl.jpg',
      aiImageUrl: '/ai-exercises/lying_leg_curl.png',
      detailedSteps: [
        "Lie face down on the machine with the pad against your lower calves.",
        "Curl your legs upward toward your glutes by squeezing your hamstrings.",
        "Pause and squeeze at the top of the movement.",
        "Lower the weight back down slowly and with full control."
      ]
    },
    {
      id: 'tue-4',
      name: 'Calf Raises',
      targetSets: 3,
      targetRepsString: '20',
      restTimerSeconds: 30,
      instructions: 'Use a step if possible to get full range. Rise onto toes, hold 1 sec, lower heels slowly.',
      proTip: 'Use a step for maximum range.',
      targetMuscle: 'Calves',
      sets: genSets(3, 20),
      imageUrl: '/exercises/Standing Calf Raises.jpg',
      aiImageUrl: '/ai-exercises/calf_raises.png',
      detailedSteps: [
        "Stand on the edge of a step with your heels hanging off.",
        "Rise as high as possible on the balls of your feet by contracting your calves.",
        "Squeeze your calves hard at the top and hold for one second.",
        "Lower your heels below the step for a deep stretch."
      ]
    },
    {
      id: 'tue-5',
      name: 'Walking Lunges',
      targetSets: 3,
      targetRepsString: '10 each leg',
      restTimerSeconds: 60,
      instructions: 'Step forward, drop back knee toward floor. Drive through front heel into next stride.',
      proTip: 'Step through and maintain balance.',
      targetMuscle: 'Quads · Glutes · Balance',
      sets: genSets(3, 10),
      imageUrl: '/exercises/Walking Lunges.jpg',
      aiImageUrl: '/ai-exercises/walking_lunges.png',
      detailedSteps: [
        "Stand tall and take a large controlled step forward.",
        "Lower your hips until both knees are bent at 90 degrees.",
        "Keep front knee tracking over your foot, back knee hovering above floor.",
        "Drive through front heel to step into the next lunge."
      ]
    }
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
  workoutTitle: 'Shoulders + Abs',
  workoutDuration: '80 min',
  primaryFocus: 'Shoulders, Rear Delts, Core',
  cardio: [
    { name: 'HIIT Sprints', duration: '20 min', detail: '20s on / 40s off · Main cardio day', imageUrl: '/exercises/hiit sprints.jpg' },
    { name: 'Jump Rope Intervals', duration: '30 min', detail: 'Go hard', imageUrl: '/exercises/jump rope.jpg' },
    { name: 'Circuit', duration: '25 min', detail: 'Mountain Climbers + High Knees', imageUrl: '/exercises/circuit.jpg' }
  ],
  exercises: [
    {
      id: 'wed-1',
      name: 'Shoulder Press',
      targetSets: 4,
      targetRepsString: '10',
      restTimerSeconds: 60,
      instructions: 'Seated or standing DB Shoulder Press. Push straight up over head, control lowering.',
      proTip: 'Keep core tight, don\'t arch lower back.',
      targetMuscle: 'Front + Side Deltoids',
      sets: genSets(4, 10),
      imageUrl: '/exercises/dumbbell shoulder press.jpg',
      aiImageUrl: '/ai-exercises/db_shoulder_press.png',
      detailedSteps: [
        "Sit upright on a supported bench, feet flat.",
        "Start with dumbbells at ear level, palms facing forward.",
        "Press straight up until arms are extended but not locked.",
        "Lower slowly back to starting position."
      ]
    },
    {
      id: 'wed-2',
      name: 'Straight Dumbbell Raise',
      targetSets: 3,
      targetRepsString: '12',
      restTimerSeconds: 45,
      instructions: 'Raise dumbbells straight out in front to shoulder height. Slow controlled motion.',
      proTip: 'Avoid using body momentum.',
      targetMuscle: 'Front Deltoids',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Dumbbell Lateral Raises.jpg',
      aiImageUrl: '/ai-exercises/lateral_raises.png',
      detailedSteps: [
        "Stand upright holding dumbbells in front of your thighs.",
        "Raise arms straight out in front of you until shoulder height.",
        "Pause for 1 second at the top.",
        "Lower back down slowly under control."
      ]
    },
    {
      id: 'wed-3',
      name: 'Lateral Raises',
      targetSets: 3,
      targetRepsString: '15',
      restTimerSeconds: 45,
      instructions: 'Light weight. Raise arms out to sides to shoulder height only. Controlled descent.',
      proTip: 'Lead with elbows, no swinging.',
      targetMuscle: 'Side Deltoids',
      sets: genSets(3, 15),
      imageUrl: '/exercises/Dumbbell Lateral Raises.jpg',
      aiImageUrl: '/ai-exercises/lateral_raises.png',
      detailedSteps: [
        "Stand tall, dumbbells at sides, slight bend in elbows.",
        "Lift weights out to your sides until shoulder height.",
        "Maintain slight forward tilt of dumbbells at top.",
        "Control descent to maximize time under tension."
      ]
    },
    {
      id: 'wed-4',
      name: 'Face Pull',
      targetSets: 3,
      targetRepsString: '15',
      restTimerSeconds: 45,
      instructions: 'Cable at eye level with rope. Pull to face while flaring elbows out. Fixes rear delt gap.',
      proTip: 'Critical for posture & rear delts.',
      targetMuscle: 'Rear Deltoids · Rotator Cuff',
      sets: genSets(3, 15),
      imageUrl: '/exercises/Face Pulls (cable).jpg',
      aiImageUrl: '/ai-exercises/face_pulls.png',
      detailedSteps: [
        "Set cable pulley to forehead height and attach rope handle.",
        "Grip rope with thumbs facing backward and step back.",
        "Pull rope toward your face while pulling ends apart.",
        "Flare elbows wide and squeeze rear delts at peak."
      ]
    },
    {
      id: 'wed-5',
      name: 'Crunches',
      targetSets: 3,
      targetRepsString: '20',
      restTimerSeconds: 30,
      instructions: 'Hands behind ears. Exhale on the way up, lift shoulder blades off floor.',
      proTip: 'Don\'t pull your neck.',
      targetMuscle: 'Upper Abs',
      sets: genSets(3, 20),
      imageUrl: '/exercises/crunches.jpg',
      aiImageUrl: '/ai-exercises/crunches.png',
      detailedSteps: [
        "Lie on your back with knees bent and feet flat.",
        "Place hands lightly behind head with elbows wide.",
        "Exhale and lift shoulder blades off floor using abs.",
        "Lower down slowly keeping core engaged."
      ]
    },
    {
      id: 'wed-6',
      name: 'Cyclic Crunches',
      targetSets: 3,
      targetRepsString: '20',
      restTimerSeconds: 30,
      instructions: 'Alternating bicycle crunches. Elbow to opposite knee with controlled leg extension.',
      proTip: 'Slow and deliberate rotation.',
      targetMuscle: 'Obliques + Upper Abs',
      sets: genSets(3, 20),
      imageUrl: '/exercises/bicycle crunches.jpg',
      aiImageUrl: '/ai-exercises/bicycle_crunches.png',
      detailedSteps: [
        "Lie on back with hands behind head.",
        "Bring one knee to chest while turning opposite elbow to touch.",
        "Extend other leg straight out without touching floor.",
        "Alternate sides in controlled bicycle motion."
      ]
    },
    {
      id: 'wed-7',
      name: 'Cable Wood Chopper',
      targetSets: 3,
      targetRepsString: '15 each side',
      restTimerSeconds: 30,
      instructions: 'High cable position. Pull handle diagonally down across body, rotating torso.',
      proTip: 'Target love handle area.',
      targetMuscle: 'Obliques · Side Belly',
      sets: genSets(3, 15),
      imageUrl: '/exercises/cable woodchopper.jpg',
      aiImageUrl: '/ai-exercises/cable_woodchopper.png',
      detailedSteps: [
        "Stand sideways to high cable pulley.",
        "Grip handle with both hands and pull diagonally down across hips.",
        "Rotate torso and pivot back foot as handle passes body.",
        "Return handle to top position slowly."
      ]
    },
    {
      id: 'wed-8',
      name: 'Russian Twist',
      targetSets: 3,
      targetRepsString: '20 (10 each side)',
      restTimerSeconds: 30,
      instructions: 'Sit on floor, lean back 45°. Rotate torso side to side with hands or light weight.',
      proTip: 'Keep core tight throughout.',
      targetMuscle: 'Obliques — side belly',
      sets: genSets(3, 20),
      imageUrl: '/exercises/russian twist.jpg',
      aiImageUrl: '/ai-exercises/russian_twist.png',
      detailedSteps: [
        "Sit on floor with knees bent, feet slightly off floor.",
        "Lean back to 45-degree angle.",
        "Rotate torso side to side, touching weight near floor.",
        "Maintain balance and core contraction."
      ]
    }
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
  workoutTitle: 'Back + Biceps',
  workoutDuration: '75 min',
  primaryFocus: 'Back, Lats, Biceps',
  cardio: [
    { name: 'Cycling', duration: '30–35 min', detail: 'Stationary or outdoor · Moderate', imageUrl: '/exercises/cycling.jpg' },
    { name: 'Jump Rope', duration: '25 min', detail: 'Post-session', imageUrl: '/exercises/jump rope.jpg' },
    { name: 'Stair Climbing', duration: '30 min', detail: 'Post-session', imageUrl: '/exercises/stair climbing.jpg' }
  ],
  exercises: [
    {
      id: 'thu-1',
      name: 'Lat Pulldown (close + far grip)',
      targetSets: 4,
      targetRepsString: '12',
      restTimerSeconds: 60,
      instructions: 'Alternate wide overhand grip and close neutral grip across sets. Pull bar to upper chest.',
      proTip: 'Drive elbows down, squeeze lats.',
      targetMuscle: 'Lats · Upper Back · Biceps',
      sets: genSets(4, 12),
      imageUrl: '/exercises/Lat Pulldown (cable machine).jpg',
      aiImageUrl: '/ai-exercises/lat_pulldown.png',
      detailedSteps: [
        "Sit in machine with thighs secured under pads.",
        "Perform wide grip sets pulling to upper chest, then close grip sets pulling lower.",
        "Squeeze lats hard at bottom contraction of every rep.",
        "Control bar path on ascension."
      ]
    },
    {
      id: 'thu-2',
      name: 'Seated Cable Row',
      targetSets: 3,
      targetRepsString: '12',
      restTimerSeconds: 60,
      instructions: 'Sit upright, pull handle to belly button. Drive elbows back without flaring.',
      proTip: 'Elbows drive back.',
      targetMuscle: 'Middle Back · Rear Delts · Biceps',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Seated Cable Row.jpg',
      aiImageUrl: '/ai-exercises/seated_row.png',
      detailedSteps: [
        "Sit with feet on footrests and knees slightly bent.",
        "Grip handle and sit tall with straight back.",
        "Pull handle to midsection driving elbows straight back.",
        "Return under control allowing lats to stretch."
      ]
    },
    {
      id: 'thu-3',
      name: 'Reverse Pec Deck / Rear Delt Machine Fly',
      targetSets: 3,
      targetRepsString: '15',
      restTimerSeconds: 45,
      instructions: 'Face machine with chest against pad. Pull handles out and back by squeezing rear delts.',
      proTip: 'Isolate upper back and rear shoulders.',
      targetMuscle: 'Rear Deltoids · Upper Back',
      sets: genSets(3, 15),
      imageUrl: '/exercises/Reverse Fly (dumbbell).jpg',
      aiImageUrl: '/ai-exercises/reverse_fly.png',
      detailedSteps: [
        "Sit facing machine chest flat against pad.",
        "Grip handles in front with slight bend in elbows.",
        "Contract rear delts to swing handles outward and back.",
        "Squeeze rear shoulders and slowly return to start."
      ]
    },
    {
      id: 'thu-4',
      name: 'Biceps Curl',
      targetSets: 3,
      targetRepsString: '12',
      restTimerSeconds: 45,
      instructions: 'Standing DB or Barbell Bicep Curl. Elbows pinned to sides. Controlled 3-sec negative.',
      proTip: '3 seconds on negative lowering.',
      targetMuscle: 'Biceps Brachii',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Dumbbell Bicep Curl.jpg',
      aiImageUrl: '/ai-exercises/bicep_curl.png',
      detailedSteps: [
        "Stand with dumbbells at sides, palms forward.",
        "Pin elbows to torso and curl weights toward shoulders.",
        "Squeeze biceps hard at top.",
        "Lower weights slowly over 3 seconds."
      ]
    },
    {
      id: 'thu-5',
      name: 'Hammer Curl',
      targetSets: 3,
      targetRepsString: '12',
      restTimerSeconds: 45,
      instructions: 'Thumbs up neutral grip. Keep elbows stationary and curl dumbbells straight up.',
      proTip: 'Works brachialis for arm thickness.',
      targetMuscle: 'Brachialis · Forearms',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Hammer Curl (neutral grip).jpg',
      aiImageUrl: '/ai-exercises/hammer_curl.png',
      detailedSteps: [
        "Hold dumbbells with neutral grip (palms facing each other).",
        "Keep elbows pinned to sides and curl weights up.",
        "Squeeze brachialis and forearms at peak.",
        "Lower under control."
      ]
    }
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
  workoutTitle: 'Legs (Hamstring/Glute-dominant)',
  workoutDuration: '70 min',
  primaryFocus: 'Hamstrings, Glutes, Quads',
  cardio: [
    { name: 'Brisk Walk', duration: '25–30 min', detail: 'Pre-session if possible', imageUrl: '/exercises/brisk walk.jpg' },
    { name: 'Light Cycling', duration: '20 min', detail: 'Low resistance', imageUrl: '/exercises/cycling.jpg' }
  ],
  exercises: [
    {
      id: 'fri-1',
      name: 'Romanian Deadlift',
      targetSets: 4,
      targetRepsString: '10',
      restTimerSeconds: 90,
      instructions: 'Feet hip-width. Hinge at hips, push bum back. Feel hamstring stretch. Keep back FLAT.',
      proTip: 'Keep back FLAT always (hip hinge).',
      targetMuscle: 'Hamstrings · Glutes · Lower Back',
      sets: genSets(4, 10),
      imageUrl: '/exercises/romanian deadlift.jpg',
      aiImageUrl: '/ai-exercises/rdl.png',
      detailedSteps: [
        "Stand holding weights in front of thighs, feet hip-width.",
        "Hinge at hips pushing glutes backward while lowering weights.",
        "Lower until deep stretch in hamstrings with flat spine.",
        "Drive hips forward to stand back up squeezing glutes."
      ]
    },
    {
      id: 'fri-2',
      name: 'Hip Thrust',
      targetSets: 4,
      targetRepsString: '15',
      restTimerSeconds: 60,
      instructions: 'Barbell or Smith Machine. Upper back on bench, bar over hips. Drive hips up, hold 2 sec at top.',
      proTip: 'Hold 2 sec squeeze at peak.',
      targetMuscle: 'Glutes',
      sets: genSets(4, 15),
      imageUrl: '/exercises/Smith Machine Hip Thrust.jpg',
      aiImageUrl: '/ai-exercises/smith_machine_hip_thrust.png',
      detailedSteps: [
        "Sit on floor with upper back against bench, bar over hips.",
        "Drive through heels to lift hips toward ceiling.",
        "Squeeze glutes hard at top for 2 full seconds.",
        "Lower hips back down slowly."
      ]
    },
    {
      id: 'fri-3',
      name: 'Leg Curl (both sides)',
      targetSets: 3,
      targetRepsString: '12',
      restTimerSeconds: 45,
      instructions: 'Lying or seated leg curl. Flex hamstrings to pull weight to glutes, lower slowly.',
      proTip: 'Control descent phase.',
      targetMuscle: 'Hamstrings',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Lying Leg Curl.jpg',
      aiImageUrl: '/ai-exercises/lying_leg_curl.png',
      detailedSteps: [
        "Position legs under lever pad against lower calves.",
        "Curl legs upward toward glutes by flexing hamstrings.",
        "Pause at top contraction.",
        "Return slowly to starting position."
      ]
    },
    {
      id: 'fri-4',
      name: 'Bulgarian Split Squat',
      targetSets: 3,
      targetRepsString: '10 each leg',
      restTimerSeconds: 75,
      instructions: 'Back foot elevated on bench. Lower back knee toward floor, drive through front heel.',
      proTip: 'Focus on front leg glute/quad drive.',
      targetMuscle: 'Glutes · Hamstrings · Quads',
      sets: genSets(3, 10),
      imageUrl: '/exercises/bulgarian split squat.jpg',
      aiImageUrl: '/ai-exercises/bulgarian_split_squat.png',
      detailedSteps: [
        "Place rear foot on bench behind you.",
        "Lower back knee down toward floor.",
        "Drive through front heel to return to top.",
        "Complete all reps before switching legs."
      ]
    }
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
  workoutTitle: 'Arms + Abs',
  workoutDuration: '80 min',
  primaryFocus: 'Biceps, Triceps, Core',
  cardio: [
    { name: 'Jump Rope', duration: '25 min', detail: 'Steady pace · Post-session', imageUrl: '/exercises/jump rope.jpg' },
    { name: 'HIIT Circuit', duration: '20–25 min', detail: 'Burpees + High Knees + Jumping Jacks', imageUrl: '/exercises/hiit circuit.jpg' },
    { name: 'Brisk Walk', duration: '40 min', detail: 'Add if fatigued from lifting', imageUrl: '/exercises/brisk walk.jpg' }
  ],
  exercises: [
    {
      id: 'sat-1',
      name: 'Incline Dumbbell Curl',
      targetSets: 3,
      targetRepsString: '12',
      restTimerSeconds: 60,
      instructions: 'Sit on 45-60° incline bench. Let arms hang back, curl dumbbells up for deep bicep stretch.',
      proTip: 'Deep stretch at bottom.',
      targetMuscle: 'Biceps (Long Head)',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Dumbbell Bicep Curl.jpg',
      aiImageUrl: '/ai-exercises/bicep_curl.png',
      detailedSteps: [
        "Sit on incline bench set to 45-60 degrees.",
        "Let arms hang straight down behind torso.",
        "Curl weights up toward shoulders keeping upper arms still.",
        "Lower under control for full bicep stretch."
      ]
    },
    {
      id: 'sat-2',
      name: 'Skull Crusher',
      targetSets: 3,
      targetRepsString: '12',
      restTimerSeconds: 60,
      instructions: 'Lie on bench with EZ-bar or DBs. Lower weight to forehead by bending elbows, then extend back up.',
      proTip: 'Keep upper arms fixed.',
      targetMuscle: 'Triceps',
      sets: genSets(3, 12),
      imageUrl: '/exercises/overhead tricep extension.jpg',
      aiImageUrl: '/ai-exercises/overhead_tricep.png',
      detailedSteps: [
        "Lie flat on bench holding weights over chest.",
        "Hinge at elbows to lower weight toward forehead.",
        "Pause briefly above forehead.",
        "Extend arms back to start by contracting triceps."
      ]
    },
    {
      id: 'sat-3',
      name: 'Cable Rope Curl',
      targetSets: 3,
      targetRepsString: '12',
      restTimerSeconds: 45,
      instructions: 'Attach rope to low cable pulley. Curl rope upward, pulling handles slightly apart at top.',
      proTip: 'Constant cable tension.',
      targetMuscle: 'Biceps · Brachialis',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Hammer Curl (neutral grip).jpg',
      aiImageUrl: '/ai-exercises/hammer_curl.png',
      detailedSteps: [
        "Attach rope to low pulley.",
        "Stand tall, grip rope handles neutral.",
        "Curl up while spreading handles outward at peak.",
        "Lower slowly under cable tension."
      ]
    },
    {
      id: 'sat-4',
      name: 'Overhead Dumbbell Extension',
      targetSets: 3,
      targetRepsString: '12',
      restTimerSeconds: 60,
      instructions: 'Hold 1 dumbbell with both hands behind head. Lower slowly, extend fully.',
      proTip: 'Keep elbows tucked close to head.',
      targetMuscle: 'Long Head of Triceps',
      sets: genSets(3, 12),
      imageUrl: '/exercises/overhead tricep extension.jpg',
      aiImageUrl: '/ai-exercises/overhead_tricep.png',
      detailedSteps: [
        "Hold dumbbell vertically behind head with both hands.",
        "Lower weight by bending elbows.",
        "Extend arms upward to lockout.",
        "Maintain elbows close to ears."
      ]
    },
    {
      id: 'sat-5',
      name: 'Plank',
      targetSets: 3,
      targetRepsString: '45s hold',
      restTimerSeconds: 45,
      instructions: 'Forearms and toes on ground, body in straight line from head to heels. Hold tight.',
      proTip: 'Squeeze glutes & brace abs.',
      targetMuscle: 'Full Core · Deep Stability',
      sets: genSets(3, 1),
      imageUrl: '/exercises/plank.jpg',
      aiImageUrl: '/ai-exercises/plank.png',
      detailedSteps: [
        "Place forearms on floor with elbows under shoulders.",
        "Extend legs back on toes.",
        "Keep body in straight line and brace core.",
        "Hold for target duration."
      ]
    },
    {
      id: 'sat-6',
      name: 'Crunches',
      targetSets: 3,
      targetRepsString: '20',
      restTimerSeconds: 30,
      instructions: 'Lie on back, knees bent. Exhale and lift shoulder blades off floor using abs.',
      proTip: 'Control the lower.',
      targetMuscle: 'Upper Abs',
      sets: genSets(3, 20),
      imageUrl: '/exercises/crunches.jpg',
      aiImageUrl: '/ai-exercises/crunches.png',
      detailedSteps: [
        "Lie on back with knees bent.",
        "Lift shoulder blades off floor flexing upper abs.",
        "Exhale at top contraction.",
        "Lower slowly."
      ]
    },
    {
      id: 'sat-7',
      name: 'Hanging Leg Raise',
      targetSets: 3,
      targetRepsString: '15',
      restTimerSeconds: 45,
      instructions: 'Hang from pull-up bar. Raise legs to 90 degrees flexing lower abs. Lower without momentum.',
      proTip: 'Avoid body swing.',
      targetMuscle: 'Lower Abs · Hip Flexors',
      sets: genSets(3, 15),
      imageUrl: '/exercises/reverse crunches.jpg',
      aiImageUrl: '/ai-exercises/reverse_crunc.png',
      detailedSteps: [
        "Hang from pull-up bar with overhand grip.",
        "Lift legs upward toward 90 degrees using lower abs.",
        "Pause briefly at top.",
        "Lower legs slowly back down without swinging."
      ]
    }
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
