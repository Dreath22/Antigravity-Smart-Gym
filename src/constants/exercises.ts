export interface Exercise {
  id: string;
  muscleGroup: 'Chest' | 'Back' | 'Quads' | 'Hamstrings' | 'Glutes' | 'Calves' | 'Shoulders' | 'Biceps' | 'Triceps' | 'Forearms' | 'Core' | 'Full Body' | 'Lower Back' | 'Knees';
  name: string;
  variation: string;
  primaryRisk: string; // e.g., "Lumbar hyperextension"
  mitigationStrategy: string; // Technical work-around
  analysis: {
    professional: {
      pros: string;
      cons: string;
    };
    individual: {
      pros: string;
      cons: string;
    };
  };
  mediaUrl?: string; // High-quality image or video URL
  safetyWarning?: string; // WCAG AAA requirement for cognitive clarity
  source?: string; // Attribution
}

export interface ExerciseData extends Exercise {
  id: string;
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
    analysis: {
      professional: {
        pros: 'Superior stimulus for chest hypertrophy due to high stable force production; recruits serratus anterior.',
        cons: 'Potential for humeral head anterior glide and subacromial impingement if scapular retraction is lost.'
      },
      individual: {
        pros: 'The best exercise for building upper body pushing strength and chest size.',
        cons: 'Can feel "pinchy" in the front of the shoulders if you flare your elbows too much.'
      }
    }
  },
  {
    id: 'incline-dumbbell-press',
    muscleGroup: 'Chest',
    name: 'Dumbbell Incline Press',
    variation: '30-45 Degree Incline',
    primaryRisk: 'Excessive cervical extension / Acromioclavicular (AC) joint shear',
    mitigationStrategy: 'Align humerus within the scapular plane (approximately 30-45 degrees from the coronal plane) during eccentric phase.',
    analysis: {
      professional: {
        pros: 'Increased activation of the clavicular head of the pectoralis major; allows for independent humeral tracking.',
        cons: 'High shear stress on the acromioclavicular (AC) joint at steeper angles; potentially limited ROM if scapular mobility is low.'
      },
      individual: {
        pros: 'Great for targeting the upper chest and improving shoulder stability.',
        cons: 'Can feel painful in the front of the shoulders if the bench is set too high.'
      }
    }
  },
  {
    id: 'cable-crossover-fly',
    muscleGroup: 'Chest',
    name: 'Cable Crossover',
    variation: 'High-to-Low',
    primaryRisk: 'Biceps brachii long head tendinopathy via excessive glenohumeral extension',
    mitigationStrategy: 'Maintain slight, fixed elbow flexion throughout the arc of motion. Terminate eccentric phase when humerus aligns parallel with the torso.',
    analysis: {
      professional: {
        pros: 'Constant mechanical tension throughout the entire contractile range, especially in the fully shortened position.',
        cons: 'Risk of long-head biceps tendinopathy if excessive glenohumeral extension is reached under load.'
      },
      individual: {
        pros: 'Excellent for "feeling" the chest muscles work and finishing a workout with a deep pump.',
        cons: 'Don\'t let your arms go too far back, or you might strain your shoulder.'
      }
    }
  },
  {
    id: 'chest-dip',
    muscleGroup: 'Chest',
    name: 'Chest Dip',
    variation: 'Bodyweight or Weighted',
    primaryRisk: 'Excessive glenohumeral extension / Scapular anterior tilt',
    mitigationStrategy: 'Lean forward to prioritize pectoralis recruitment. Terminate eccentric phase when shoulders are level with elbows.',
    analysis: {
      professional: {
        pros: 'Excellent compound movement for lower pectoralis and triceps; high mechanical tension.',
        cons: 'High demand on shoulder stability; risk of AC joint irritation if depth is excessive.'
      },
      individual: {
        pros: 'One of the best bodyweight exercises for building a strong chest and arms.',
        cons: 'Can be very tough on the shoulders if you go too deep.'
      }
    }
  },

  // Back
  {
    id: 'deadlift-conventional',
    muscleGroup: 'Back',
    name: 'Conventional Deadlift',
    variation: 'Standard Barbell',
    primaryRisk: 'Lumbar spine flexion under compressive load',
    mitigationStrategy: 'Brace core via intra-abdominal pressure (Valsalva maneuver). Maintain neutral spine alignment. Hinge at the hips, minimizing premature knee extension.',
    analysis: {
      professional: {
        pros: 'Maximal recruitment of the posterior chain (spinal erectors, glutes, hamstrings); high systemic loading.',
        cons: 'High shear stress on the lumbar vertebrae (L4-S1) if the moment arm (bar distance) increases.'
      },
      individual: {
        pros: 'Builds "real-world" strength for picking up heavy objects safely.',
        cons: 'Can hurt your lower back if the bar drifts away from your shins.'
      }
    }
  },
  {
    id: 'pull-up-pronated',
    muscleGroup: 'Back',
    name: 'Pull-up',
    variation: 'Pronated Grip',
    primaryRisk: 'Subacromial impingement via excessive internal rotation at end-range flexion',
    mitigationStrategy: 'Initiate concentric phase via active scapular depression and retraction before glenohumeral extension occurs.',
    analysis: {
      professional: {
        pros: 'High mechanical tension on the latissimus dorsi; improves scapular downward rotation and depression strength.',
        cons: 'Increases risk of bicipital tendinopathy if the forearms are biased over the lats during the pull.'
      },
      individual: {
        pros: 'The ultimate test of upper body "pulling" strength and back definition.',
        cons: 'Can cause elbow pain or "clicking" if you don\'t keep your shoulders "packed" down.'
      }
    }
  },
  {
    id: 'barbell-row',
    muscleGroup: 'Back',
    name: 'Pendlay Row',
    variation: 'Barbell',
    primaryRisk: 'Lumbar disc herniation via shear forces during dynamic torso flexion',
    mitigationStrategy: 'Maintain torso parallel to the floor with rigid thoracic and lumbar spinal erector engagement. The bar must return to a dead stop each repetition.',
    analysis: {
      professional: {
        pros: 'Promotes explosive horizontal pulling power; minimizes momentum via a "dead-stop"; high spinal erector isometric demand.',
        cons: 'Significant shear force on the lumbar spine (L4-S1) if the torso rises during the concentric phase.'
      },
      individual: {
        pros: 'Builds a strong, wide back while teaching you how to stay rigid and powerful.',
        cons: 'Very hard to do correctly; your lower back will hurt if you start using your whole body to pull the weight.'
      }
    }
  },
  {
    id: 'lat-pulldown',
    muscleGroup: 'Back',
    name: 'Lat Pulldown',
    variation: 'Wide Grip',
    primaryRisk: 'Cervical hyperextension (if pulling behind neck)',
    mitigationStrategy: 'Pull the bar to the upper chest, maintaining a slight lean back. Focus on driving elbows down.',
    analysis: {
      professional: {
        pros: 'Excellent isolation of the latissimus dorsi; adjustable load for all levels.',
        cons: 'Potential for shoulder impingement if the bar is pulled too far behind the plane of the body.'
      },
      individual: {
        pros: 'A great way to build back strength and prepare for pull-ups.',
        cons: 'Make sure not to swing your body to get the weight down.'
      }
    }
  },

  // Quads
  {
    id: 'squat-barbell-back',
    muscleGroup: 'Quads',
    name: 'Barbell Back Squat',
    variation: 'High Bar',
    primaryRisk: 'Patellofemoral tracking issues / Lumbar hyperextension (butt wink at depth)',
    mitigationStrategy: 'Maintain active foot tripod. Track knees congruently over first/second metatarsal. Terminate depth before posterior pelvic tilt occurs.',
    analysis: {
      professional: {
        pros: 'High mechanical tension in the quadriceps; promotes hip and ankle mobility.',
        cons: 'Increases compressive load on the tibiofemoral joint; requires significant dorsiflexion.'
      },
      individual: {
        pros: 'Great for leg strength and making daily movements (like sitting) easier.',
        cons: 'Can be painful for the knees if your heels lift off the ground.'
      }
    }
  },
  {
    id: 'bulgarian-split-squat',
    muscleGroup: 'Quads',
    name: 'Bulgarian Split Squat',
    variation: 'Dumbbell',
    primaryRisk: 'Excessive rectus femoris stretch / Sacroiliac joint dysfunction on trailing leg',
    mitigationStrategy: 'Limit rear foot elevation to mid-shin height to prevent hyperextension of the trailing limb hip joint. Focus on vertical tibial tracking of the lead leg.',
    analysis: {
      professional: {
        pros: 'High mechanical tension on the quadriceps and glutes with reduced systemic loading; improves frontal plane stability.',
        cons: 'Risk of sacroiliac (SI) joint irritation or rectus femoris over-stretch on the trailing limb if elevation is too high.'
      },
      individual: {
        pros: 'One of the best exercises for building leg strength without needing a heavy bar on your back.',
        cons: 'Can be very tough on the knees and hips if your back foot is too high up on the bench.'
      }
    }
  },
  {
    id: 'leg-extension-machine',
    muscleGroup: 'Quads',
    name: 'Leg Extension',
    variation: 'Seated Machine',
    primaryRisk: 'High patellofemoral compressive forces / ACL shear stress',
    mitigationStrategy: 'Align the knee axis of rotation exactly with the machine axis. Avoid forceful terminal knee hyperextension by controlling the final 15 degrees of the concentric phase.',
    analysis: {
      professional: {
        pros: 'Isolated mechanical tension on the quadriceps; targetted loading of the rectus femoris; high torque at terminal extension.',
        cons: 'High patellofemoral compression and ACL shear stress; unsuitable for those with significant knee joint issues.'
      },
      individual: {
        pros: 'A great way to safely push your leg muscles to failure at the end of a workout.',
        cons: 'Can be tough on the kneecaps if you kick the weight up too fast or use too much weight.'
      }
    }
  },
  {
    id: 'leg-press',
    muscleGroup: 'Quads',
    name: 'Leg Press',
    variation: '45-Degree Machine',
    primaryRisk: 'Lumbar flexion at bottom of ROM',
    mitigationStrategy: 'Ensure lower back remains flat against the pad throughout the movement. Do not lock out knees at the top.',
    analysis: {
      professional: {
        pros: 'Allows for high mechanical tension on the lower body with minimal spinal loading.',
        cons: 'Risk of "butt wink" (posterior pelvic tilt) if depth is excessive, causing lumbar stress.'
      },
      individual: {
        pros: 'A safe way to lift heavy weights with your legs without worrying about balance.',
        cons: 'Don\'t let your knees cave inward as you push the weight up.'
      }
    }
  },

  // Hamstrings
  {
    id: 'rdl-barbell',
    muscleGroup: 'Hamstrings',
    name: 'Romanian Deadlift (RDL)',
    variation: 'Barbell',
    primaryRisk: 'Lumbar shear force from excessive spinal flexion',
    mitigationStrategy: 'Strict hip hinge. Maintain soft knee flexion. Terminate eccentric phase when hamstring end-range of motion is reached, rather than attempting to touch the floor.',
    analysis: {
      professional: {
        pros: 'High mechanical tension on the hamstrings in the lengthened position; improves posterior chain eccentric control and hip-hinge proficiency.',
        cons: 'Significant lumbar shear force if the bar drifts anteriorly; requires high levels of pelvic and spinal stability.'
      },
      individual: {
        pros: 'Excellent for shaping the back of your legs and improving your overall posture.',
        cons: 'Make sure not to round your back or you\'ll feel it in your lower back instead of your legs.'
      }
    }
  },
  {
    id: 'leg-curl-seated',
    muscleGroup: 'Hamstrings',
    name: 'Seated Leg Curl',
    variation: 'Machine',
    primaryRisk: 'Posterior pelvic tilt compensation / Sciatic nerve traction',
    mitigationStrategy: 'Adjust the back pad to lock the pelvis in a neutral position. Avoid excessive cervical flexion (looking down) to reduce dural tension.',
    analysis: {
      professional: {
        pros: 'Targets the hamstrings in a seated position which maximizes the stretch on the muscle; higher activation than lying leg curls in many cases.',
        cons: 'Can cause sciatic nerve tension if you slump your back or point your chin too far down while doing it.'
      },
      individual: {
        pros: 'A very safe and effective way to isolate your hamstring muscles without needing much balance.',
        cons: 'Avoid slouching in the seat, and don\'t lean forward too much while pulling.'
      }
    }
  },
  {
    id: 'nordic-hamstring-curl',
    muscleGroup: 'Hamstrings',
    name: 'Nordic Hamstring Curl',
    variation: 'Bodyweight Eccentric',
    primaryRisk: 'Hamstring macro-tear (strain) due to rapid deceleration demands',
    mitigationStrategy: 'Control the eccentric phase relying strictly on hamstring tension. Allow torso break (lumbar flexion) only as a planned failure mechanism, not the primary movement.',
    analysis: {
      professional: {
        pros: 'High eccentric mechanical tension; effectively prevents hamstring strains (Nordic protocol) by improving the length-tension relationship.',
        cons: 'Extremely high demand on the musculotendinous junction; risk of acute strain if mechanical failure occurs under rapid deceleration.'
      },
      individual: {
        pros: 'One of the best ways to "bulletproof" your hamstrings against pulls and tears during running or sports.',
        cons: 'This is an advanced move! Don\'t try to go all the way down until you\'re strong enough; use your hands to "catch" yourself at the bottom.'
      }
    }
  },
  {
    id: 'lying-leg-curl',
    muscleGroup: 'Hamstrings',
    name: 'Lying Leg Curl',
    variation: 'Machine',
    primaryRisk: 'Lumbar hyperextension',
    mitigationStrategy: 'Keep hips pressed firmly into the pad. Engage core to prevent lower back arching.',
    analysis: {
      professional: {
        pros: 'Isolates the hamstrings with a focus on the knee flexion function.',
        cons: 'Potential for lower back strain if the hips lift off the pad during the curl.'
      },
      individual: {
        pros: 'Great for building the back of the legs and improving knee stability.',
        cons: 'Don\'t let your lower back arch as you lift the weight.'
      }
    }
  },

  // Glutes
  {
    id: 'hip-thrust-barbell',
    muscleGroup: 'Glutes',
    name: 'Barbell Hip Thrust',
    variation: 'Standard elevated',
    primaryRisk: 'Lumbar spine hyperextension',
    mitigationStrategy: 'Posterior pelvic tilt cue at the top of concentric phase. Focus on pivot around the upper back segment (scapular inferior angle). Lock ribs down.',
    analysis: {
      professional: {
        pros: 'Highest levels of gluteus maximus horizontal force production; minimal mechanical tension on the lumbar spine compared to squats.',
        cons: 'Potential for lumbar hyperextension to compensate for limited hip extension at the terminal range.'
      },
      individual: {
        pros: 'Arguably the best exercise for building glute strength and size with heavy weight.',
        cons: 'Don\'t arch your back at the top; focus on squeezing your butt to lift the weight.'
      }
    }
  },
  {
    id: 'cable-pull-through',
    muscleGroup: 'Glutes',
    name: 'Cable Pull-Through',
    variation: 'Rope Attachment',
    primaryRisk: 'Excessive lumbar extension at terminal hip extension',
    mitigationStrategy: 'Focus strictly on gluteal maximum contraction to drive hip extension. Do not passively hang on ligamentous structures at the top; conclude with active gluteal squeeze.',
    analysis: {
      professional: {
        pros: 'Pure hip hinge pattern with a posterior-to-anterior resistance vector; minimizes spinal loading while maximizing gluteal engagement.',
        cons: 'Risk of hyperextending the lumbar spine at the top of the movement if gluteal timing is poorly executed.'
      },
      individual: {
        pros: 'Great for learning how to use your hips correctly without putting heavy pressure on your spine.',
        cons: 'Try not to lean back at the top; just stand straight up and squeeze your glutes.'
      }
    }
  },
  {
    id: 'kickback-cable',
    muscleGroup: 'Glutes',
    name: 'Cable Glute Kickback',
    variation: 'Ankle Cuff',
    primaryRisk: 'Lumbar rotation / Lumbar hyperextension compensation',
    mitigationStrategy: 'Fixate the torso dynamically by engaging core musculature. Hip extension should terminate before the ipsilateral pelvis rotates or the lumbar spine extends.',
    analysis: {
      professional: {
        pros: 'Isolates the gluteus maximus through pure hip extension; constant tension from the cable through the shortened position.',
        cons: 'High compensation risk via lumbar hyperextension and pelvic rotation to increase perceived range of motion.'
      },
      individual: {
        pros: 'Perfect for targeting and "shaping" the glutes individually with high focus.',
        cons: 'Keep your back flat and still; don\'t kick so high that your lower back starts to arch.'
      }
    }
  },
  {
    id: 'glute-bridge',
    muscleGroup: 'Glutes',
    name: 'Glute Bridge',
    variation: 'Bodyweight or Weighted',
    primaryRisk: 'Lumbar hyperextension',
    mitigationStrategy: 'Focus on squeezing glutes to lift hips; do not push through the lower back.',
    analysis: {
      professional: {
        pros: 'Excellent entry-level exercise for glute activation and hip extension strength.',
        cons: 'Low range of motion compared to the hip thrust.'
      },
      individual: {
        pros: 'A simple and effective way to wake up your glutes before a workout.',
        cons: 'Make sure you\'re pushing through your heels, not your toes.'
      }
    }
  },

  // Calves
  {
    id: 'calf-raise-standing',
    muscleGroup: 'Calves',
    name: 'Standing Calf Raise',
    variation: 'Machine',
    primaryRisk: 'Achilles tendon strain / Plantar fascia overload',
    mitigationStrategy: 'Controlled eccentric phase. Avoid excessive bounce at the bottom range. Maintain knee extension without forced terminal lock-out.',
    analysis: {
      professional: {
        pros: 'High mechanical tension on the gastrocnemius due to the lengthened position; utilizes elastic energy storage in the Achilles tendon.',
        cons: 'Risk of Achilles tendinopathy if excessive bouncing occur under heavy load; can overload the plantar fascia.'
      },
      individual: {
        pros: 'The best exercise for building thick, strong calves and improving your jumping ability.',
        cons: 'Be careful not to "bounce" at the bottom; use a slow, controlled motion to protect your heels.'
      }
    }
  },
  {
    id: 'calf-raise-seated',
    muscleGroup: 'Calves',
    name: 'Seated Calf Raise',
    variation: 'Machine',
    primaryRisk: 'Tibiofemoral joint compression / Soleus over-shortening cramps',
    mitigationStrategy: 'Ensure the stabilizing pad rests precisely on the distal femur, avoiding the patella. Perform the full range of motion focusing on the stretch reflex at the bottom.',
    analysis: {
      professional: {
        pros: 'Preferentially targets the soleus via knee flexion, which places the gastrocnemius in a position of active insufficiency.',
        cons: 'High compressive forces on the tibiofemoral joint; risk of soleus cramping in the fully shortened position.'
      },
      individual: {
        pros: 'Focused on the lower part of your calves, helping with overall leg stability and strength.',
        cons: 'Ensure the pad isn\'t pressing directly on your kneecaps, as this can be quite painful.'
      }
    }
  },
  {
    id: 'tibialis-raise',
    muscleGroup: 'Calves',
    name: 'Tibialis Raise',
    variation: 'Bodyweight or Tib Bar',
    primaryRisk: 'Anterior tibialis tendinitis from excessive loading volume',
    mitigationStrategy: 'Prioritize strict ankle dorsiflexion against resistance. Do not compensate via knee flexion. Control the eccentric lowering of the toes back to neutral.',
    analysis: {
      professional: {
        pros: 'Isolates the tibialis anterior, crucial for ankle dorsiflexion and managing ground reaction forces during impact.',
        cons: 'Susceptible to overuse tendinitis if volume or intensity is increased too rapidly.'
      },
      individual: {
        pros: 'Helps prevent "shin splints" and keeps the front of your legs strong for running and walking.',
        cons: 'Don\'t rush the movement; focus on pulling your toes up as high as they can go.'
      }
    }
  },
  {
    id: 'donkey-calf-raise',
    muscleGroup: 'Calves',
    name: 'Donkey Calf Raise',
    variation: 'Machine or Partner',
    primaryRisk: 'Lumbar stress (if using a partner)',
    mitigationStrategy: 'Maintain a flat back and a stable base. Focus on the deep stretch at the bottom.',
    analysis: {
      professional: {
        pros: 'Places the gastrocnemius in a fully lengthened position, maximizing mechanical tension.',
        cons: 'Potential for lower back strain if the weight is not positioned correctly over the hips.'
      },
      individual: {
        pros: 'A great way to target the calves from a different angle for better growth.',
        cons: 'Make sure your back is supported and flat throughout the exercise.'
      }
    }
  },

  // Shoulders
  {
    id: 'overhead-press-barbell',
    muscleGroup: 'Shoulders',
    name: 'Barbell Overhead Press',
    variation: 'Standing strict',
    primaryRisk: 'Lumbar hyperextension compensation / Glenohumeral impingement',
    mitigationStrategy: 'Engage glutes and core to stabilize pelvis. Allow slight scapular upward rotation and elevation to clear the subacromial space.',
    analysis: {
      professional: {
        pros: 'Challenges glenohumeral stability while requiring active upward scapular rotation to clear the acromion.',
        cons: 'Increases lumbar lordosis risk (extension) to compensate for limited thoracic extension.'
      },
      individual: {
        pros: 'Develops strong, broad shoulders and improves your ability to lift things over your head.',
        cons: 'Hard on the lower back if you lean back too much instead of staying upright.'
      }
    }
  },
  {
    id: 'lateral-raise-dumbbell',
    muscleGroup: 'Shoulders',
    name: 'Dumbbell Lateral Raise',
    variation: 'Standing',
    primaryRisk: 'Subacromial impingement syndrome via internal rotation during abduction',
    mitigationStrategy: 'Perform glenohumeral abduction within the scapular plane (scaption - approx 30 deg forward). Maintain neutral to slight external rotation (thumbs slightly up).',
    analysis: {
      professional: {
        pros: 'Superior isolation of the medial deltoid; minimizes upper trapezius contribution when kept in the scapular plane.',
        cons: 'High risk of subacromial impingement if performed in the coronal plane with internal rotation (thumbs down).'
      },
      individual: {
        pros: 'One of the best ways to get "wider" shoulders and that rounded look.',
        cons: 'If you feel pinching in your shoulders, try moving your arms slightly forward instead of directly to the sides.'
      }
    }
  },
  {
    id: 'face-pull-cable',
    muscleGroup: 'Shoulders',
    name: 'Cable Face Pull',
    variation: 'Rope Attachment',
    primaryRisk: 'Cervical extension compensation / Excessive upper trapezius dominance',
    mitigationStrategy: 'Focus on glenohumeral external rotation combined with scapular retraction and depression. Draw the rope towards the bridge of the nose without jutting the chin forward.',
    analysis: {
      professional: {
        pros: 'Synergistic recruitment of the posterior deltoid, infraspinatus, and teres minor; improves scapular stability.',
        cons: 'Tendency to compensate with cervical extension (neck jutting) or upper trapezius shrugging if load is too high.'
      },
      individual: {
        pros: 'Fixes "computer posture" by strengthening the muscles that pull your shoulders back.',
        cons: 'Make sure not to poke your head forward; stand tall and pull the rope towards your forehead.'
      }
    }
  },
  {
    id: 'reverse-fly-dumbbell',
    muscleGroup: 'Shoulders',
    name: 'Rear Delt Fly',
    variation: 'Dumbbell',
    primaryRisk: 'Excessive upper trapezius shrugging',
    mitigationStrategy: 'Focus on pulling the weights out to the sides, not up. Keep shoulders depressed.',
    analysis: {
      professional: {
        pros: 'Isolates the posterior deltoid; improves shoulder balance and posture.',
        cons: 'Tendency for the upper trapezius to take over if the movement is not controlled.'
      },
      individual: {
        pros: 'Great for building the back of your shoulders and improving your posture.',
        cons: 'Don\'t use too much weight; focus on the "squeeze" in the back of your shoulders.'
      }
    }
  },

  // Biceps
  {
    id: 'bicep-curl-dumbbell',
    muscleGroup: 'Biceps',
    name: 'Dumbbell Bicep Curl',
    variation: 'Supinated',
    primaryRisk: 'Bicipital tendinitis / Anterior deltoid synergistic dominance',
    mitigationStrategy: 'Pin elbows to torso. Strictly isolate elbow flexion. Avoid glenohumeral flexion momentum.',
    analysis: {
      professional: {
        pros: 'Maximizes recruitment of both the long and short heads of the biceps brachii via peak supination.',
        cons: 'Risk of anterior deltoid dominance and bicipital tendinitis if shoulder flexion (swinging) is used to complete the lift.'
      },
      individual: {
        pros: 'The classic exercise for building big "biceps" on the front of your arms.',
        cons: 'Don\'t swing your shoulders; keep your elbows glued to your sides for the best results.'
      }
    }
  },
  {
    id: 'hammer-curl-dumbbell',
    muscleGroup: 'Biceps',
    name: 'Dumbbell Hammer Curl',
    variation: 'Neutral Grip',
    primaryRisk: 'Medial epicondylitis (Golfer\'s elbow) from excessive wrist flexion forces',
    mitigationStrategy: 'Maintain a rigid, neutral radiocarpal joint throughout the movement. Focus load distribution into the brachioradialis and brachialis.',
    analysis: {
      professional: {
        pros: 'Significant loading of the brachialis and brachioradialis; the neutral grip places the biceps brachii in a mechanically disadvantaged position.',
        cons: 'Can cause "elbow pain" at the inner joint (medial epicondylitis) if the wrists aren\'t kept completely straight.'
      },
      individual: {
        pros: 'Targets the outer arm and forearm, giving your arms a thicker, more powerful look.',
        cons: 'Keep your wrists rigid like a hammer; don\'t let them bend or twist as you lift.'
      }
    }
  },
  {
    id: 'preacher-curl-ezbar',
    muscleGroup: 'Biceps',
    name: 'EZ-Bar Preacher Curl',
    variation: 'Machine or Bench',
    primaryRisk: 'Distal biceps tendon rupture occurring at terminal extension under load',
    mitigationStrategy: 'Avoid fully locking out the elbow (terminal extension) at the bottom of the movement. Keep active tension in the biceps during the entire eccentric phase.',
    analysis: {
      professional: {
        pros: 'Provides superior isolation by eliminating shoulder momentum; creates peak tension in the lengthened position.',
        cons: 'High risk of distal biceps tendon rupture if the elbow is forcefully hyperextended under heavy load.'
      },
      individual: {
        pros: 'The best way to focus purely on your biceps without your shoulders taking over.',
        cons: 'Never "snap" your arms straight at the bottom; stop just before they are fully flat.'
      }
    }
  },
  {
    id: 'cable-bicep-curl',
    muscleGroup: 'Biceps',
    name: 'Cable Bicep Curl',
    variation: 'Straight Bar',
    primaryRisk: 'Shoulder swinging momentum',
    mitigationStrategy: 'Keep elbows tucked and core braced. Focus on a controlled squeeze at the top.',
    analysis: {
      professional: {
        pros: 'Provides constant mechanical tension throughout the full range of motion.',
        cons: 'Potential for pocket strain if the bar is too wide or if the grip is too tight.'
      },
      individual: {
        pros: 'A great way to maintain tension on the muscle for a better pump.',
        cons: 'Don\'t let the weight pull your shoulders forward as you lower the bar.'
      }
    }
  },

  // Triceps
  {
    id: 'tricep-pushdown-cable',
    muscleGroup: 'Triceps',
    name: 'Cable Tricep Pushdown',
    variation: 'Rope attachment',
    primaryRisk: 'Elbow joint valgus stress / Olecranon bursitis',
    mitigationStrategy: 'Maintain strict neutral wrist position. Stable elbow positioning slightly anterior to the mid-axillary line.',
    analysis: {
      professional: {
        pros: 'Constant mechanical tension on all three heads of the triceps; high stability allows for greater force production.',
        cons: 'Risk of elbow joint irritation (olecranon bursitis) if repetitive "bouncing" or flaring occurs under heavy load.'
      },
      individual: {
        pros: 'The best way to build the muscles on the back of your arms for a toned, strong look.',
        cons: 'Don\'t let your elbows move forward and back; keep them still and just move your forearms.'
      }
    }
  },
  {
    id: 'skullcrusher-ezbar',
    muscleGroup: 'Triceps',
    name: 'EZ-Bar Skullcrusher',
    variation: 'Supine',
    primaryRisk: 'Medial head triceps tendinopathy / Olecranon impingement',
    mitigationStrategy: 'Angle the humerus slightly backward (past 90 degrees) to maintain tension at the top and reduce direct compressive shear on the olecranon process at the bottom.',
    analysis: {
      professional: {
        pros: 'Excellent for loading the long head of the triceps; high mechanical tension in the overhead/extended position.',
        cons: 'High compressive shear on the olecranon process; common cause of "elbow pain" if form is poor.'
      },
      individual: {
        pros: 'One of the best moves for building significant size and strength on the back of your arms.',
        cons: 'Lower the bar towards your forehead or slightly behind your head; don\'t let it "crash" down.'
      }
    }
  },
  {
    id: 'tricep-kickback-cable',
    muscleGroup: 'Triceps',
    name: 'Cable Tricep Kickback',
    variation: 'Single Arm',
    primaryRisk: 'Scapular anterior tilt / Loss of postural integrity',
    mitigationStrategy: 'Lock the humerus parallel to the floor by actively engaging the latissimus dorsi. Isolate elbow extension without allowing the shoulder to dip forward.',
    analysis: {
      professional: {
        pros: 'Peak mechanical tension in the fully shortened position of the triceps; constant tension from the cable.',
        cons: 'Difficulty in maintaining humeral alignment; often performed with excessive shoulder momentum.'
      },
      individual: {
        pros: 'Great for "finishing" your tricep workout and getting a deep burn in the muscle.',
        cons: 'Keep your upper arm perfectly still; only your forearm should move as you kick back.'
      }
    }
  },
  {
    id: 'close-grip-bench-press',
    muscleGroup: 'Triceps',
    name: 'Close-Grip Bench Press',
    variation: 'Barbell',
    primaryRisk: 'Wrist strain / Elbow flaring',
    mitigationStrategy: 'Keep hands shoulder-width apart (not closer). Tuck elbows slightly toward the ribs.',
    analysis: {
      professional: {
        pros: 'Compound movement allowing for heavy loading of the triceps and chest.',
        cons: 'High stress on the wrists and elbows if the grip is too narrow or form is sloppy.'
      },
      individual: {
        pros: 'A powerful way to build arm strength and size.',
        cons: 'Don\'t let the bar bounce off your chest.'
      }
    }
  },

  // Forearms
  {
    id: 'farmers-walk',
    muscleGroup: 'Forearms',
    name: 'Farmer\'s Walk',
    variation: 'Heavy Dumbbells or Trap Bar',
    primaryRisk: 'Scapular excessive depression and protraction causing nerve traction',
    mitigationStrategy: 'Maintain neutral to slight retracted scapular posture. Walk with controlled steps to limit lateral shear forces.',
    analysis: {
      professional: {
        pros: 'Exceptional isometric demand on the forearms and upper trapezius; improves systemic stability and grip endurance.',
        cons: 'Risk of brachial plexus traction if the shoulders are allowed to slump/depress under heavy load.'
      },
      individual: {
        pros: 'The ultimate "functional" strength exercise; makes carrying heavy groceries feel easy.',
        cons: 'Keep your shoulders "tall" and your chest out; don\'t let the weights pull your shoulders down.'
      }
    }
  },
  {
    id: 'wrist-curl-barbell',
    muscleGroup: 'Forearms',
    name: 'Barbell Wrist Curl',
    variation: 'Supinated (Flexion)',
    primaryRisk: 'Carpal tunnel syndrome exacerbation / Flexor carpi ulnaris strain',
    mitigationStrategy: 'Limit extension to the active range; do not let the bar aggressively roll down the fingers. Keep the anterior forearm firmly supported on a bench.',
    analysis: {
      professional: {
        pros: 'Direct isolation of the wrist flexors; maximizes hypertrophy of the anterior forearm compartment.',
        cons: 'Repeated high-volume flexion can increase pressure within the carpal tunnel; risk of ulnar nerve irritation.'
      },
      individual: {
        pros: 'The quickest way to build those "thick" forearms and a powerful-looking grip.',
        cons: 'Don\'t let the bar roll all the way to your fingertips; keep it in the palm of your hand.'
      }
    }
  },
  {
    id: 'reverse-wrist-curl',
    muscleGroup: 'Forearms',
    name: 'Reverse Barbell Wrist Curl',
    variation: 'Pronated (Extension)',
    primaryRisk: 'Lateral epicondylitis (Tennis elbow) from extensor mechanism overload',
    mitigationStrategy: 'Use controlled, deliberate concentrics. Avoid jerky bouncing at the top of wrist extension. Load should be moderate to prioritize tendon health.',
    analysis: {
      professional: {
        pros: 'Targets the wrist extensors and brachioradialis; essential for balancing forearm musculature and preventing tennis elbow.',
        cons: 'Highly susceptible to extensor tendon strain if load is too high or tempo is uncontrolled.'
      },
      individual: {
        pros: 'Helps balance out your arm strength and keeps your wrists feeling healthy and strong.',
        cons: 'Use a lighter weight than you think you need; it\'s about the control, not the heavy lift.'
      }
    }
  },
  {
    id: 'plate-pinch',
    muscleGroup: 'Forearms',
    name: 'Plate Pinch',
    variation: 'Static Hold',
    primaryRisk: 'Finger joint strain',
    mitigationStrategy: 'Hold the plates with a strong, active grip. Do not let the plates slide.',
    analysis: {
      professional: {
        pros: 'Excellent for building "crushing" grip strength and finger stability.',
        cons: 'Potential for finger joint irritation if volume is increased too quickly.'
      },
      individual: {
        pros: 'A simple way to build a very strong grip.',
        cons: 'Don\'t drop the plates on your toes!'
      }
    }
  },

  // Core
  {
    id: 'plank',
    muscleGroup: 'Core',
    name: 'Plank',
    variation: 'Forearm static hold',
    primaryRisk: 'Lumbar lordosis / Anterior pelvic tilt breakdown',
    mitigationStrategy: 'Active posterior pelvic tilt. Squeeze glutes. Engage transverse abdominis via abdominal draw-in maneuver.',
    analysis: {
      professional: {
        pros: 'Promotes isometric endurance of the core stabilizers (TVA, multifidus); improves pelvic and spinal positioning.',
        cons: 'Ineffective if form breaks and the lumbar spine goes into excessive lordosis (sagging back).'
      },
      individual: {
        pros: 'Building a "pillar" of strength that protects your back from injury in everyday life.',
        cons: 'If your lower back starts to sag or feel sore, you\'ve lost your form—squeeze your butt and abs tighter.'
      }
    }
  },
  {
    id: 'ab-wheel-rollout',
    muscleGroup: 'Core',
    name: 'Ab Wheel Rollout',
    variation: 'Kneeling',
    primaryRisk: 'Severe lumbar hyperextension / Discogenic pain during concentric return',
    mitigationStrategy: 'Limit the rollout distance to maintain a neutral or slightly flexed lumbar spine. Do not drag the hips back to start; pull from the rectus abdominis.',
    analysis: {
      professional: {
        pros: 'Extreme eccentric mechanical tension on the rectus abdominis; high isometric demand on the core to resist spinal extension.',
        cons: 'High risk of lumbar hyperextension and discogenic pain if core strength is insufficient for the range of motion.'
      },
      individual: {
        pros: 'One of the most advanced and effective ways to build deep core and "six-pack" strength.',
        cons: 'Very dangerous if your back arches like a "swayback"—stop and reset immediately if that happens.'
      }
    }
  },
  {
    id: 'pallof-press',
    muscleGroup: 'Core',
    name: 'Pallof Press',
    variation: 'Cable or Band',
    primaryRisk: 'Thoracic rotation compensation failing the anti-rotation purpose',
    mitigationStrategy: 'Stiffen the core cylinder via intra-abdominal pressure. Maintain strict squared alignment of the shoulders and hips against the lateral resistance vector.',
    analysis: {
      professional: {
        pros: 'Superior exercise for anti-rotation core stability; targets the internal/external obliques and transverse abdominis.',
        cons: 'Ineffective if the trainee allows thoracic rotation to compensate for the lateral pull.'
      },
      individual: {
        pros: 'Teaches you how to stay strong and stable when something is trying to twist your body.',
        cons: 'Don\'t let the cable pull you; stand like a statue and keep your hands right in front of your chest.'
      }
    }
  },
  {
    id: 'dead-bug',
    muscleGroup: 'Core',
    name: 'Dead Bug',
    variation: 'Bodyweight',
    primaryRisk: 'Lumbar arching',
    mitigationStrategy: 'Press lower back into the floor throughout the movement. Move slowly and with control.',
    analysis: {
      professional: {
        pros: 'Teaches core stabilization while moving the limbs; excellent for spinal health.',
        cons: 'Requires focus and coordination to perform correctly.'
      },
      individual: {
        pros: 'A great way to learn how to keep your back safe and strong.',
        cons: 'Keep your movements slow; it\'s not a race.'
      }
    }
  },

  // Full Body
  {
    id: 'kettlebell-swing',
    muscleGroup: 'Full Body',
    name: 'Kettlebell Swing',
    variation: 'Russian style (eye-level)',
    primaryRisk: 'Lumbar extension dominance / Improper kinetic linking',
    mitigationStrategy: 'Explosive hip hinge, not a squat. Stop the swing at horizontal eye level rather than overhead to protect cervical and lumbar segments.',
    analysis: {
      professional: {
        pros: 'High power output via posterior chain rapid eccentric-concentric transition; improves hip hinge mechanics under dynamic load.',
        cons: 'High shear force on lumbar spine if hinge transitions into a squat or if lumbar extension is used for terminal height.'
      },
      individual: {
        pros: 'A powerful way to build total-body strength and improve your cardiovascular fitness.',
        cons: 'Don\'t let your back arch; use your hips to "snap" the weight up, not your arms.'
      }
    }
  },
  {
    id: 'clean-and-jerk',
    muscleGroup: 'Full Body',
    name: 'Clean and Jerk',
    variation: 'Barbell Weightlifting',
    primaryRisk: 'Acute injury complex (Wrist hyperextension, Lumbar shear, AC joint impact)',
    mitigationStrategy: 'Requires high technical proficiency. Emphasize triple extension (hip, knee, ankle) during the pull, and vertical torso integrity during the dipping/catching phases.',
    analysis: {
      professional: {
        pros: 'Maximal systemic loading; develops triple extension power and overhead stability.',
        cons: 'High risk of wrist, shoulder, and lumbar injury without elite technical proficiency.'
      },
      individual: {
        pros: 'The ultimate test of total-body strength and power.',
        cons: 'Extremely complex; do not attempt heavy weights without professional coaching.'
      }
    }
  },
  {
    id: 'turkish-get-up',
    muscleGroup: 'Full Body',
    name: 'Turkish Get-Up',
    variation: 'Kettlebell',
    primaryRisk: 'Glenohumeral instability under axial loading during transitional planes',
    mitigationStrategy: 'Maintain visual contact with the bell. Ensure the shoulder is packed (scapula retracted/depressed) consistently. Transition smoothly without rushed, jerky movements.',
    analysis: {
      professional: {
        pros: 'Exceptional challenge to glenohumeral stability and core integration across multiple planes of motion.',
        cons: 'High risk of shoulder injury during transitional phases if stability is lost.'
      },
      individual: {
        pros: 'Great for "bulletproofing" your shoulders and teaching your whole body to work together.',
        cons: 'Keep your eyes on the weight at all times to avoid dropping it on yourself.'
      }
    }
  },
  {
    id: 'burpee',
    muscleGroup: 'Full Body',
    name: 'Burpee',
    variation: 'Standard',
    primaryRisk: 'Wrist impact / Lumbar sagging',
    mitigationStrategy: 'Control the landing of the feet. Maintain core tension throughout the movement.',
    analysis: {
      professional: {
        pros: 'Excellent cardiovascular and metabolic challenge; works multiple muscle groups simultaneously.',
        cons: 'High impact on the wrists and potential for lower back stress if form is lost under fatigue.'
      },
      individual: {
        pros: 'A tough total-body exercise that gets your heart rate up fast.',
        cons: 'Take it slow if you\'re new; focus on form over speed.'
      }
    }
  },
  
  // Scraped PT Exercises
  {
    id: 'abdominal-pushes',
    muscleGroup: 'Lower Back',
    name: 'Abdominal Pushes',
    variation: 'Core Stabilization',
    primaryRisk: 'Excessive lumbar arching during push.',
    mitigationStrategy: 'Maintain a neutral spine; engage deep abdominals.',
    analysis: {
      professional: {
        pros: 'Targeted isometric activation of the transverse abdominis; promotes lumbar stability.',
        cons: 'Potential for lumbar hyperextension if the core fails to resist the "push" vector.'
      },
      individual: {
        pros: 'Simple way to learn how to "brace" your stomach and protect your lower back.',
        cons: 'Stop if you feel your back arching; keep your stomach pushed "down" towards the floor.'
      }
    },
    mediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/40/Exercise_Abdominal_Pushes.png',
    safetyWarning: 'Stop if sharp pain occurs in the spine/lower back.',
    source: 'BruceBlaus, CC BY-SA 4.0'
  },
  {
    id: 'buttocks-stretch',
    muscleGroup: 'Lower Back',
    name: 'Buttocks Stretch',
    variation: 'Gluteal Mobilization',
    primaryRisk: 'Overstretching gluteal tendons.',
    mitigationStrategy: 'Use gradual tension; pull only until a mild stretch is felt.',
    analysis: {
      professional: {
        pros: 'Promotes neural sliding and reduces tension in the piriformis and gluteal complex; improves hip internal rotation.',
        cons: 'Risk of provocative tendon loading if stretched aggressively in acute inflammatory phases.'
      },
      individual: {
        pros: 'Great for loosening up tight hips and relieving that "stiff" feeling in your lower back.',
        cons: 'Don\'t pull too hard; it should feel like a gentle "pull," never sharp or painful.'
      }
    },
    mediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/e4/Exercise_Buttocks_Stretch.png',
    safetyWarning: 'Avoid if you have had a recent hip replacement without clearance.',
    source: 'BruceBlaus, CC BY-SA 4.0'
  },
  {
    id: 'lower-trunk-rotation',
    muscleGroup: 'Lower Back',
    name: 'Lower Trunk Rotation',
    variation: 'Spinal Mobility',
    primaryRisk: 'Spinal torsion strain.',
    mitigationStrategy: 'Keep shoulders flat on the floor; move knees slowly in a small arc.',
    analysis: {
      professional: {
        pros: 'Facilitates segmental spinal mobility and rotation in the lumbar/thoracic transition; improves oblique extensibility.',
        cons: 'Can provoke discogenic symptoms if performed with excessive velocity or in presence of disc herniation.'
      },
      individual: {
        pros: 'A relaxing way to "reset" your spine and improve how easily your back twists.',
        cons: 'Keep your shoulders glued to the ground; only move your legs as far as is comfortable.'
      }
    },
    mediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/90/Exercise_Lower_Trunk_Rotation.png',
    safetyWarning: 'Gentle movement only; do not force the range of motion.',
    source: 'BruceBlaus, CC BY-SA 4.0'
  },
  {
    id: 'press-up-cobra',
    muscleGroup: 'Lower Back',
    name: 'Press Up (Cobra)',
    variation: 'Lumbar Extension',
    primaryRisk: 'Compression of lumbar vertebrae.',
    mitigationStrategy: 'Lift using arms only; keep hips in contact with the floor.',
    analysis: {
      professional: {
        pros: 'Utilizes the McKenzie Method for centralization of disc-related symptoms; promotes lumbar extension range.',
        cons: 'Strictly contraindicated in cases of spondylolisthesis or severe spinal stenosis (extension intolerance).'
      },
      individual: {
        pros: 'Helps counter the effects of sitting all day by stretching out the front of your body.',
        cons: 'Stop immediately if you feel pain "shooting" down your legs or into your feet.'
      }
    },
    mediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Exercise_Press_Up.png',
    safetyWarning: 'If pain radiates down the legs (sciatica), stop immediately.',
    source: 'BruceBlaus, CC BY-SA 4.0'
  },
  {
    id: 'bird-dog',
    muscleGroup: 'Lower Back',
    name: 'Bird Dog',
    variation: 'Core Stabilization',
    primaryRisk: 'Lumbar hyperextension',
    mitigationStrategy: 'Focus on maintaining a neutral spine. Do not lift the arm and leg too high.',
    analysis: {
      professional: {
        pros: 'Excellent for promoting spinal stability and cross-body coordination.',
        cons: 'Requires focus to maintain a neutral spine throughout the movement.'
      },
      individual: {
        pros: 'A very safe and effective way to strengthen your back and core.',
        cons: 'Move slowly and focus on your balance.'
      }
    }
  },
  {
    id: 'pendulum-swings-pt',
    muscleGroup: 'Shoulders',
    name: 'Pendulum Swings',
    variation: 'Passive Mobilization',
    primaryRisk: 'Shoulder impingement.',
    mitigationStrategy: 'Lean on a sturdy surface; let gravity create the motion, not muscles.',
    analysis: {
      professional: {
        pros: 'Provides passive distraction and mobilization of the glenohumeral joint; reduces capsular adhesions.',
        cons: 'Ineffective if the patient uses active muscle contraction rather than passive gravitational oscillation.'
      },
      individual: {
        pros: 'A very gentle way to get your shoulder "greased" and moving again after an injury.',
        cons: 'Don\'t use your muscles to move your arm; stay relaxed and just let it swing like a clock pendulum.'
      }
    },
    mediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/47/Exercise_Pendulum_Swings.png',
    safetyWarning: 'Avoid adding weights until your range of motion is pain-free.',
    source: 'BruceBlaus, CC BY-SA 4.0'
  },
  {
    id: 'shoulder-rotation-outer',
    muscleGroup: 'Shoulders',
    name: 'Shoulder Rotation (Outer)',
    variation: 'Rotator Cuff Rehab',
    primaryRisk: 'Rotator cuff tendon strain.',
    mitigationStrategy: 'Place a small towel roll under the arm for better joint alignment.',
    analysis: {
      professional: {
        pros: 'Isolates the infraspinatus and teres minor; critical for glenohumeral stability and overhead health.',
        cons: 'Risk of compensation via scapular retraction if humeral rotation is limited or load is excessive.'
      },
      individual: {
        pros: 'Builds the small muscles that protect your shoulder joint from popping or clicking.',
        cons: 'Use very light weight; even a soup can is enough to start strengthening these small stabilizers.'
      }
    },
    mediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Exercise_Shoulder_Rotation_Outer.png',
    safetyWarning: 'Keep movements slow and controlled to avoid joint clicking.',
    source: 'BruceBlaus, CC BY-SA 4.0'
  },
  {
    id: 'supine-punches',
    muscleGroup: 'Shoulders',
    name: 'Supine Punches',
    variation: 'Scapular Protraction',
    primaryRisk: 'Joint instability (Scapular winging).',
    mitigationStrategy: 'Keep elbows straight but not locked; lift only 1-2 inches.',
    analysis: {
      professional: {
        pros: 'Direct recruitment of the serratus anterior; improves scapular upward rotation and wall-tracking stability.',
        cons: 'Risk of humeral head anterior glide if protraction is coupled with excessive internal rotation.'
      },
      individual: {
        pros: 'Helps fix "winged" shoulder blades and improves how well you can push things.',
        cons: 'The move is tiny—just an inch or two! Focus on pushing your whole arm toward the ceiling.'
      }
    },
    mediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/42/Exercise_Supine_Punches.png',
    safetyWarning: 'Focus on the shoulder blade movement, not just the arm.',
    source: 'BruceBlaus, CC BY-SA 4.0'
  },
  {
    id: 'chair-squat-knee',
    muscleGroup: 'Knees',
    name: 'Chair Squat',
    variation: 'Functional Strength',
    primaryRisk: 'Knee shear force (Patellofemoral stress).',
    mitigationStrategy: 'Ensure knees stay behind the line of the toes; use a sturdy chair.',
    analysis: {
      professional: {
        pros: 'Functional closed-kinetic chain exercise for quadriceps eccentrics; lower patellofemoral torque than free squats.',
        cons: 'Increases tibiofemoral compression if the descent is uncontrolled (flopping into the chair).'
      },
      individual: {
        pros: 'A safe way to build leg strength that directly helps with sitting and standing in daily life.',
        cons: 'Don\'t "plop" down; stay in control the whole way until your butt touches the seat.'
      }
    },
    mediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/88/Exercise_Chair_Squat.png',
    safetyWarning: 'Make sure the chair is against a wall so it cannot slide.',
    source: 'BruceBlaus, CC BY-SA 4.0'
  },
  {
    id: 'straight-leg-raises-knee',
    muscleGroup: 'Knees',
    name: 'Straight Leg Raises',
    variation: 'Quad Activation',
    primaryRisk: 'Lower back strain (if core is weak).',
    mitigationStrategy: 'Keep the non-working knee bent to stabilize the pelvis.',
    analysis: {
      professional: {
        pros: 'Open-kinetic chain quadriceps isolation without patellofemoral compression; safe for post-op ACL/Meniscus.',
        cons: 'Increases lumbar shear if the core cannot resist the lever arm moment of the straight leg.'
      },
      individual: {
        pros: 'Strengthens your knee joint without putting any heavy weight or pressure on the joint itself.',
        cons: 'Don\'t let your back lift up; keep it flat against the floor so you only use your leg muscles.'
      }
    },
    mediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/46/Exercise_Straight_Leg_Raises.png',
    safetyWarning: 'Do not let your lower back arch off the floor during the lift.',
    source: 'BruceBlaus, CC BY-SA 4.0'
  },
  {
    id: 'terminal-knee-extension',
    muscleGroup: 'Knees',
    name: 'Terminal Knee Extension',
    variation: 'VMO Isolate',
    primaryRisk: 'Hyperextension of the knee joint.',
    mitigationStrategy: 'Squeeze the quadriceps to straighten the knee; do not lock forcefully.',
    analysis: {
      professional: {
        pros: 'Biased recruitment of the vastus medialis obliquus (VMO) at terminal range; improves patellar tracking.',
        cons: 'Risk of posterior capsule strain or "snapping knee" if locked out too forcefully against heavy resistance.'
      },
      individual: {
        pros: 'The best way to "lock in" your knee stability and keep your kneecap tracking smoothly.',
        cons: 'Slow down! It\'s not about speed; focus on the squeeze at the very end of the move.'
      }
    },
    mediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Exercise_Terminal_Knee_Extension.png',
    safetyWarning: 'Perform the move slowly to maintain eccentric control.',
    source: 'BruceBlaus, CC BY-SA 4.0'
  }
];

