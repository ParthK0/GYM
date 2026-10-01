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

/* ─────────────────────── MONDAY: CHEST + TRICEPS ─────────────────────── */
const monday: DailyPlan = {
  id: 'mon',
  dayName: 'Monday',
  workoutTitle: 'Chest + Triceps',
  workoutDuration: '75 min',
  primaryFocus: 'Chest, Triceps',
  cardio: [
    { name: 'Jump Rope', duration: '15–20 min', detail: 'Steady pace · Post-session conditioning', imageUrl: '/exercises/jump rope.jpg' },
    { name: 'Incline Treadmill Walk', duration: '20 min', detail: 'Speed 5–6 km/h · Incline 5–6', imageUrl: '/exercises/brisk walk.jpg' }
  ],
  exercises: [
    {
      id: 'mon-1',
      name: 'Dumbbell Flat Bench Press',
      targetSets: 4,
      targetRepsString: '8–12',
      restTimerSeconds: 75,
      instructions: 'Lie flat on bench. Press dumbbells upward, squeeze chest. Lower until elbows reach ~90° with a full pec stretch.',
      proTip: 'Retract shoulder blades and squeeze chest hard at the top.',
      targetMuscle: 'Chest · Front Delts · Triceps',
      sets: genSets(4, 10),
      imageUrl: '/exercises/dumbell bench press.jpg',
      aiImageUrl: '/ai-exercises/db_bench_press.png',
      detailedSteps: [
        "Lie flat on the bench holding dumbbells directly over mid-chest.",
        "Set shoulder blades back and down into the bench pad.",
        "Lower dumbbells slowly until elbows reach a 90-degree angle with a deep pec stretch.",
        "Press up and slightly inward, squeezing chest at peak contraction."
      ]
    },
    {
      id: 'mon-2',
      name: 'Incline Dumbbell Press',
      targetSets: 3,
      targetRepsString: '8–12',
      restTimerSeconds: 60,
      instructions: 'Set bench to 30–45°. Press dumbbells upward above upper chest with elbows tucked at 45° to torso.',
      proTip: 'Focus on upper clavicular chest squeeze without flaring elbows.',
      targetMuscle: 'Upper Chest · Front Delts',
      sets: genSets(3, 10),
      imageUrl: '/exercises/incline Dumbbell Press.jpg',
      aiImageUrl: '/ai-exercises/incline_db_press.png',
      detailedSteps: [
        "Set bench to 30–45 degrees incline.",
        "Hold dumbbells at shoulder height with palms facing forward.",
        "Press dumbbells upward above your upper chest.",
        "Lower under steady control until you feel a deep stretch in upper pecs."
      ]
    },
    {
      id: 'mon-3',
      name: 'Machine Chest Press',
      targetSets: 3,
      targetRepsString: '10–12',
      restTimerSeconds: 60,
      instructions: 'Adjust seat so handles align with mid-chest. Drive handles forward in controlled arc, squeeze pecs.',
      proTip: 'Keep shoulder blades pressed against the back pad; don’t round forward at extension.',
      targetMuscle: 'Mid & Lower Chest',
      sets: genSets(3, 10),
      imageUrl: '/exercises/dumbell bench press.jpg',
      aiImageUrl: '/ai-exercises/db_bench_press.png',
      detailedSteps: [
        "Adjust seat height so handles line up with mid-chest level.",
        "Grip handles firmly and retract shoulder blades.",
        "Drive weight forward until arms are almost fully extended.",
        "Return smoothly under tension without letting weight stack slam."
      ]
    },
    {
      id: 'mon-4',
      name: 'Cable/Machine Chest Fly',
      targetSets: 3,
      targetRepsString: '12–15',
      restTimerSeconds: 60,
      instructions: 'Maintain slight elbow bend throughout. Bring handles together in a wide hugging arc, squeezing pecs.',
      proTip: 'Focus on peak contraction; avoid shrugging or using shoulders to heave.',
      targetMuscle: 'Inner Chest · Pec Stretch',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Machine Chest Flyes.jpg',
      aiImageUrl: '/ai-exercises/chest_flyes.png',
      detailedSteps: [
        "Grip handles with slight bend in elbows and chest up.",
        "Bring handles together in a wide sweeping arc across your chest.",
        "Squeeze chest muscles hard for 1 second at the center.",
        "Slowly control the return to starting position feeling the deep stretch."
      ]
    },
    {
      id: 'mon-5',
      name: 'Cable Tricep Pushdown',
      targetSets: 3,
      targetRepsString: '10–15',
      restTimerSeconds: 45,
      instructions: 'Elbows pinned to ribs. Push bar or rope down until arms are fully locked out at thighs.',
      proTip: 'Keep upper arms completely stationary; only forearms move.',
      targetMuscle: 'Triceps (Lateral & Medial Head)',
      sets: genSets(3, 12),
      imageUrl: '/exercises/tricep pushdown.jpg',
      aiImageUrl: '/ai-exercises/tricep_pushdown.png',
      detailedSteps: [
        "Stand tall with slight forward lean, elbows pinned firmly to ribs.",
        "Grip bar/rope and push straight down until arms are fully extended.",
        "Squeeze triceps hard at bottom of movement.",
        "Resist the weight on the way up until forearms reach parallel."
      ]
    },
    {
      id: 'mon-6',
      name: 'Overhead Cable/Dumbbell Tricep Extension',
      targetSets: 3,
      targetRepsString: '10–15',
      restTimerSeconds: 60,
      instructions: 'Hold dumbbell or cable rope overhead. Lower weight behind head by bending elbows, then extend fully.',
      proTip: 'Keep elbows tucked close to head to maximize stretch on the tricep long head.',
      targetMuscle: 'Triceps (Long Head)',
      sets: genSets(3, 12),
      imageUrl: '/exercises/overhead tricep extension.jpg',
      aiImageUrl: '/ai-exercises/overhead_tricep.png',
      detailedSteps: [
        "Hold weight overhead with both hands, elbows pointing forward.",
        "Lower weight behind head slowly by hinging only at elbows.",
        "Feel the deep stretch in the long head of the triceps.",
        "Extend arms upward to press the weight back to lockout."
      ]
    },
    {
      id: 'mon-7',
      name: 'Single-Arm Cable Tricep Extension',
      targetSets: 2,
      targetRepsString: '12–15',
      restTimerSeconds: 45,
      instructions: 'Isolate each tricep independently without attachment or using single handle. Full lockout contraction.',
      proTip: 'Eliminates strength imbalances between left and right arms.',
      targetMuscle: 'Triceps (Isolation)',
      sets: genSets(2, 12),
      imageUrl: '/exercises/tricep pushdown.jpg',
      aiImageUrl: '/ai-exercises/tricep_pushdown.png',
      detailedSteps: [
        "Stand sideways or facing cable pulley with single handle in hand.",
        "Lock upper arm securely next to torso.",
        "Extend forearm down and backward, squeezing tricep at peak extension.",
        "Return slowly under control before switching sides."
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

/* ─────────────────────── TUESDAY: LEGS A ─────────────────────── */
const tuesday: DailyPlan = {
  id: 'tue',
  dayName: 'Tuesday',
  workoutTitle: 'Legs A (Quad-dominant)',
  workoutDuration: '75 min',
  primaryFocus: 'Quads, Calves, Lower Body',
  cardio: [
    { name: 'Brisk Walk', duration: '20–25 min', detail: 'Pre or post session · Protect leg recovery', imageUrl: '/exercises/brisk walk.jpg' }
  ],
  exercises: [
    {
      id: 'tue-1',
      name: 'Squat',
      targetSets: 4,
      targetRepsString: '6–10',
      restTimerSeconds: 90,
      instructions: 'Barbell or Goblet Squat. Squat deep with chest up, knees tracking in line with toes, driving through heels.',
      proTip: 'Brace core firmly and hit parallel or slightly below for maximum quad stimulus.',
      targetMuscle: 'Quads · Glutes · Core',
      sets: genSets(4, 8),
      imageUrl: '/exercises/Goblet Squat.jpg',
      aiImageUrl: '/ai-exercises/goblet_squat.png',
      detailedSteps: [
        "Stand with feet shoulder-width apart, toes turned slightly out.",
        "Break at hips and knees simultaneously to sit into a deep squat.",
        "Keep spine neutral and knees tracking over toes.",
        "Drive through mid-foot and heels to return to standing lockout."
      ]
    },
    {
      id: 'tue-2',
      name: 'Leg Press',
      targetSets: 3,
      targetRepsString: '10–12',
      restTimerSeconds: 75,
      instructions: 'Feet shoulder-width on platform. Lower until knees are at 90°. Don’t lock knees at top.',
      proTip: 'Keep lower back glued to pad; avoid letting hips curl upward.',
      targetMuscle: 'Quads · Glutes',
      sets: genSets(3, 10),
      imageUrl: '/exercises/Leg Press.jpg',
      aiImageUrl: '/ai-exercises/leg_press.png',
      detailedSteps: [
        "Position feet shoulder-width on carriage platform.",
        "Lower platform smoothly until knees are bent to 90 degrees.",
        "Drive weight up by pressing through the entire foot.",
        "Stop just short of knee lockout to sustain continuous tension."
      ]
    },
    {
      id: 'tue-3',
      name: 'Bulgarian Split Squat',
      targetSets: 3,
      targetRepsString: '8–10 each leg',
      restTimerSeconds: 60,
      instructions: 'Back foot elevated on bench. Lower back knee toward floor, drive through front heel.',
      proTip: 'Maintain slight forward torso lean to keep tension squarely on working quad & glute.',
      targetMuscle: 'Quads · Glutes · Balance',
      sets: genSets(3, 8),
      imageUrl: '/exercises/bulgarian split squat.jpg',
      aiImageUrl: '/ai-exercises/bulgarian_split_squat.png',
      detailedSteps: [
        "Place rear foot on bench behind you with front foot forward.",
        "Descend by bending front knee until thigh is parallel to floor.",
        "Keep back knee hovering just above floor level.",
        "Drive through front heel to return to top, finishing all reps per leg."
      ]
    },
    {
      id: 'tue-4',
      name: 'Leg Extension',
      targetSets: 3,
      targetRepsString: '12–15',
      restTimerSeconds: 45,
      instructions: 'Sit flush in machine with pad over lower shins. Extend legs fully, hold top squeeze for 1 second.',
      proTip: 'Control the descent slowly; don’t let the weight drop free.',
      targetMuscle: 'Quad Isolation (Teardrop)',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Leg Press.jpg',
      aiImageUrl: '/ai-exercises/leg_extension.png',
      detailedSteps: [
        "Sit with back flat against backrest and pad against lower shins.",
        "Extend legs upward until fully straight.",
        "Squeeze quadriceps tightly at top of movement for 1 full second.",
        "Lower weight down under strict control."
      ]
    },
    {
      id: 'tue-5',
      name: 'Leg Curl',
      targetSets: 3,
      targetRepsString: '10–15',
      restTimerSeconds: 45,
      instructions: 'Lying or seated machine leg curl. Flex hamstrings to bring pad to glutes, pause, lower slowly.',
      proTip: 'Keep hips down on pad to prevent lower back hyperextension.',
      targetMuscle: 'Hamstrings',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Lying Leg Curl.jpg',
      aiImageUrl: '/ai-exercises/lying_leg_curl.png',
      detailedSteps: [
        "Position pad against lower calves with knees aligned with machine pivot.",
        "Curl legs toward glutes by contracting hamstrings.",
        "Pause and squeeze hamstrings at peak contraction.",
        "Lower slowly through full extension."
      ]
    },
    {
      id: 'tue-6',
      name: 'Calf Raise',
      targetSets: 4,
      targetRepsString: '12–20',
      restTimerSeconds: 45,
      instructions: 'Standing or seated calf machine. Rise onto balls of feet, hold 1 sec peak, descend for deep stretch.',
      proTip: 'Emphasize deep stretch at bottom and strong 1-second pause at top.',
      targetMuscle: 'Gastrocnemius · Soleus',
      sets: genSets(4, 15),
      imageUrl: '/exercises/Standing Calf Raises.jpg',
      aiImageUrl: '/ai-exercises/calf_raises.png',
      detailedSteps: [
        "Place balls of feet on platform with heels hanging over edge.",
        "Press up as high as possible on toes, flexing calves hard.",
        "Hold peak contraction for a full second.",
        "Lower heels below platform level for a full stretch."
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

/* ─────────────────────── WEDNESDAY: SHOULDERS + CORE ─────────────────────── */
const wednesday: DailyPlan = {
  id: 'wed',
  dayName: 'Wednesday',
  workoutTitle: 'Shoulders + Core',
  workoutDuration: '75 min',
  primaryFocus: 'Shoulders, Core, Obliques',
  cardio: [
    { name: 'HIIT Sprints / Intervals', duration: '20 min', detail: '20s on / 40s recovery · Spikes metabolism', imageUrl: '/exercises/hiit sprints.jpg' },
    { name: 'Jump Rope Intervals', duration: '15 min', detail: 'Moderate to high pace', imageUrl: '/exercises/jump rope.jpg' }
  ],
  exercises: [
    {
      id: 'wed-1',
      name: 'Dumbbell/Machine Shoulder Press',
      targetSets: 3,
      targetRepsString: '8–12',
      restTimerSeconds: 60,
      instructions: 'Seated or machine shoulder press. Push straight overhead with core braced, lower to ear level.',
      proTip: 'Avoid excessively arching your lower back as weights get heavier.',
      targetMuscle: 'Front & Side Deltoids · Triceps',
      sets: genSets(3, 10),
      imageUrl: '/exercises/dumbbell shoulder press.jpg',
      aiImageUrl: '/ai-exercises/db_shoulder_press.png',
      detailedSteps: [
        "Sit upright against back support with dumbbells at ear height.",
        "Press weights overhead until arms are nearly straight.",
        "Squeeze deltoids at top without clanking dumbbells.",
        "Lower under steady control back to starting ear height."
      ]
    },
    {
      id: 'wed-2',
      name: 'Dumbbell Lateral Raise',
      targetSets: 3,
      targetRepsString: '12–15',
      restTimerSeconds: 45,
      instructions: 'Stand tall with slight elbow bend. Raise dumbbells outward to shoulder height, leading with elbows.',
      proTip: 'Use moderate weight — do not shrug traps or swing torso.',
      targetMuscle: 'Side Deltoids',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Dumbbell Lateral Raises.jpg',
      aiImageUrl: '/ai-exercises/lateral_raises.png',
      detailedSteps: [
        "Hold dumbbells at sides with slight forward lean and bent elbows.",
        "Raise arms out laterally until parallel with floor.",
        "Pause for a brief fraction of a second at shoulder height.",
        "Lower slowly back down under full muscular control."
      ]
    },
    {
      id: 'wed-3',
      name: 'Cable Lateral Raise',
      targetSets: 2,
      targetRepsString: '12–15',
      restTimerSeconds: 45,
      instructions: 'Low cable pulley across body. Sweep handle up to shoulder level with constant tension.',
      proTip: 'Cable maintains peak resistance at the bottom where dumbbells offer none.',
      targetMuscle: 'Side Deltoid Isolation',
      sets: genSets(2, 12),
      imageUrl: '/exercises/Dumbbell Lateral Raises.jpg',
      aiImageUrl: '/ai-exercises/lateral_raises.png',
      detailedSteps: [
        "Attach single handle to lowest pulley setting, standing sideways to stack.",
        "Reach across torso and grasp handle with outer hand.",
        "Raise arm outward and upward to shoulder level.",
        "Lower smoothly against constant cable resistance."
      ]
    },
    {
      id: 'wed-4',
      name: 'Reverse Pec Deck',
      targetSets: 3,
      targetRepsString: '12–15',
      restTimerSeconds: 45,
      instructions: 'Chest against machine pad. Drive handles backward in horizontal plane using rear deltoids.',
      proTip: 'Isolates upper back and rear delts; keeps shoulders balanced.',
      targetMuscle: 'Rear Deltoids · Upper Back',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Reverse Fly (dumbbell).jpg',
      aiImageUrl: '/ai-exercises/reverse_fly.png',
      detailedSteps: [
        "Sit facing machine with chest pressed flat against support pad.",
        "Grip handles in front of you with slight bend in elbows.",
        "Drive handles outward and backward using rear shoulder muscles.",
        "Squeeze rear delts and return smoothly to start."
      ]
    },
    {
      id: 'wed-5',
      name: 'Face Pull',
      targetSets: 3,
      targetRepsString: '12–15',
      restTimerSeconds: 45,
      instructions: 'Cable pulley at eye level with rope. Pull toward bridge of nose while externally rotating hands outward.',
      proTip: 'Elbows high and wide; paramount for posture and bulletproof shoulders.',
      targetMuscle: 'Rear Delts · Rotator Cuff · Rhomboids',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Face Pulls (cable).jpg',
      aiImageUrl: '/ai-exercises/face_pulls.png',
      detailedSteps: [
        "Set cable pulley to forehead level with rope attachment.",
        "Grip rope ends with thumbs pointing backward.",
        "Pull rope toward face while spreading ends apart.",
        "Squeeze rear shoulders and upper back hard at peak."
      ]
    },
    {
      id: 'wed-6',
      name: 'Cable Crunch',
      targetSets: 3,
      targetRepsString: '12–15',
      restTimerSeconds: 45,
      instructions: 'Kneel holding rope beside ears. Flex spine (not hips) to pull elbows down toward knees.',
      proTip: 'Exhale completely at bottom to achieve deepest abdominal contraction.',
      targetMuscle: 'Upper & Mid Rectus Abdominis',
      sets: genSets(3, 12),
      imageUrl: '/exercises/crunches.jpg',
      aiImageUrl: '/ai-exercises/crunches.png',
      detailedSteps: [
        "Kneel below high pulley holding rope ends on both sides of head.",
        "Lock hips in place; do not sit back on heels.",
        "Curl spine downward bringing elbows toward knees using abs.",
        "Exhale and squeeze core hard, then control return to start."
      ]
    },
    {
      id: 'wed-7',
      name: 'Hanging/Knee Leg Raise',
      targetSets: 3,
      targetRepsString: '10–15',
      restTimerSeconds: 45,
      instructions: 'Hang from pull-up bar or captain’s chair. Raise knees/legs up toward chest without swinging.',
      proTip: 'Curl pelvis slightly upward at top to activate lower abs rather than just hip flexors.',
      targetMuscle: 'Lower Abdominals · Hip Flexors',
      sets: genSets(3, 12),
      imageUrl: '/exercises/reverse crunches.jpg',
      aiImageUrl: '/ai-exercises/reverse_crunches.png',
      detailedSteps: [
        "Hang from pull-up bar with overhand grip and engaged shoulders.",
        "Raise knees/straight legs upward toward chest.",
        "Tilt pelvis up at top for maximum lower-ab contraction.",
        "Lower legs slowly without swinging or using momentum."
      ]
    },
    {
      id: 'wed-8',
      name: 'Cable Woodchopper',
      targetSets: 3,
      targetRepsString: '12 each side',
      restTimerSeconds: 45,
      instructions: 'Cable at high or shoulder height. Rotate torso diagonally downward across hips with arms extended.',
      proTip: 'Pivot rear foot and initiate twist strictly through core obliques.',
      targetMuscle: 'Obliques · Rotational Core',
      sets: genSets(3, 12),
      imageUrl: '/exercises/cable woodchopper.jpg',
      aiImageUrl: '/ai-exercises/cable_woodchopper.png',
      detailedSteps: [
        "Stand sideways to high pulley, gripping handle with both hands.",
        "Pull diagonally across body down toward opposite knee.",
        "Rotate torso and pivot back foot as handle passes hips.",
        "Slowly control the handle back to starting position."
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

/* ─────────────────────── THURSDAY: BACK + BICEPS ─────────────────────── */
const thursday: DailyPlan = {
  id: 'thu',
  dayName: 'Thursday',
  workoutTitle: 'Back + Biceps',
  workoutDuration: '75 min',
  primaryFocus: 'Back, Lats, Biceps',
  cardio: [
    { name: 'Stationary Cycling', duration: '20–25 min', detail: 'Moderate resistance · Aerobic flush', imageUrl: '/exercises/cycling.jpg' },
    { name: 'Stair Climbing', duration: '15 min', detail: 'Steady cadence post-lifting', imageUrl: '/exercises/stair climbing.jpg' }
  ],
  exercises: [
    {
      id: 'thu-1',
      name: 'Lat Pulldown',
      targetSets: 4,
      targetRepsString: '8–12',
      restTimerSeconds: 75,
      instructions: 'Thighs locked under pads. Grip bar wide, pull down to upper chest while driving elbows down and back.',
      proTip: 'Squeeze lats at bottom; avoid leaning excessively backwards.',
      targetMuscle: 'Latissimus Dorsi · Upper Back',
      sets: genSets(4, 10),
      imageUrl: '/exercises/Lat Pulldown (cable machine).jpg',
      aiImageUrl: '/ai-exercises/lat_pulldown.png',
      detailedSteps: [
        "Sit securely under leg pads and grasp bar with wide overhand grip.",
        "Pull bar down toward clavicle, leading with elbows.",
        "Squeeze lats firmly at bottom contraction.",
        "Control bar path on ascension for complete lat stretch."
      ]
    },
    {
      id: 'thu-2',
      name: 'Seated Cable Row',
      targetSets: 3,
      targetRepsString: '8–12',
      restTimerSeconds: 60,
      instructions: 'Sit tall with flat spine. Pull handle toward belly button, driving elbows straight back.',
      proTip: 'Full forward stretch on eccentric, solid pause at torso on concentric.',
      targetMuscle: 'Mid-Back · Rhomboids · Lats',
      sets: genSets(3, 10),
      imageUrl: '/exercises/Seated Cable Row.jpg',
      aiImageUrl: '/ai-exercises/seated_row.png',
      detailedSteps: [
        "Sit with feet on footplates and knees slightly bent.",
        "Grasp handle and sit upright with straight spine.",
        "Pull handle into lower abdomen driving elbows back.",
        "Allow arms and lats to stretch forward under control."
      ]
    },
    {
      id: 'thu-3',
      name: 'Chest-Supported Row',
      targetSets: 3,
      targetRepsString: '8–12',
      restTimerSeconds: 60,
      instructions: 'Lie prone on incline bench or use chest pad machine. Row weights up, pinching shoulder blades.',
      proTip: 'Eliminates lower-back strain entirely; allows 100% focus on mid-back squeeze.',
      targetMuscle: 'Upper Back · Mid Traps · Rhomboids',
      sets: genSets(3, 10),
      imageUrl: '/exercises/Reverse Fly (dumbbell).jpg',
      aiImageUrl: '/ai-exercises/bent_over_row.png',
      detailedSteps: [
        "Rest chest firmly against incline bench pad.",
        "Hold dumbbells with neutral or overhand grip.",
        "Row weights toward ribs, retracting scapulae hard.",
        "Lower slowly until arms hang straight."
      ]
    },
    {
      id: 'thu-4',
      name: 'Single-Arm Lat Pulldown',
      targetSets: 2,
      targetRepsString: '10–12',
      restTimerSeconds: 45,
      instructions: 'Attach single handle to high pulley. Pull down with slight side bend to achieve maximal lat shortening.',
      proTip: 'Align cable angle with muscle fibers of the lat for superior mind-muscle connection.',
      targetMuscle: 'Lat Unilateral Focus',
      sets: genSets(2, 10),
      imageUrl: '/exercises/Lat Pulldown (cable machine).jpg',
      aiImageUrl: '/ai-exercises/lat_pulldown.png',
      detailedSteps: [
        "Kneel or sit under high cable pulley holding single handle.",
        "Pull elbow down into hip pocket with a slight lateral crunch.",
        "Squeeze the single lat intensely at bottom.",
        "Reach up high for deep stretch before the next rep."
      ]
    },
    {
      id: 'thu-5',
      name: 'Straight-Arm Pulldown',
      targetSets: 2,
      targetRepsString: '12–15',
      restTimerSeconds: 45,
      instructions: 'Stand facing high cable with rope or bar. Keep arms straight with slight elbow soft-bend; sweep down to thighs.',
      proTip: 'Pure lat isolation without involving biceps.',
      targetMuscle: 'Lats (Isolation) · Teres Major',
      sets: genSets(2, 12),
      imageUrl: '/exercises/Lat Pulldown (cable machine).jpg',
      aiImageUrl: '/ai-exercises/lat_pulldown.png',
      detailedSteps: [
        "Stand tall with arms outstretched holding bar at eye height.",
        "Hinge forward slightly at hips.",
        "Pull bar down in a wide sweeping arc until it touches upper thighs.",
        "Return slowly allowing lats to fully stretch at the top."
      ]
    },
    {
      id: 'thu-6',
      name: 'Dumbbell/Cable Bicep Curl',
      targetSets: 3,
      targetRepsString: '10–12',
      restTimerSeconds: 45,
      instructions: 'Elbows pinned to sides. Curl weight upward with full forearm supination at top.',
      proTip: 'Use a slow 3-second negative descent on every single repetition.',
      targetMuscle: 'Biceps Brachii',
      sets: genSets(3, 10),
      imageUrl: '/exercises/Dumbbell Bicep Curl.jpg',
      aiImageUrl: '/ai-exercises/bicep_curl.png',
      detailedSteps: [
        "Stand upright holding dumbbells at sides, palms facing forward.",
        "Keep elbows pinned to torso and curl weights toward shoulders.",
        "Squeeze biceps hard at peak contraction.",
        "Lower weights slowly over 3 full seconds."
      ]
    },
    {
      id: 'thu-7',
      name: 'Hammer Curl',
      targetSets: 3,
      targetRepsString: '10–12',
      restTimerSeconds: 45,
      instructions: 'Neutral grip (palms facing each other). Curl weights straight up without moving elbows.',
      proTip: 'Targets brachialis and brachioradialis for overall arm thickness.',
      targetMuscle: 'Brachialis · Forearms',
      sets: genSets(3, 10),
      imageUrl: '/exercises/Hammer Curl (neutral grip).jpg',
      aiImageUrl: '/ai-exercises/hammer_curl.png',
      detailedSteps: [
        "Hold dumbbells with neutral grip palms facing each other.",
        "Keep upper arms stationary and curl weights up toward shoulders.",
        "Squeeze outer arm and forearms at the top.",
        "Lower dumbbells under strict control."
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

/* ─────────────────────── FRIDAY: LEGS B ─────────────────────── */
const friday: DailyPlan = {
  id: 'fri',
  dayName: 'Friday',
  workoutTitle: 'Legs B (Hamstring/Glute-dominant)',
  workoutDuration: '75 min',
  primaryFocus: 'Hamstrings, Glutes, Calves',
  cardio: [
    { name: 'Brisk Walk', duration: '20–25 min', detail: 'Pre-session warm up or post-session flush', imageUrl: '/exercises/brisk walk.jpg' }
  ],
  exercises: [
    {
      id: 'fri-1',
      name: 'Romanian Deadlift',
      targetSets: 4,
      targetRepsString: '8–10',
      restTimerSeconds: 90,
      instructions: 'Feet hip-width. Hinge at hips, push bum back while keeping spine flat. Lower bar/dumbbells past knees.',
      proTip: 'Keep weights skimming close to shins; feel the deep hamstring stretch before driving hips forward.',
      targetMuscle: 'Hamstrings · Glutes · Posterior Chain',
      sets: genSets(4, 8),
      imageUrl: '/exercises/romanian deadlift.jpg',
      aiImageUrl: '/ai-exercises/rdl.png',
      detailedSteps: [
        "Stand holding barbell or dumbbells in front of thighs, feet hip-width.",
        "Hinge at hips pushing glutes backward while keeping spine flat.",
        "Lower weight along shins until you feel deep hamstring stretch.",
        "Drive hips forward to stand tall, contracting glutes at top."
      ]
    },
    {
      id: 'fri-2',
      name: 'Hip Thrust',
      targetSets: 3,
      targetRepsString: '8–12',
      restTimerSeconds: 75,
      instructions: 'Upper back on bench, barbell or pad over hips. Drive through heels, lift hips, squeeze glutes at top for 2s.',
      proTip: 'Keep chin tucked toward chest and ribs down for pure glute extension.',
      targetMuscle: 'Gluteus Maximus',
      sets: genSets(3, 10),
      imageUrl: '/exercises/Smith Machine Hip Thrust.jpg',
      aiImageUrl: '/ai-exercises/smith_machine_hip_thrust.png',
      detailedSteps: [
        "Sit on floor with upper back against bench and weight over hips.",
        "Drive through heels to lift hips until thighs and torso align.",
        "Squeeze glutes hard at the top for 2 full seconds.",
        "Lower hips under control back down."
      ]
    },
    {
      id: 'fri-3',
      name: 'Bulgarian Split Squat',
      targetSets: 3,
      targetRepsString: '8–10 each leg',
      restTimerSeconds: 60,
      instructions: 'Back foot elevated on bench. Hinge forward slightly to emphasize glute stretch, lower down smoothly.',
      proTip: 'Drive through front heel to maximize glute and hamstring tension.',
      targetMuscle: 'Glutes · Hamstrings · Quads',
      sets: genSets(3, 8),
      imageUrl: '/exercises/bulgarian split squat.jpg',
      aiImageUrl: '/ai-exercises/bulgarian_split_squat.png',
      detailedSteps: [
        "Elevate rear foot on bench behind you.",
        "Descend with slight torso pitch to bias glute engagement.",
        "Lower until front thigh is parallel to ground.",
        "Drive through front heel to return to top, finishing reps per side."
      ]
    },
    {
      id: 'fri-4',
      name: 'Seated/Lying Leg Curl',
      targetSets: 3,
      targetRepsString: '10–15',
      restTimerSeconds: 45,
      instructions: 'Flex knees to pull pad toward glutes. Pause at contraction, control the 3-second release.',
      proTip: 'Control the eccentric phase for maximal hamstring muscle activation.',
      targetMuscle: 'Hamstring Isolation',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Lying Leg Curl.jpg',
      aiImageUrl: '/ai-exercises/lying_leg_curl.png',
      detailedSteps: [
        "Adjust leg curl pad against lower calves.",
        "Flex knees pulling pad firmly toward glutes.",
        "Hold peak contraction for 1 second.",
        "Lower weight slowly over 3 seconds back to start."
      ]
    },
    {
      id: 'fri-5',
      name: 'Leg Extension',
      targetSets: 2,
      targetRepsString: '12–15',
      restTimerSeconds: 45,
      instructions: 'Extend legs to horizontal, hold 1-second quad contraction, lower smoothly.',
      proTip: 'Finishing quad volume for the week; high metabolic pump.',
      targetMuscle: 'Quads Finish',
      sets: genSets(2, 12),
      imageUrl: '/exercises/Leg Press.jpg',
      aiImageUrl: '/ai-exercises/leg_extension.png',
      detailedSteps: [
        "Sit in machine with back pad secure and shins against pad.",
        "Extend legs to full knee extension.",
        "Pause and flex quadriceps at peak.",
        "Lower weight smoothly under control."
      ]
    },
    {
      id: 'fri-6',
      name: 'Calf Raise',
      targetSets: 3,
      targetRepsString: '15–20',
      restTimerSeconds: 30,
      instructions: 'Full ankle flexion and extension off edge of platform. Squeeze hard at top.',
      proTip: 'Pause for 1 second at the bottom stretch before pushing up.',
      targetMuscle: 'Calves',
      sets: genSets(3, 15),
      imageUrl: '/exercises/Standing Calf Raises.jpg',
      aiImageUrl: '/ai-exercises/calf_raises.png',
      detailedSteps: [
        "Position balls of feet on edge of platform.",
        "Rise onto toes as high as possible.",
        "Hold top contraction for a count of one.",
        "Descend deeply past platform level for full stretch."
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

/* ─────────────────────── SATURDAY: ARMS + CORE + CARDIO ─────────────────────── */
const saturday: DailyPlan = {
  id: 'sat',
  dayName: 'Saturday',
  workoutTitle: 'Arms + Core + Cardio',
  workoutDuration: '80 min',
  primaryFocus: 'Biceps, Triceps, Core, Running',
  cardio: [
    { name: 'Running', duration: '3–4 km', detail: 'Comfortable / moderate pace · Cardiovascular endurance & calorie burn', imageUrl: '/exercises/brisk walk.jpg' },
    { name: 'Jump Rope', duration: '15 min', detail: 'Steady pace cooldown', imageUrl: '/exercises/jump rope.jpg' }
  ],
  exercises: [
    {
      id: 'sat-1',
      name: 'Incline Dumbbell Curl',
      targetSets: 3,
      targetRepsString: '10–12',
      restTimerSeconds: 45,
      instructions: 'Sit on 45–60° incline bench. Let arms hang back for deep stretch, curl upward without swinging.',
      proTip: 'Keeps biceps under continuous stretch tension across the long head.',
      targetMuscle: 'Biceps (Long Head)',
      sets: genSets(3, 10),
      imageUrl: '/exercises/Dumbbell Bicep Curl.jpg',
      aiImageUrl: '/ai-exercises/bicep_curl.png',
      detailedSteps: [
        "Sit on incline bench set to 45–60 degrees.",
        "Let arms hang straight down behind torso.",
        "Curl weights up toward shoulders keeping upper arms still.",
        "Lower under control for full bicep stretch."
      ]
    },
    {
      id: 'sat-2',
      name: 'Cable Rope Curl',
      targetSets: 3,
      targetRepsString: '10–15',
      restTimerSeconds: 45,
      instructions: 'Rope on low cable pulley. Curl upward while spreading rope ends apart at peak contraction.',
      proTip: 'Provides constant cable tension throughout entire range of motion.',
      targetMuscle: 'Biceps · Brachialis',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Hammer Curl (neutral grip).jpg',
      aiImageUrl: '/ai-exercises/hammer_curl.png',
      detailedSteps: [
        "Attach rope to low pulley and grip with neutral hands.",
        "Stand tall and curl rope upward.",
        "Spread rope ends outward at peak contraction.",
        "Lower slowly against continuous cable resistance."
      ]
    },
    {
      id: 'sat-3',
      name: 'Skull Crusher',
      targetSets: 3,
      targetRepsString: '8–12',
      restTimerSeconds: 60,
      instructions: 'Lie flat on bench with EZ bar or dumbbells. Hinge only at elbows to lower to forehead, extend up.',
      proTip: 'Angle upper arms slightly backward to keep continuous tricep tension at top.',
      targetMuscle: 'Triceps (Long & Medial Head)',
      sets: genSets(3, 10),
      imageUrl: '/exercises/overhead tricep extension.jpg',
      aiImageUrl: '/ai-exercises/overhead_tricep.png',
      detailedSteps: [
        "Lie flat on bench holding weights directly over chest.",
        "Hinge at elbows to lower weight toward crown/forehead.",
        "Keep upper arms still and elbows tucked in.",
        "Extend arms back to start by squeezing triceps."
      ]
    },
    {
      id: 'sat-4',
      name: 'Overhead Dumbbell Extension',
      targetSets: 3,
      targetRepsString: '10–12',
      restTimerSeconds: 45,
      instructions: 'Hold 1 dumbbell with both hands overhead. Lower weight slowly behind head, extend fully.',
      proTip: 'Keep elbows tucked close to head; don’t flare them wide.',
      targetMuscle: 'Triceps (Long Head)',
      sets: genSets(3, 10),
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
      targetRepsString: '45–60 sec',
      restTimerSeconds: 45,
      instructions: 'Forearms and toes on ground, body in straight line from head to heels. Squeeze glutes and abs.',
      proTip: 'Brace like you are preparing for a punch to the gut; maintain neutral neck.',
      targetMuscle: 'Transverse Abdominis · Deep Core',
      sets: genSets(3, 1),
      imageUrl: '/exercises/plank.jpg',
      aiImageUrl: '/ai-exercises/plank.png',
      detailedSteps: [
        "Place forearms on floor with elbows directly under shoulders.",
        "Extend legs back on toes in a straight line.",
        "Squeeze glutes, quads, and brace abdominal wall.",
        "Hold steady for 45–60 seconds while breathing rhythmically."
      ]
    },
    {
      id: 'sat-6',
      name: 'Hanging Leg Raise',
      targetSets: 3,
      targetRepsString: '10–15',
      restTimerSeconds: 45,
      instructions: 'Hang from pull-up bar. Raise legs to 90 degrees flexing lower abs. Lower without momentum.',
      proTip: 'Avoid body swing; pause at bottom to reset momentum if needed.',
      targetMuscle: 'Lower Abs · Hip Flexors',
      sets: genSets(3, 12),
      imageUrl: '/exercises/reverse crunches.jpg',
      aiImageUrl: '/ai-exercises/reverse_crunches.png',
      detailedSteps: [
        "Hang from pull-up bar with overhand grip.",
        "Lift legs upward toward 90 degrees using lower abs.",
        "Pause briefly at top contraction.",
        "Lower legs slowly back down without swinging."
      ]
    },
    {
      id: 'sat-7',
      name: 'Pallof Press',
      targetSets: 3,
      targetRepsString: '10–15 each side',
      restTimerSeconds: 45,
      instructions: 'Stand sideways to cable machine holding handle at sternum. Press straight out, resist rotation.',
      proTip: 'Hold each rep extended for 2 seconds to maximize core anti-rotation strength.',
      targetMuscle: 'Anti-Rotation Core · Obliques',
      sets: genSets(3, 12),
      imageUrl: '/exercises/cable woodchopper.jpg',
      aiImageUrl: '/ai-exercises/pallof_press.png',
      detailedSteps: [
        "Stand perpendicular to cable machine holding handle against sternum with both hands.",
        "Set feet shoulder-width and brace core firmly.",
        "Press handle straight out in front of chest, resisting rotational pull.",
        "Hold for 1–2 seconds, bring back to chest, and complete reps per side."
      ]
    },
    {
      id: 'sat-8',
      name: 'Running',
      targetSets: 1,
      targetRepsString: '3–4 km',
      restTimerSeconds: 60,
      instructions: 'Run 3–4 km at a comfortable, moderate pace. Keep cadence steady and breathing rhythmic.',
      proTip: 'Focus on aerobic conditioning and sustained fat burn rather than an all-out sprint.',
      targetMuscle: 'Cardiovascular Endurance · Calorie Burn',
      sets: genSets(1, 1),
      imageUrl: '/exercises/brisk walk.jpg',
      aiImageUrl: '/exercises/brisk walk.jpg',
      detailedSteps: [
        "Warm up with a 2-minute brisk walk and dynamic leg swings.",
        "Settle into a comfortable, sustainable running pace.",
        "Maintain upright posture with relaxed shoulders.",
        "Complete 3–4 km distance and cool down with a brief walk."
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

/* ─────────────────────── SUNDAY: REST + RECOVERY ─────────────────────── */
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
