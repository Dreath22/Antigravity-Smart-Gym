export interface Exercise {
  id: string;
  muscleGroup: 'Chest' | 'Back' | 'Quads' | 'Hamstrings' | 'Glutes' | 'Calves' | 'Shoulders' | 'Biceps' | 'Triceps' | 'Forearms' | 'Core' | 'Full Body';
  name: string;
  variation: string;
  primaryRisk: string; // e.g., "Lumbar hyperextension"
  mitigationStrategy: string; // Technical work-around
}

export const exercises: Exercise[] = [
  // Chest
  {
    id: 'bench-press-barbell',
    muscleGroup: 'Chest',
    name: 'Barbell Bench Press',
    variation: 'Standard Flat',
    primaryRisk: 'Anterior glenohumeral instability / Rotator cuff impingement',
    mitigationStrategy: 'Maintain scapular retraction and depression. Limit glenohumeral extension (elbows slightly tucked to optimal plane of scapula).',
  },
  {
    id: 'incline-dumbbell-press',
    muscleGroup: 'Chest',
    name: 'Dumbbell Incline Press',
    variation: '30-45 Degree Incline',
    primaryRisk: 'Excessive cervical extension / Acromioclavicular (AC) joint shear',
    mitigationStrategy: 'Align humerus within the scapular plane (approximately 30-45 degrees from the coronal plane) during eccentric phase.',
  },
  {
    id: 'cable-crossover-fly',
    muscleGroup: 'Chest',
    name: 'Cable Crossover',
    variation: 'High-to-Low',
    primaryRisk: 'Biceps brachii long head tendinopathy via excessive glenohumeral extension',
    mitigationStrategy: 'Maintain slight, fixed elbow flexion throughout the arc of motion. Terminate eccentric phase when humerus aligns parallel with the torso.',
  },

  // Back
  {
    id: 'deadlift-conventional',
    muscleGroup: 'Back',
    name: 'Conventional Deadlift',
    variation: 'Standard Barbell',
    primaryRisk: 'Lumbar spine flexion under compressive load',
    mitigationStrategy: 'Brace core via intra-abdominal pressure (Valsalva maneuver). Maintain neutral spine alignment. Hinge at the hips, minimizing premature knee extension.',
  },
  {
    id: 'pull-up-pronated',
    muscleGroup: 'Back',
    name: 'Pull-up',
    variation: 'Pronated Grip',
    primaryRisk: 'Subacromial impingement via excessive internal rotation at end-range flexion',
    mitigationStrategy: 'Initiate concentric phase via active scapular depression and retraction before glenohumeral extension occurs.',
  },
  {
    id: 'barbell-row',
    muscleGroup: 'Back',
    name: 'Pendlay Row',
    variation: 'Barbell',
    primaryRisk: 'Lumbar disc herniation via shear forces during dynamic torso flexion',
    mitigationStrategy: 'Maintain torso parallel to the floor with rigid thoracic and lumbar spinal erector engagement. The bar must return to a dead stop each repetition.',
  },

  // Quads
  {
    id: 'squat-barbell-back',
    muscleGroup: 'Quads',
    name: 'Barbell Back Squat',
    variation: 'High Bar',
    primaryRisk: 'Patellofemoral tracking issues / Lumbar hyperextension (butt wink at depth)',
    mitigationStrategy: 'Maintain active foot tripod. Track knees congruently over first/second metatarsal. Terminate depth before posterior pelvic tilt occurs.',
  },
  {
    id: 'bulgarian-split-squat',
    muscleGroup: 'Quads',
    name: 'Bulgarian Split Squat',
    variation: 'Dumbbell',
    primaryRisk: 'Excessive rectus femoris stretch / Sacroiliac joint dysfunction on trailing leg',
    mitigationStrategy: 'Limit rear foot elevation to mid-shin height to prevent hyperextension of the trailing limb hip joint. Focus on vertical tibial tracking of the lead leg.',
  },
  {
    id: 'leg-extension-machine',
    muscleGroup: 'Quads',
    name: 'Leg Extension',
    variation: 'Seated Machine',
    primaryRisk: 'High patellofemoral compressive forces / ACL shear stress',
    mitigationStrategy: 'Align the knee axis of rotation exactly with the machine axis. Avoid forceful terminal knee hyperextension by controlling the final 15 degrees of the concentric phase.',
  },

  // Hamstrings
  {
    id: 'rdl-barbell',
    muscleGroup: 'Hamstrings',
    name: 'Romanian Deadlift (RDL)',
    variation: 'Barbell',
    primaryRisk: 'Lumbar shear force from excessive spinal flexion',
    mitigationStrategy: 'Strict hip hinge. Maintain soft knee flexion. Terminate eccentric phase when hamstring end-range of motion is reached, rather than attempting to touch the floor.',
  },
  {
    id: 'leg-curl-seated',
    muscleGroup: 'Hamstrings',
    name: 'Seated Leg Curl',
    variation: 'Machine',
    primaryRisk: 'Posterior pelvic tilt compensation / Sciatic nerve traction',
    mitigationStrategy: 'Adjust the back pad to lock the pelvis in a neutral position. Avoid excessive cervical flexion (looking down) to reduce dural tension.',
  },
  {
    id: 'nordic-hamstring-curl',
    muscleGroup: 'Hamstrings',
    name: 'Nordic Hamstring Curl',
    variation: 'Bodyweight Eccentric',
    primaryRisk: 'Hamstring macro-tear (strain) due to rapid deceleration demands',
    mitigationStrategy: 'Control the eccentric phase relying strictly on hamstring tension. Allow torso break (lumbar flexion) only as a planned failure mechanism, not the primary movement.',
  },

  // Glutes
  {
    id: 'hip-thrust-barbell',
    muscleGroup: 'Glutes',
    name: 'Barbell Hip Thrust',
    variation: 'Standard elevated',
    primaryRisk: 'Lumbar spine hyperextension',
    mitigationStrategy: 'Posterior pelvic tilt cue at the top of concentric phase. Focus on pivot around the upper back segment (scapular inferior angle). Lock ribs down.',
  },
  {
    id: 'cable-pull-through',
    muscleGroup: 'Glutes',
    name: 'Cable Pull-Through',
    variation: 'Rope Attachment',
    primaryRisk: 'Excessive lumbar extension at terminal hip extension',
    mitigationStrategy: 'Focus strictly on gluteal maximum contraction to drive hip extension. Do not passively hang on ligamentous structures at the top; conclude with active gluteal squeeze.',
  },
  {
    id: 'kickback-cable',
    muscleGroup: 'Glutes',
    name: 'Cable Glute Kickback',
    variation: 'Ankle Cuff',
    primaryRisk: 'Lumbar rotation / Lumbar hyperextension compensation',
    mitigationStrategy: 'Fixate the torso dynamically by engaging core musculature. Hip extension should terminate before the ipsilateral pelvis rotates or the lumbar spine extends.',
  },

  // Calves
  {
    id: 'calf-raise-standing',
    muscleGroup: 'Calves',
    name: 'Standing Calf Raise',
    variation: 'Machine',
    primaryRisk: 'Achilles tendon strain / Plantar fascia overload',
    mitigationStrategy: 'Controlled eccentric phase. Avoid excessive bounce at the bottom range. Maintain knee extension without forced terminal lock-out.',
  },
  {
    id: 'calf-raise-seated',
    muscleGroup: 'Calves',
    name: 'Seated Calf Raise',
    variation: 'Machine',
    primaryRisk: 'Tibiofemoral joint compression / Soleus over-shortening cramps',
    mitigationStrategy: 'Ensure the stabilizing pad rests precisely on the distal femur, avoiding the patella. Perform the full range of motion focusing on the stretch reflex at the bottom.',
  },
  {
    id: 'tibialis-raise',
    muscleGroup: 'Calves',
    name: 'Tibialis Raise',
    variation: 'Bodyweight or Tib Bar',
    primaryRisk: 'Anterior tibialis tendinitis from excessive loading volume',
    mitigationStrategy: 'Prioritize strict ankle dorsiflexion against resistance. Do not compensate via knee flexion. Control the eccentric lowering of the toes back to neutral.',
  },

  // Shoulders
  {
    id: 'overhead-press-barbell',
    muscleGroup: 'Shoulders',
    name: 'Barbell Overhead Press',
    variation: 'Standing strict',
    primaryRisk: 'Lumbar hyperextension compensation / Glenohumeral impingement',
    mitigationStrategy: 'Engage glutes and core to stabilize pelvis. Allow slight scapular upward rotation and elevation to clear the subacromial space.',
  },
  {
    id: 'lateral-raise-dumbbell',
    muscleGroup: 'Shoulders',
    name: 'Dumbbell Lateral Raise',
    variation: 'Standing',
    primaryRisk: 'Subacromial impingement syndrome via internal rotation during abduction',
    mitigationStrategy: 'Perform glenohumeral abduction within the scapular plane (scaption - approx 30 deg forward). Maintain neutral to slight external rotation (thumbs slightly up).',
  },
  {
    id: 'face-pull-cable',
    muscleGroup: 'Shoulders',
    name: 'Cable Face Pull',
    variation: 'Rope Attachment',
    primaryRisk: 'Cervical extension compensation / Excessive upper trapezius dominance',
    mitigationStrategy: 'Focus on glenohumeral external rotation combined with scapular retraction and depression. Draw the rope towards the bridge of the nose without jutting the chin forward.',
  },

  // Biceps
  {
    id: 'bicep-curl-dumbbell',
    muscleGroup: 'Biceps',
    name: 'Dumbbell Bicep Curl',
    variation: 'Supinated',
    primaryRisk: 'Bicipital tendinitis / Anterior deltoid synergistic dominance',
    mitigationStrategy: 'Pin elbows to torso. Strictly isolate elbow flexion. Avoid glenohumeral flexion momentum.',
  },
  {
    id: 'hammer-curl-dumbbell',
    muscleGroup: 'Biceps',
    name: 'Dumbbell Hammer Curl',
    variation: 'Neutral Grip',
    primaryRisk: 'Medial epicondylitis (Golfer\'s elbow) from excessive wrist flexion forces',
    mitigationStrategy: 'Maintain a rigid, neutral radiocarpal joint throughout the movement. Focus load distribution into the brachioradialis and brachialis.',
  },
  {
    id: 'preacher-curl-ezbar',
    muscleGroup: 'Biceps',
    name: 'EZ-Bar Preacher Curl',
    variation: 'Machine or Bench',
    primaryRisk: 'Distal biceps tendon rupture occurring at terminal extension under load',
    mitigationStrategy: 'Avoid fully locking out the elbow (terminal extension) at the bottom of the movement. Keep active tension in the biceps during the entire eccentric phase.',
  },

  // Triceps
  {
    id: 'tricep-extension-cable',
    muscleGroup: 'Triceps',
    name: 'Cable Tricep Pushdown',
    variation: 'Rope attachment',
    primaryRisk: 'Elbow joint valgus stress / Olecranon bursitis',
    mitigationStrategy: 'Maintain strict neutral wrist position. Stable elbow positioning slightly anterior to the mid-axillary line.',
  },
  {
    id: 'skullcrusher-ezbar',
    muscleGroup: 'Triceps',
    name: 'EZ-Bar Skullcrusher',
    variation: 'Supine',
    primaryRisk: 'Medial head triceps tendinopathy / Olecranon impingement',
    mitigationStrategy: 'Angle the humerus slightly backward (past 90 degrees) to maintain tension at the top and reduce direct compressive shear on the olecranon process at the bottom.',
  },
  {
    id: 'tricep-kickback-cable',
    muscleGroup: 'Triceps',
    name: 'Cable Tricep Kickback',
    variation: 'Single Arm',
    primaryRisk: 'Scapular anterior tilt / Loss of postural integrity',
    mitigationStrategy: 'Lock the humerus parallel to the floor by actively engaging the latissimus dorsi. Isolate elbow extension without allowing the shoulder to dip forward.',
  },

  // Forearms
  {
    id: 'farmers-walk',
    muscleGroup: 'Forearms',
    name: 'Farmer\'s Walk',
    variation: 'Heavy Dumbbells or Trap Bar',
    primaryRisk: 'Scapular excessive depression and protraction causing nerve traction',
    mitigationStrategy: 'Maintain neutral to slight retracted scapular posture. Walk with controlled steps to limit lateral shear forces.',
  },
  {
    id: 'wrist-curl-barbell',
    muscleGroup: 'Forearms',
    name: 'Barbell Wrist Curl',
    variation: 'Supinated (Flexion)',
    primaryRisk: 'Carpal tunnel syndrome exacerbation / Flexor carpi ulnaris strain',
    mitigationStrategy: 'Limit extension to the active range; do not let the bar aggressively roll down the fingers. Keep the anterior forearm firmly supported on a bench.',
  },
  {
    id: 'reverse-wrist-curl',
    muscleGroup: 'Forearms',
    name: 'Reverse Barbell Wrist Curl',
    variation: 'Pronated (Extension)',
    primaryRisk: 'Lateral epicondylitis (Tennis elbow) from extensor mechanism overload',
    mitigationStrategy: 'Use controlled, deliberate concentrics. Avoid jerky bouncing at the top of wrist extension. Load should be moderate to prioritize tendon health.',
  },

  // Core
  {
    id: 'plank',
    muscleGroup: 'Core',
    name: 'Plank',
    variation: 'Forearm static hold',
    primaryRisk: 'Lumbar lordosis / Anterior pelvic tilt breakdown',
    mitigationStrategy: 'Active posterior pelvic tilt. Squeeze glutes. Engage transverse abdominis via abdominal draw-in maneuver.',
  },
  {
    id: 'ab-wheel-rollout',
    muscleGroup: 'Core',
    name: 'Ab Wheel Rollout',
    variation: 'Kneeling',
    primaryRisk: 'Severe lumbar hyperextension / Discogenic pain during concentric return',
    mitigationStrategy: 'Limit the rollout distance to maintain a neutral or slightly flexed lumbar spine. Do not drag the hips back to start; pull from the rectus abdominis.',
  },
  {
    id: 'pallof-press',
    muscleGroup: 'Core',
    name: 'Pallof Press',
    variation: 'Cable or Band',
    primaryRisk: 'Thoracic rotation compensation failing the anti-rotation purpose',
    mitigationStrategy: 'Stiffen the core cylinder via intra-abdominal pressure. Maintain strict squared alignment of the shoulders and hips against the lateral resistance vector.',
  },

  // Full Body
  {
    id: 'kettlebell-swing',
    muscleGroup: 'Full Body',
    name: 'Kettlebell Swing',
    variation: 'Russian style (eye-level)',
    primaryRisk: 'Lumbar extension dominance / Improper kinetic linking',
    mitigationStrategy: 'Explosive hip hinge, not a squat. Stop the swing at horizontal eye level rather than overhead to protect cervical and lumbar segments.',
  },
  {
    id: 'clean-and-jerk',
    muscleGroup: 'Full Body',
    name: 'Clean and Jerk',
    variation: 'Barbell Weightlifting',
    primaryRisk: 'Acute injury complex (Wrist hyperextension, Lumbar shear, AC joint impact)',
    mitigationStrategy: 'Requires high technical proficiency. Emphasize triple extension (hip, knee, ankle) during the pull, and vertical torso integrity during the dipping/catching phases.',
  },
  {
    id: 'turkish-get-up',
    muscleGroup: 'Full Body',
    name: 'Turkish Get-Up',
    variation: 'Kettlebell',
    primaryRisk: 'Glenohumeral instability under axial loading during transitional planes',
    mitigationStrategy: 'Maintain visual contact with the bell. Ensure the shoulder is packed (scapula retracted/depressed) consistently. Transition smoothly without rushed, jerky movements.',
  }
];

