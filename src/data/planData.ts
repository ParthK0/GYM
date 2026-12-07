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

/* ─────────────────────── MONDAY: CHEST + DELTS + TRICEPS ─────────────────────── */
const monday: DailyPlan = {
  id: 'mon',
  dayName: 'Monday',
  workoutTitle: 'Chest + Delts + Triceps',
  workoutDuration: '60–70 min',
  primaryFocus: 'Chest, Delts, Triceps',
  cardio: [
    { name: 'Jump Rope', duration: '15–20 min', detail: 'Steady pace · Post-session conditioning', imageUrl: '/exercises/jump rope.jpg' },
    { name: 'Incline Treadmill Walk', duration: '20 min', detail: 'Speed 5–6 km/h · Incline 5–6', imageUrl: '/exercises/brisk walk.jpg' }
  ],
  exercises: [
    {
      id: 'mon-1',
      name: 'Incline Dumbbell Press',
      targetSets: 3,
      targetRepsString: '6–10',
      restTimerSeconds: 75,
      instructions: 'Set bench to 30–45°. Press dumbbells upward above upper chest with elbows tucked at 45° to torso.',
      proTip: 'Focus on upper clavicular chest squeeze without flaring elbows.',
      targetMuscle: 'Upper Chest · Front Delts',
      sets: genSets(3, 8),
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
      id: 'mon-2',
      name: 'Flat Dumbbell Press',
      targetSets: 2,
      targetRepsString: '6–10',
      restTimerSeconds: 75,
      instructions: 'Lie flat on bench. Press dumbbells upward, squeeze chest. Lower until elbows reach ~90° with a full pec stretch.',
      proTip: 'Retract shoulder blades and squeeze chest hard at the top.',
      targetMuscle: 'Mid Chest · Front Delts · Triceps',
      sets: genSets(2, 8),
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
      id: 'mon-3',
      name: 'Cable Lateral Raise',
      targetSets: 4,
      targetRepsString: '12–15',
      restTimerSeconds: 45,
      instructions: 'Low cable pulley across body. Sweep handle up to shoulder level with constant tension.',
      proTip: 'Cable maintains peak resistance at the bottom where dumbbells offer none.',
      targetMuscle: 'Side Deltoids',
      sets: genSets(4, 12),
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
      id: 'mon-4',
      name: 'Face Pull',
      targetSets: 2,
      targetRepsString: '15',
      restTimerSeconds: 45,
      instructions: 'Cable pulley at eye level with rope. Pull toward bridge of nose while externally rotating hands outward.',
      proTip: 'Elbows high and wide; paramount for posture and bulletproof shoulders.',
      targetMuscle: 'Rear Delts · Rotator Cuff · Rhomboids',
      sets: genSets(2, 15),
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
      id: 'mon-5',
      name: 'Triceps Pushdown',
      targetSets: 2,
      targetRepsString: '8–12',
      restTimerSeconds: 45,
      instructions: 'Elbows pinned to ribs. Push bar or rope down until arms are fully locked out at thighs.',
      proTip: 'Keep upper arms completely stationary; only forearms move.',
      targetMuscle: 'Triceps (Lateral & Medial Head)',
      sets: genSets(2, 10),
      imageUrl: '/exercises/tricep pushdown.jpg',
      aiImageUrl: '/ai-exercises/tricep_pushdown.png',
      detailedSteps: [
        "Stand tall with slight forward lean, elbows pinned firmly to ribs.",
        "Grip bar/rope and push straight down until arms are fully extended.",
        "Squeeze triceps hard at bottom of movement.",
        "Resist the weight on the way up until forearms reach parallel."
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

/* ─────────────────────── TUESDAY: BACK + BICEPS ─────────────────────── */
const tuesday: DailyPlan = {
  id: 'tue',
  dayName: 'Tuesday',
  workoutTitle: 'Back + Biceps',
  workoutDuration: '75–85 min',
  primaryFocus: 'Back, Lats, Biceps, Traps, Forearms',
  cardio: [
    { name: 'Brisk Walk', duration: '20 min', detail: 'Pre or post session aerobic flush', imageUrl: '/exercises/brisk walk.jpg' }
  ],
  exercises: [
    {
      id: 'tue-1',
      name: 'Lat Pulldown',
      targetSets: 3,
      targetRepsString: '8–12',
      restTimerSeconds: 75,
      instructions: 'Thighs locked under pads. Grip bar wide, pull down to upper chest while driving elbows down and back.',
      proTip: 'Squeeze lats at bottom; avoid leaning excessively backwards.',
      targetMuscle: 'Latissimus Dorsi · Upper Back',
      sets: genSets(3, 10),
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
      id: 'tue-2',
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
      id: 'tue-3',
      name: 'Single-Arm Cable Lat Pulldown',
      targetSets: 2,
      targetRepsString: '10–12 each arm',
      restTimerSeconds: 45,
      instructions: 'Attach single handle to high pulley. Pull down with slight side bend to achieve maximal lat shortening.',
      proTip: 'Align cable angle with muscle fibers of the lat for superior mind-muscle connection.',
      targetMuscle: 'Lat Unilateral Focus · Lats',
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
      id: 'tue-4',
      name: 'Incline Dumbbell Curl',
      targetSets: 3,
      targetRepsString: '10–12',
      restTimerSeconds: 45,
      instructions: 'Sit on 45–60° incline bench. Let arms hang back for deep stretch, curl upward without swinging.',
      proTip: 'Keeps biceps under continuous stretch tension across the long head.',
      targetMuscle: 'Biceps (Long Head) · Arms',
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
      id: 'tue-5',
      name: 'Hammer Curl',
      targetSets: 2,
      targetRepsString: '10–12',
      restTimerSeconds: 45,
      instructions: 'Neutral grip (palms facing each other). Curl weights straight up without moving elbows.',
      proTip: 'Targets brachialis and brachioradialis for overall arm thickness.',
      targetMuscle: 'Brachialis · Forearms · Biceps',
      sets: genSets(2, 10),
      imageUrl: '/exercises/Hammer Curl (neutral grip).jpg',
      aiImageUrl: '/ai-exercises/hammer_curl.png',
      detailedSteps: [
        "Hold dumbbells with neutral grip palms facing each other.",
        "Keep upper arms stationary and curl weights up toward shoulders.",
        "Squeeze outer arm and forearms at the top.",
        "Lower dumbbells under strict control."
      ]
    },
    {
      id: 'tue-6',
      name: 'Dumbbell Shrug',
      targetSets: 3,
      targetRepsString: '10–12',
      restTimerSeconds: 60,
      instructions: 'Hold heavy dumbbells at sides. Elevate shoulders straight up toward ears without rolling, pause for 1 second, and lower fully.',
      proTip: 'Avoid rolling shoulders in circles; pull straight vertically and control the stretch.',
      targetMuscle: 'Upper Traps · Neck & Shoulder Stability',
      sets: genSets(3, 10),
      imageUrl: '/exercises/Hammer Curl (neutral grip).jpg',
      aiImageUrl: '/ai-exercises/one_arm_row.png',
      detailedSteps: [
        "Stand tall holding dumbbells at your sides with palms facing torso.",
        "Keep arms straight and core braced.",
        "Shrug shoulders straight up toward your ears as high as possible.",
        "Hold the top squeeze for 1 second, then lower under control for a full stretch."
      ]
    },
    {
      id: 'tue-7',
      name: 'Wrist Curl',
      targetSets: 2,
      targetRepsString: '12–15',
      restTimerSeconds: 45,
      instructions: 'Rest forearms on bench or thighs with palms facing up. Let barbell or dumbbells roll toward fingertips, then curl wrists upward.',
      proTip: 'Keep forearms pinned flat and maximize range of motion through the fingers and wrist.',
      targetMuscle: 'Forearm Flexors · Grip',
      sets: genSets(2, 12),
      imageUrl: '/exercises/Hammer Curl (neutral grip).jpg',
      aiImageUrl: '/ai-exercises/hammer_curl.png',
      detailedSteps: [
        "Sit on a bench with forearms resting flat on thighs or bench pad, palms up.",
        "Allow wrists to extend downward so weight rolls slightly into fingers.",
        "Curl fingers and wrists upward as high as possible.",
        "Squeeze forearm flexors at top and lower slowly."
      ]
    }
  ],
  meals: [
    { id: 'meal-tue-1', timeLabel: '7–9 AM', type: 'Breakfast', description: 'Veg Idli (3–4 pieces) + Sambar (full bowl) + Matar Kulchhe (1 piece) + Tea', notes: 'Idli + Sambar is the best hostel breakfast. High protein, low fat, filling.', completed: false },
    { id: 'meal-tue-2', timeLabel: '10:30 AM', type: 'Mid-Morning', description: '1 apple + 1 boiled egg', notes: 'Back + Biceps day needs solid fuel. Egg gives quality protein.', completed: false },
    { id: 'meal-tue-3', timeLabel: '1–2 PM', type: 'Lunch', description: 'Chole (full bowl) + Poori (2 pieces only) + Kaddu ki Sabzi + Salad', notes: 'Chole is high protein. Limit poori to 2 — they are fried.', completed: false },
    { id: 'meal-tue-4', timeLabel: '5:30 PM', type: 'Pre-Gym Snack', description: 'Chowmein (small serving) + Tea', notes: 'Quick carbs before training session. Keep it small.', completed: false },
    { id: 'meal-tue-5', timeLabel: '8–9:30 PM', type: 'Dinner', description: 'Dal Makhani (full bowl) + Maithi Aloo (1 serving) + Palak Matar Pareen + 2 Roti + Salad', notes: 'Dal Makhani is protein-rich. Great recovery meal after workout.', completed: false },
  ],
};

/* ─────────────────────── WEDNESDAY: LEGS + CORE ─────────────────────── */
const wednesday: DailyPlan = {
  id: 'wed',
  dayName: 'Wednesday',
  workoutTitle: 'Legs + Core',
  workoutDuration: '75–90 min',
  primaryFocus: 'Quads, Hamstrings, Glutes, Calves, Core',
  cardio: [
    { name: 'Brisk Walk', duration: '20 min', detail: 'Pre or post session · Protect leg recovery', imageUrl: '/exercises/brisk walk.jpg' }
  ],
  exercises: [
    {
      id: 'wed-1',
      name: 'Squat or Hack Squat',
      targetSets: 3,
      targetRepsString: '8–12',
      restTimerSeconds: 90,
      instructions: 'Barbell, Hack Squat machine, or Goblet Squat. Squat deep with chest up, knees tracking in line with toes, driving through heels.',
      proTip: 'Brace core firmly and hit parallel or slightly below for maximum quad stimulus.',
      targetMuscle: 'Quads · Glutes · Core',
      sets: genSets(3, 10),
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
      id: 'wed-2',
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
      id: 'wed-3',
      name: 'Seated Leg Curl',
      targetSets: 3,
      targetRepsString: '10–12',
      restTimerSeconds: 60,
      instructions: 'Adjust pad over lower calves and lock thigh support snugly. Flex knees to curl down toward glutes, pause, lower slowly.',
      proTip: 'Keep back flat against the seat; the seated position creates greater hamstring stretch.',
      targetMuscle: 'Hamstrings',
      sets: genSets(3, 10),
      imageUrl: '/exercises/Lying Leg Curl.jpg',
      aiImageUrl: '/ai-exercises/lying_leg_curl.png',
      detailedSteps: [
        "Sit with back against pad and thigh restraint locked securely.",
        "Position ankle pad against lower calves/Achilles.",
        "Flex knees pulling pad downward and back under the seat.",
        "Pause and squeeze hamstrings, then control return over 3 seconds."
      ]
    },
    {
      id: 'wed-4',
      name: 'Hip Thrust',
      targetSets: 3,
      targetRepsString: '8–12',
      restTimerSeconds: 75,
      instructions: 'Upper back on bench, barbell or pad over hips. Drive through heels, lift hips until torso is parallel, squeeze glutes for 2s.',
      proTip: 'Keep chin tucked toward chest and ribs down for pure glute extension without lower-back arch.',
      targetMuscle: 'Gluteus Maximus · Glutes · Hamstrings',
      sets: genSets(3, 10),
      imageUrl: '/exercises/Smith Machine Hip Thrust.jpg',
      aiImageUrl: '/ai-exercises/smith_machine_hip_thrust.png',
      detailedSteps: [
        "Sit on floor with upper back braced against bench edge and padded weight over hips.",
        "Plant feet flat hip-width apart so shins are vertical at top.",
        "Drive through heels to lift hips until thighs and torso form a straight line.",
        "Squeeze glutes hard for 1–2 seconds, then lower under control."
      ]
    },
    {
      id: 'wed-5',
      name: 'Standing Calf Raise',
      targetSets: 3,
      targetRepsString: '10–15',
      restTimerSeconds: 45,
      instructions: 'Standing calf machine or on a step. Rise onto balls of feet, hold 1 sec peak, descend for deep stretch.',
      proTip: 'Emphasize deep stretch at bottom and strong 1-second pause at top without bouncing.',
      targetMuscle: 'Gastrocnemius · Calves',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Standing Calf Raises.jpg',
      aiImageUrl: '/ai-exercises/calf_raises.png',
      detailedSteps: [
        "Place balls of feet on platform with heels hanging over edge.",
        "Press up as high as possible on toes, flexing calves hard.",
        "Hold peak contraction for a full second.",
        "Lower heels below platform level for a full stretch."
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
      targetMuscle: 'Upper & Mid Rectus Abdominis · Core',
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
      name: 'Cable Woodchop',
      targetSets: 2,
      targetRepsString: '12 each side',
      restTimerSeconds: 45,
      instructions: 'Cable at high or shoulder height. Rotate torso diagonally downward across hips with arms extended.',
      proTip: 'Pivot rear foot and initiate twist strictly through core obliques rather than pulling with arms.',
      targetMuscle: 'Obliques · Rotational Core',
      sets: genSets(2, 12),
      imageUrl: '/exercises/cable woodchopper.jpg',
      aiImageUrl: '/ai-exercises/cable_woodchopper.png',
      detailedSteps: [
        "Stand sideways to high pulley, gripping handle with both hands.",
        "Pull diagonally across body down toward opposite hip/knee.",
        "Rotate torso and pivot back foot as handle crosses midline.",
        "Control the handle back to starting position, then complete opposite side."
      ]
    }
  ],
  meals: [
    { id: 'meal-wed-1', timeLabel: '7–9 AM', type: 'Breakfast', description: 'Aloo Paratha (1 piece, no extra butter) + Curd + Pickle + Tea', notes: 'Curd gives probiotics and protein. Add to paratha instead of butter.', completed: false },
    { id: 'meal-wed-2', timeLabel: '10:30 AM', type: 'Mid-Morning', description: '1 banana + 1 glass lemon water (no sugar)', notes: '', completed: false },
    { id: 'meal-wed-3', timeLabel: '1–2 PM', type: 'Lunch', description: 'Arhar Dal (full bowl) + Aloo Gobhi (1 serving) + 2 Roti + Salad', notes: 'Arhar dal is lighter — good fuel for leg training.', completed: false },
    { id: 'meal-wed-4', timeLabel: '5:30 PM', type: 'Pre-Gym Snack', description: 'Golgappa / Tikki (small serving) + Chutney + Tea', notes: 'Fuel up before heavy legs + core session.', completed: false },
    { id: 'meal-wed-5', timeLabel: '8–9:30 PM', type: 'Dinner', description: 'Dal (any) + Palak Matar Pareen (full serving) + 2 Roti + Salad', notes: 'Palak is excellent — iron, fibre, very low calorie.', completed: false },
  ],
};

/* ─────────────────────── THURSDAY: CHEST + TRICEPS ─────────────────────── */
const thursday: DailyPlan = {
  id: 'thu',
  dayName: 'Thursday',
  workoutTitle: 'Chest + Triceps',
  workoutDuration: '75–85 min',
  primaryFocus: 'Chest, Triceps, Delts, Forearms',
  cardio: [
    { name: 'Stationary Cycling', duration: '20 min', detail: 'Moderate resistance aerobic flush', imageUrl: '/exercises/cycling.jpg' }
  ],
  exercises: [
    {
      id: 'thu-1',
      name: 'Incline Machine or DB Press',
      targetSets: 3,
      targetRepsString: '10–15',
      restTimerSeconds: 60,
      instructions: 'Incline machine or dumbbell press set to 30–45°. Press upward with controlled tempo, squeezing upper chest at the top.',
      proTip: 'Tuck elbows at ~45° to protect shoulders and maximize clavicular head activation.',
      targetMuscle: 'Upper Chest · Front Delts · Triceps',
      sets: genSets(3, 12),
      imageUrl: '/exercises/incline Dumbbell Press.jpg',
      aiImageUrl: '/ai-exercises/incline_db_press.png',
      detailedSteps: [
        "Set bench or machine seat to 30–45 degrees incline.",
        "Position handles or dumbbells at upper-chest height.",
        "Press upward and inward in a controlled arc.",
        "Lower smoothly under tension until a full upper pec stretch is achieved."
      ]
    },
    {
      id: 'thu-2',
      name: 'Machine Chest Press',
      targetSets: 2,
      targetRepsString: '10–15',
      restTimerSeconds: 60,
      instructions: 'Adjust seat so handles align with mid-chest. Drive handles forward in controlled arc, squeeze pecs.',
      proTip: 'Keep shoulder blades pressed against the back pad; don’t round forward at extension.',
      targetMuscle: 'Mid & Lower Chest',
      sets: genSets(2, 12),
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
      id: 'thu-3',
      name: 'Mid-to-Mid Cable Fly',
      targetSets: 2,
      targetRepsString: '12–15',
      restTimerSeconds: 45,
      instructions: 'Pulleys set at mid-chest height. Bring handles together in a hugging arc with slight elbow bend, squeeze pecs for 1s.',
      proTip: 'Maintain slight bend at elbows and lead with inner wrists to isolate chest.',
      targetMuscle: 'Inner Chest · Pec Stretch',
      sets: genSets(2, 12),
      imageUrl: '/exercises/Machine Chest Flyes.jpg',
      aiImageUrl: '/ai-exercises/chest_flyes.png',
      detailedSteps: [
        "Set cable pulleys at mid-chest level and stand in center with staggered stance.",
        "Grip handles with elbows slightly bent and chest tall.",
        "Bring hands together in front of sternum in a wide hugging arc.",
        "Squeeze chest hard for 1 second, then control the reverse stretch."
      ]
    },
    {
      id: 'thu-4',
      name: 'Rope Pushdown',
      targetSets: 3,
      targetRepsString: '10–12',
      restTimerSeconds: 45,
      instructions: 'Elbows pinned to sides holding rope attachment. Push down and spread ends apart at full lockout.',
      proTip: 'Flaring the rope ends outward at the bottom maximizes lateral tricep contraction.',
      targetMuscle: 'Triceps (Lateral Head)',
      sets: genSets(3, 10),
      imageUrl: '/exercises/tricep pushdown.jpg',
      aiImageUrl: '/ai-exercises/tricep_pushdown.png',
      detailedSteps: [
        "Stand with slight forward lean, upper arms pinned to ribs.",
        "Push rope down toward thighs by flexing triceps.",
        "Spread rope tips apart at full arm lockout for peak contraction.",
        "Allow forearms to rise to 90 degrees under control."
      ]
    },
    {
      id: 'thu-5',
      name: 'Overhead Cable Triceps Extension',
      targetSets: 3,
      targetRepsString: '12–15',
      restTimerSeconds: 60,
      instructions: 'Cable rope overhead facing away from stack. Lower weight behind head by bending elbows, then extend fully overhead.',
      proTip: 'Keep elbows tucked close to head to maximize stretch on the tricep long head.',
      targetMuscle: 'Triceps (Long Head)',
      sets: genSets(3, 12),
      imageUrl: '/exercises/overhead tricep extension.jpg',
      aiImageUrl: '/ai-exercises/overhead_tricep.png',
      detailedSteps: [
        "Hold cable rope overhead with elbows pointing forward.",
        "Lower weight behind head slowly by hinging only at elbows.",
        "Feel the deep stretch in the long head of the triceps.",
        "Extend arms upward to press the weight back to lockout."
      ]
    },
    {
      id: 'thu-6',
      name: 'Dumbbell Lateral Raise',
      targetSets: 3,
      targetRepsString: '15–20',
      restTimerSeconds: 45,
      instructions: 'Stand tall with slight forward lean and soft elbows. Raise dumbbells outward to shoulder height, leading with elbows.',
      proTip: 'Target high metabolic stress with 15–20 reps; keep tension on the side delts throughout.',
      targetMuscle: 'Side Deltoids',
      sets: genSets(3, 15),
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
      id: 'thu-7',
      name: "Farmer's Carry",
      targetSets: 3,
      targetRepsString: '30–40 sec',
      restTimerSeconds: 60,
      instructions: 'Pick up heavy dumbbells or kettlebells at sides. Walk with tall posture, packed shoulders, and braced core for 30–40 seconds.',
      proTip: 'Keep chest proud and avoid letting weights bang against legs; crush the handles with your grip.',
      targetMuscle: 'Grip · Forearms · Upper Traps · Core',
      sets: genSets(3, 35),
      imageUrl: '/exercises/Hammer Curl (neutral grip).jpg',
      aiImageUrl: '/ai-exercises/hammer_curl.png',
      detailedSteps: [
        "Pick up a heavy pair of dumbbells using a hinge/squat pattern.",
        "Stand tall with shoulder blades pulled slightly back and down.",
        "Brace core tightly and walk forward with brisk, controlled steps for 30–40 seconds.",
        "Set weights down safely under control and rest before next carry."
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

/* ─────────────────────── FRIDAY: BACK + BICEPS + CORE ─────────────────────── */
const friday: DailyPlan = {
  id: 'fri',
  dayName: 'Friday',
  workoutTitle: 'Back + Biceps + Core',
  workoutDuration: '75–90 min',
  primaryFocus: 'Back, Biceps, Core, Forearms',
  cardio: [
    { name: 'Brisk Walk', duration: '20 min', detail: 'Pre or post session aerobic flush', imageUrl: '/exercises/brisk walk.jpg' }
  ],
  exercises: [
    {
      id: 'fri-1',
      name: 'Neutral-Grip Lat Pulldown',
      targetSets: 3,
      targetRepsString: '8–12',
      restTimerSeconds: 75,
      instructions: 'Attach V-bar or neutral handle to lat pulldown. Pull down to upper chest, driving elbows downward into sides.',
      proTip: 'Neutral grip places lats in strongest biomechanical line of pull and relieves wrist/shoulder stress.',
      targetMuscle: 'Lats · Lower Lats · Upper Back',
      sets: genSets(3, 10),
      imageUrl: '/exercises/Lat Pulldown (cable machine).jpg',
      aiImageUrl: '/ai-exercises/lat_pulldown.png',
      detailedSteps: [
        "Sit securely under leg pads and grip neutral bar with palms facing each other.",
        "Pull attachment down toward upper chest, driving elbows straight down.",
        "Squeeze lats firmly at bottom contraction.",
        "Ascend slowly for a full overhead lat stretch."
      ]
    },
    {
      id: 'fri-2',
      name: 'Chest-Supported DB Row',
      targetSets: 3,
      targetRepsString: '8–12',
      restTimerSeconds: 60,
      instructions: 'Lie prone on incline bench or use chest pad machine. Row dumbbells up, pinching shoulder blades together at top.',
      proTip: 'Eliminates lower-back strain entirely; allows 100% focus on mid-back squeeze.',
      targetMuscle: 'Upper Back · Mid Traps · Rhomboids',
      sets: genSets(3, 10),
      imageUrl: '/exercises/Reverse Fly (dumbbell).jpg',
      aiImageUrl: '/ai-exercises/bent_over_row.png',
      detailedSteps: [
        "Rest chest firmly against 30–45° incline bench pad.",
        "Hold dumbbells with neutral or overhand grip.",
        "Row weights toward ribs, retracting scapulae hard.",
        "Lower slowly until arms hang straight."
      ]
    },
    {
      id: 'fri-3',
      name: 'Straight-Arm Cable Pulldown',
      targetSets: 2,
      targetRepsString: '12–15',
      restTimerSeconds: 45,
      instructions: 'Stand facing high cable with straight bar or rope. Keep arms straight with slight elbow bend; sweep bar down to thighs.',
      proTip: 'Pure lat isolation without involving biceps. Emphasize full stretch at the top.',
      targetMuscle: 'Lats (Isolation) · Teres Major',
      sets: genSets(2, 12),
      imageUrl: '/exercises/Lat Pulldown (cable machine).jpg',
      aiImageUrl: '/ai-exercises/lat_pulldown.png',
      detailedSteps: [
        "Stand tall with arms outstretched holding bar at eye height.",
        "Hinge forward slightly at hips with neutral spine.",
        "Pull bar down in a wide sweeping arc until it touches upper thighs.",
        "Return slowly allowing lats to fully stretch at the top."
      ]
    },
    {
      id: 'fri-4',
      name: 'EZ-Bar or Cable Curl',
      targetSets: 3,
      targetRepsString: '10–12',
      restTimerSeconds: 45,
      instructions: 'Hold EZ-curl bar or straight cable attachment with underhand grip. Curl weight toward shoulders with elbows pinned.',
      proTip: 'EZ bar angles reduce wrist strain while maximizing bicep peak contraction.',
      targetMuscle: 'Biceps Brachii · Arms',
      sets: genSets(3, 10),
      imageUrl: '/exercises/Dumbbell Bicep Curl.jpg',
      aiImageUrl: '/ai-exercises/bicep_curl.png',
      detailedSteps: [
        "Stand upright holding EZ bar or cable handle with elbows close to sides.",
        "Curl the bar upward toward shoulders without swinging.",
        "Squeeze biceps hard for a full second at peak.",
        "Lower slowly over 3 seconds to complete extension."
      ]
    },
    {
      id: 'fri-5',
      name: 'Reverse Wrist Curl',
      targetSets: 2,
      targetRepsString: '12–15',
      restTimerSeconds: 45,
      instructions: 'Rest forearms on bench or thighs with palms facing down (overhand grip). Extend wrists upward and lower slowly.',
      proTip: 'Use light weight and strict wrist isolation to build forearm extensors and elbow resilience.',
      targetMuscle: 'Forearm Extensors · Grip · Arms',
      sets: genSets(2, 12),
      imageUrl: '/exercises/Hammer Curl (neutral grip).jpg',
      aiImageUrl: '/ai-exercises/hammer_curl.png',
      detailedSteps: [
        "Sit with forearms supported on thighs or flat bench, palms facing down.",
        "Grip light barbell or dumbbells with thumbs wrapped over.",
        "Extend backs of hands upward toward the ceiling using forearms.",
        "Lower wrists slowly under control for a full extensor stretch."
      ]
    },
    {
      id: 'fri-6',
      name: 'Back Extension',
      targetSets: 3,
      targetRepsString: '10–15',
      restTimerSeconds: 60,
      instructions: 'Position hips over 45° hyperextension pad. Hinge forward at hips with flat back, then squeeze glutes and lower back to raise torso to neutral.',
      proTip: 'Avoid hyperextending past a straight body line at the top; initiate the lift by squeezing glutes and erectors.',
      targetMuscle: 'Lower Back · Spinal Erectors · Glutes',
      sets: genSets(3, 12),
      imageUrl: '/exercises/romanian deadlift.jpg',
      aiImageUrl: '/ai-exercises/rdl.png',
      detailedSteps: [
        "Set thigh pad just below hip crease so your torso can hinge freely.",
        "Cross arms over chest or hold a light plate, keeping spine neutral.",
        "Lower torso toward floor until you feel a stretch in hamstrings and glutes.",
        "Extend hips to raise back up to a straight line without over-arching."
      ]
    },
    {
      id: 'fri-7',
      name: 'Pallof Press',
      targetSets: 2,
      targetRepsString: '12 each side',
      restTimerSeconds: 45,
      instructions: 'Stand sideways to cable machine holding handle at sternum. Press straight out, resist rotation.',
      proTip: 'Hold each rep extended for 2 seconds to maximize core anti-rotation strength.',
      targetMuscle: 'Anti-Rotation Core · Obliques',
      sets: genSets(2, 12),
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
      id: 'fri-8',
      name: 'Reverse Crunch',
      targetSets: 3,
      targetRepsString: '10–15',
      restTimerSeconds: 45,
      instructions: 'Lie on back with knees bent at 90°. Contract lower abs to roll pelvis backward, lifting hips off the floor.',
      proTip: 'Do not use momentum or kick legs; initiate every rep by contracting lower abs.',
      targetMuscle: 'Lower Rectus Abdominis · Core',
      sets: genSets(3, 12),
      imageUrl: '/exercises/reverse crunches.jpg',
      aiImageUrl: '/ai-exercises/reverse_crunches.png',
      detailedSteps: [
        "Lie flat on bench or mat with hands by hips or holding bench edge.",
        "Bend knees at 90 degrees with feet off floor.",
        "Contract lower abs to curl knees toward chest, lifting pelvis up.",
        "Slowly unroll pelvis back down without touching feet to floor."
      ]
    },
    {
      id: 'fri-9',
      name: 'Dead Bug',
      targetSets: 2,
      targetRepsString: '8–10 each side',
      restTimerSeconds: 45,
      instructions: 'Lie on back with arms pointing to ceiling and knees at 90°. Slowly extend opposite arm and leg while keeping lower back pressed flat to the floor.',
      proTip: 'Maintain intra-abdominal pressure; do not allow lower back to arch off the floor.',
      targetMuscle: 'Deep Core · Transverse Abdominis',
      sets: genSets(2, 8),
      imageUrl: '/exercises/plank.jpg',
      aiImageUrl: '/ai-exercises/plank.png',
      detailedSteps: [
        "Lie on back with arms straight up and knees bent at 90 degrees directly over hips.",
        "Press lower back firmly into floor.",
        "Slowly lower right arm back overhead while extending left leg forward just above floor.",
        "Return to start and alternate opposite sides with slow control."
      ]
    }
  ],
  meals: [
    { id: 'meal-fri-1', timeLabel: '7–9 AM', type: 'Breakfast', description: 'Uttapam or Dosa (1–2) + Sambhar Chutney + Tea', notes: 'Dosa/Uttapam with sambar is a complete protein meal.', completed: false },
    { id: 'meal-fri-2', timeLabel: '10:30 AM', type: 'Mid-Morning', description: '2 boiled eggs + 1 banana', notes: 'Good protein and carbs before workout.', completed: false },
    { id: 'meal-fri-3', timeLabel: '1–2 PM', type: 'Lunch', description: 'Black Masoor Dal (full bowl) + Mix Veg (1 serving) + 2 Roti + Salad', notes: 'Black masoor is iron + protein rich.', completed: false },
    { id: 'meal-fri-4', timeLabel: '5:30 PM', type: 'Pre-Gym Snack', description: 'Samosa (1 piece only) + Tea', notes: '1 samosa is fine as pre-workout. Quick carbs.', completed: false },
    { id: 'meal-fri-5', timeLabel: '8–9:30 PM', type: 'Dinner', description: 'Chicken Biryani (1 serving) + Raita + Salad', notes: 'Best day to have Chicken Biryani — highest protein need.', completed: false },
  ],
};

/* ─────────────────────── SATURDAY: SHOULDERS + LEGS ─────────────────────── */
const saturday: DailyPlan = {
  id: 'sat',
  dayName: 'Saturday',
  workoutTitle: 'Shoulders + Legs',
  workoutDuration: '75–90 min',
  primaryFocus: 'Shoulders, Hamstrings, Quads, Calves',
  cardio: [
    { name: 'Cooldown Walk', duration: '15 min', detail: 'Post-workout active flush & recovery', imageUrl: '/exercises/brisk walk.jpg' }
  ],
  exercises: [
    {
      id: 'sat-1',
      name: 'Seated DB Shoulder Press',
      targetSets: 3,
      targetRepsString: '8–12',
      restTimerSeconds: 75,
      instructions: 'Sit upright against back support with dumbbells at ear height. Press weights overhead until arms are nearly straight, lower under control.',
      proTip: 'Avoid excessively arching your lower back; keep core tight and elbows in the scapular plane.',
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
      id: 'sat-2',
      name: 'Dumbbell Lateral Raise',
      targetSets: 4,
      targetRepsString: '12–20',
      restTimerSeconds: 45,
      instructions: 'Stand tall with slight forward lean. Raise dumbbells outward to shoulder height, leading with elbows.',
      proTip: 'Raise smoothly without shrugging traps; control the descent for maximum pump.',
      targetMuscle: 'Side Deltoids',
      sets: genSets(4, 15),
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
      id: 'sat-3',
      name: 'Reverse Pec Deck',
      targetSets: 3,
      targetRepsString: '12–15',
      restTimerSeconds: 45,
      instructions: 'Chest against machine pad. Drive handles backward in horizontal plane using rear deltoids.',
      proTip: 'Isolates rear delts and upper back; critical for 3D shoulder shape and posture.',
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
      id: 'sat-4',
      name: 'Romanian Deadlift',
      targetSets: 3,
      targetRepsString: '8–10',
      restTimerSeconds: 90,
      instructions: 'Feet hip-width. Hinge at hips, push bum back while keeping spine flat. Lower bar/dumbbells past knees.',
      proTip: 'Keep weights skimming close to shins; feel the deep hamstring stretch before driving hips forward.',
      targetMuscle: 'Hamstrings · Glutes · Posterior Chain',
      sets: genSets(3, 8),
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
      id: 'sat-5',
      name: 'Lying Leg Curl',
      targetSets: 2,
      targetRepsString: '10–12',
      restTimerSeconds: 60,
      instructions: 'Lying machine leg curl. Flex hamstrings to bring pad toward glutes, pause at peak, lower slowly.',
      proTip: 'Keep hips pressed firmly into pad to prevent lower back hyperextension.',
      targetMuscle: 'Hamstrings',
      sets: genSets(2, 10),
      imageUrl: '/exercises/Lying Leg Curl.jpg',
      aiImageUrl: '/ai-exercises/lying_leg_curl.png',
      detailedSteps: [
        "Lie face down on machine with pad against lower calves.",
        "Curl legs toward glutes by contracting hamstrings.",
        "Pause and squeeze hamstrings at peak contraction.",
        "Lower slowly through full extension."
      ]
    },
    {
      id: 'sat-6',
      name: 'Leg Extension',
      targetSets: 3,
      targetRepsString: '12–15',
      restTimerSeconds: 60,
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
      id: 'sat-7',
      name: 'Seated Calf Raise',
      targetSets: 3,
      targetRepsString: '12–15',
      restTimerSeconds: 45,
      instructions: 'Sit in seated calf machine with pads over lower thighs. Lower heels for a deep stretch, press through balls of feet to peak.',
      proTip: 'Seated variation isolates the soleus with bent knees; pause at peak squeeze.',
      targetMuscle: 'Soleus · Calves',
      sets: genSets(3, 12),
      imageUrl: '/exercises/Standing Calf Raises.jpg',
      aiImageUrl: '/ai-exercises/calf_raises.png',
      detailedSteps: [
        "Place balls of feet on platform with heels hanging down.",
        "Secure thigh pads comfortably above knees.",
        "Lower heels down fully to feel deep stretch in Achilles and calves.",
        "Raise heels as high as possible, pausing for 1 second at top."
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