export function generateRoutine(focusGroup: 'Chest' | 'Back' | 'Quads' | 'Hamstrings' | 'Glutes' | 'Calves' | 'Shoulders' | 'Biceps' | 'Triceps' | 'Forearms' | 'Core' | 'Full Body' | 'Lower Back' | 'Knees'): Exercise[] {
  if (!focusGroup) return [];
  const focusExercises = exercises.filter(ex => ex.muscleGroup === focusGroup);
  if (focusExercises.length === 0) return [];

  // Create a structured routine: 1 compound, up to 3 accessories, 1 stability
  const primaryCompound = focusExercises[0];
  const accessories = focusExercises.slice(1, 4); 

  const routine: Exercise[] = [primaryCompound, ...accessories];

  // Fill with a stability exercise if we have space
  if (routine.length < 5) {
    const stabilityPool = ['Core', 'Lower Back', 'Full Body'].includes(focusGroup)
      ? exercises.filter(ex => ex.muscleGroup === 'Full Body')
      : exercises.filter(ex => ex.muscleGroup === 'Core');

    if (stabilityPool.length > 0) {
      // Avoid adding an exercise already in the routine
      const coreStability = stabilityPool.find(se => !routine.some(re => re.id === se.id)) || stabilityPool[0];
      routine.push(coreStability);
    }
  }

  return routine;
}