/**
 * Procedurally generates a functional biomechanics-focused exercise routine tailored to a target muscle group.
 * Follows the prescribed constraint model (1 primary, 2 accessory, 1 core/stability). 
 * Prevents application crashing if incomplete sets are passed.
 * Note: Data is expanded sufficiently to ensure primary groups always return a cohesive list.
 */
export function generateRoutine(focusGroup: 'Chest' | 'Back' | 'Quads' | 'Hamstrings' | 'Glutes' | 'Calves' | 'Shoulders' | 'Biceps' | 'Triceps' | 'Forearms' | 'Core' | 'Full Body'): Exercise[] {
  
  if (!focusGroup) return [];

  const focusExercises = exercises.filter(ex => ex.muscleGroup === focusGroup);
  
  // Need at least 1 exercise in the targeted group. 
  // Safety checks in place if the DB is missing records.
  if (focusExercises.length === 0) return [];
  
  // Extract Target Exercises
  const primaryCompound = focusExercises[0]; // Assuming first is compound (e.g. Bench, Squat, Deadlift)
  
  const accessories = focusExercises.slice(1, 3); // Take next 2 (or 1 if limited)
  
  // Extract Core/Stability
  // For 'Core' focus groups, we don't want to double up with 4 core exercises without structure
  // so we'll grab a 'Full Body' stability alternative if Core is selected
  const stabilityPool = focusGroup === 'Core' ? exercises.filter(ex => ex.muscleGroup === 'Full Body') : exercises.filter(ex => ex.muscleGroup === 'Core');
  const coreStability = stabilityPool.length > 0 ? stabilityPool[0] : null;

  // Build the list gracefully
  const routine: Exercise[] = [primaryCompound, ...accessories];
  if (coreStability && routine.length < 4) {
      routine.push(coreStability);
  }
  
  return routine;
}
