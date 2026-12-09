/* NeonGuide — Rocket League Controller Data (60 Controller Mechanics & Skills) */
window.RL_DATA = {
  bindFields: [
    { key: 'jump', label: 'Jump / Dodge', required: true },
    { key: 'boost', label: 'Boost', required: true },
    { key: 'powerslide', label: 'Powerslide', required: true },
    { key: 'darLeft', label: 'Air Roll Left', required: true },
    { key: 'darRight', label: 'Air Roll Right', required: false },
    { key: 'freeRoll', label: 'Free Air Roll', required: true },
    { key: 'ballCam', label: 'Ball Cam', required: true },
    { key: 'drive', label: 'Drive Forward', required: true },
    { key: 'reverse', label: 'Brake / Reverse', required: true },
    { key: 'rearView', label: 'Rear View', required: false },
    { key: 'resetShot', label: 'Reset Shot', required: false },
    { key: 'passBall', label: 'Freeplay Pass', required: false },
    { key: 'popBall', label: 'Freeplay Pop / Dribble', required: false }
  ],

  buttonOptions: {
    ps: ['✕', '○', '□', '△', 'L1', 'R1', 'L2', 'R2', 'L3', 'R3', 'D-Up', 'D-Down', 'D-Left', 'D-Right', 'Touchpad', 'Options', 'Unbound'],
    xbox: ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'LS', 'RS', 'D-Up', 'D-Down', 'D-Left', 'D-Right', 'View', 'Menu', 'Unbound']
  },

  presets: {
    ps: {
      proStandard: {
        name: 'Pro Standard (PS)',
        binds: {
          jump: '✕', boost: 'R1', powerslide: 'L1', darLeft: '□',
          darRight: '○', freeRoll: 'L1', ballCam: '△', drive: 'R2', reverse: 'L2',
          rearView: 'R3', resetShot: 'Touchpad', passBall: 'D-Down', popBall: 'D-Up'
        }
      },
      zenStyle: {
        name: 'Classic ○ Boost (PS)',
        binds: {
          jump: '✕', boost: '○', powerslide: 'L1', darLeft: 'L2',
          darRight: '□', freeRoll: 'L1', ballCam: '△', drive: 'R2', reverse: 'L2',
          rearView: 'R3', resetShot: 'R1', passBall: 'D-Down', popBall: 'D-Up'
        }
      }
    },
    xbox: {
      proStandard: {
        name: 'Pro Standard (Xbox)',
        binds: {
          jump: 'A', boost: 'RB', powerslide: 'LB', darLeft: 'X',
          darRight: 'B', freeRoll: 'LB', ballCam: 'Y', drive: 'RT', reverse: 'LT',
          rearView: 'RS', resetShot: 'View', passBall: 'D-Down', popBall: 'D-Up'
        }
      },
      zenStyle: {
        name: 'Classic B Boost (Xbox)',
        binds: {
          jump: 'A', boost: 'B', powerslide: 'LB', darLeft: 'LT',
          darRight: 'X', freeRoll: 'LB', ballCam: 'Y', drive: 'RT', reverse: 'LT',
          rearView: 'RS', resetShot: 'RB', passBall: 'D-Down', popBall: 'D-Up'
        }
      }
    }
  },

  categories: [
    'All',
    'Aerials',
    'Ground & Speed',
    'Air Roll (DAR)',
    'Flicks & Dribbles',
    'Wall & Ceiling',
    'Advanced Mechs',
    'Shooting & Touches',
    'Defense & Recovery'
  ],

  skills: [
    // ==================== AERIALS (7) ====================
    {
      id: 'fast-aerial',
      title: 'Fast Aerial (Zero-Backflip Launch)',
      category: 'Aerials',
      difficulty: 'beginner',
      packId: 'ultimate-warmup',
      combo: ['L3 Down + {{jump}} + {{boost}}', 'L3 Neutral', 'Tap {{jump}} 2nd'],
      complex: {
        concept: 'Beating opponents to high balls wins games. A Fast Aerial combines a held first jump, instant boost, and a neutral-stick second jump to climb 40% faster without accidentally backflipping.',
        steps: [
          'Drive forward with {{drive}} and start pulling Left Stick BACK (6 o’clock) slightly BEFORE pressing {{jump}}.',
          'Hold {{jump}} (~0.2s) and {{boost}} together so your nose lifts immediately on takeoff.',
          'CRITICAL: Fully release the L3 Neutral for a split second.',
          'Tap {{jump}} a second time while STILL holding {{boost}}, then steer cleanly into the ball.'
        ],
        mistake: 'Pressing the second {{jump}} while still pulling back on the stick—causing an instant backflip stall.',
        tip: 'Raise Dodge Deadzone to 0.65–0.80 if you backflip often while building muscle memory.'
      },
      adhd: {
        steps: ['L3 Down + hold {{jump}} + hold {{boost}}.', 'Set L3 Neutral completely (neutral).', 'Tap {{jump}} 2nd time while STILL boosting.', 'Aim nose at the ball.'],
        doLine: 'Always set L3 Neutral before Jump #2.',
        dontLine: 'Never hold L3 Down on the 2nd jump.',
        drill: '15 high clears in The Ultimate Warm Up pack.'
      }
    },
    {
      id: 'single-jump-keep-flip',
      title: 'Single-Jump Low Aerial (Keep Your Flip)',
      category: 'Aerials',
      difficulty: 'beginner',
      packId: 'ultimate-warmup',
      combo: ['Hold {{jump}} 0.2s', 'Tilt + {{boost}}', 'Reach Ball <1.25s', 'Power Flip {{jump}}'],
      complex: {
        concept: 'You keep your second dodge for ~1.25 seconds after releasing your first jump. For mid-height balls, using a single jump lets you smash the ball with a booming dodge at impact instead of a weak floaty touch.',
        steps: [
          'Hold {{jump}} for ~0.2s for maximum single-jump lift while tilting your nose back.',
          'Immediately hold {{boost}} to accelerate straight into the ball’s flight line.',
          'Arrive within 1.2 seconds and dodge forward or diagonally with {{jump}} through the center of the ball.',
          'Rotate slightly with {{freeRoll}} or {{darLeft}} before flipping so your front bumper corner hits hardest.'
        ],
        mistake: 'Automatically double-jumping for medium-height balls and wasting your flip on an easy open net.',
        tip: 'Rule: Below crossbar height = Single-Jump Aerial (keep flip). Above crossbar = Fast Aerial.'
      },
      adhd: {
        steps: ['Hold first {{jump}} slightly longer for max height.', 'Fly straight to ball with {{boost}}.', 'Arrive within 1.2s.', 'Smash through with your saved {{jump}} flip.'],
        doLine: 'Save your flip on every ball below crossbar height.',
        dontLine: 'Don’t double-jump on low balls.',
        drill: 'Hit 10 single-jump power aerials in Ultimate Warm Up.'
      }
    },
    {
      id: 'wall-air-dribble',
      title: 'Wall-to-Air Dribble (Clean First Touch)',
      category: 'Aerials',
      difficulty: 'intermediate',
      packId: 'wall-airdribble',
      combo: ['Match Speed', 'Tap {{reverse}}', 'Pop + {{jump}}', '{{darLeft}} + Feather {{boost}}'],
      complex: {
        concept: '90% of an Air Dribble is the wall setup. Matching the ball’s exact speed before contact and releasing boost on the first mid-air touch glues the ball softly to your nose.',
        steps: [
          'Roll the ball up the side wall with {{drive}}, leaving a tiny 1-car-length gap before the curve.',
          'Just before hitting the ball on the flat wall, release {{drive}} or light-tap {{reverse}} to match its speed—NO boost on contact.',
          'Pop the ball toward net, wait 0.1s, press {{jump}} off the wall, and level upright with {{darLeft}} / {{freeRoll}}.',
          'Release {{boost}} at the exact frame of your first aerial touch under the ball’s bottom-third, then feather {{boost}} to carry it.'
        ],
        mistake: 'Holding {{boost}} during the first air touch—knocking the ball out of reach.',
        tip: 'Keep {{ballCam}} ON and glue your nose just under the ball’s equator.'
      },
      adhd: {
        steps: ['Roll ball up wall — match speed (NO boost on hit).', 'Pop cleanly → quick {{jump}} off wall.', 'Roll upright with {{darLeft}} / {{freeRoll}}.', 'Release {{boost}} on 1st air touch, then feather under ball.'],
        doLine: 'Soft first touch = ball glues to your bumper.',
        dontLine: 'Never boost INTO the ball on the first touch.',
        drill: '10 mins in Wall to Air Dribble (5A65-4073-F310-5495).'
      }
    },
    {
      id: 'ground-air-dribble',
      title: 'Ground-to-Air Dribble (Pop & Carry)',
      category: 'Aerials',
      difficulty: 'advanced',
      packId: 'freeplay',
      combo: ['Bounce / Pop Ball', 'Fast {{jump}} + {{boost}}', 'Soft Catch Nose', 'Feather {{boost}}'],
      complex: {
        concept: 'Launching an air dribble straight off the midfield turf catches defenders completely off-guard because they expect a ground flick or power shot.',
        steps: [
          'Pop the ball softly upward using a controlled hood bounce (or drive into a rolling ball right after it bounces—no flip).',
          'Immediately jump with {{jump}} (single or quick double-jump) and tilt nose up to ~60° with {{boost}}.',
          'Ease off {{boost}} for a split second as your nose meets the bottom-back third of the ball.',
          'Feather {{boost}} smoothly underneath to lift the ball over the challenging defender into top net.'
        ],
        mistake: 'Popping the ball too far forward horizontally so you have to chase it flat instead of getting underneath it.',
        tip: 'Start with a gentle bounce dribble—hitting right after a bounce gives ideal upward pop.'
      },
      adhd: {
        steps: ['Pop ball up softly off the ground (no flip).', 'Instant {{jump}} + pull L3 Down to 60° with {{boost}}.', 'Release {{boost}} on first soft touch underneath.', 'Feather {{boost}} over the defender.'],
        doLine: 'Pop UP, not far forward.',
        dontLine: 'Don’t smash it horizontally away from yourself.',
        drill: 'Practice 10 ground-to-air pops in Freeplay.'
      }
    },
    {
      id: 'backboard-double-tap',
      title: 'Backboard Double Tap (Read & Rebound)',
      category: 'Aerials',
      difficulty: 'advanced',
      packId: 'wall-airdribble',
      combo: ['Pop High Above Net', 'Stay Airborne', 'Read Bounce Angle', '{{darLeft}} + {{boost}} Dunk'],
      complex: {
        concept: 'Purposefully hitting the ball off the opponent’s backboard above the crossbar pulls defenders out of position while you stay airborne to slam the rebound down into the open net.',
        steps: [
          'On your first aerial touch, strike the ball firmly toward the backboard just ABOVE the crossbar—not too hard or it booms back to midfield.',
          'Immediately ease off {{boost}} right after your first touch so you don’t fly past the rebound zone.',
          'Use {{darLeft}} / {{freeRoll}} to orient your nose cleanly toward where the ball will bounce off the wall.',
          'Feather {{boost}} into the rebounding ball (or use a saved flip) to dunk it downward past the goalkeeper.'
        ],
        mistake: 'Holding {{boost}} nonstop after the first touch and slamming straight into the backboard ahead of the ball.',
        tip: 'Pause boosting for 0.3s right after Touch #1—creating air-gap space makes every read 5x easier.'
      },
      adhd: {
        steps: ['Hit ball firmly off backboard just ABOVE crossbar.', 'STOP boosting briefly right after Touch #1.', 'Read bounce angle + align nose with {{darLeft}}.', 'Boost down through the rebound into net.'],
        doLine: 'Create space after Touch #1 by letting off Boost.',
        dontLine: 'Don’t boost straight into the wall behind the ball.',
        drill: 'Drill 10 backboard double taps off Wall to Air Dribble.'
      }
    },
    {
      id: 'mid-air-redirect',
      title: 'Mid-Air Redirect & Passing Tip',
      category: 'Aerials',
      difficulty: 'intermediate',
      packId: 'ultimate-warmup',
      combo: ['Position Downfield', 'Fast Aerial Up', 'Angle Roof/Nose {{freeRoll}}', 'Glance Into Net'],
      complex: {
        concept: 'When a teammate booms a clear downfield, flying slightly ahead of the ball’s flight line and angling your hood lets you deflect it sharply into the top corner with zero reaction time for the goalie.',
        steps: [
          'Push upfield off-ball when your teammate has space to clear, keeping {{ballCam}} ON.',
          'Fast aerial early with {{jump}} + {{boost}} into the ball’s projected path.',
          'Use {{freeRoll}} or {{darLeft}} to tilt your hood/front corner toward the goal—think of your car like a pool cue.',
          'If you arrived with a single jump, dodge lightly with {{jump}} on contact for extra speed.'
        ],
        mistake: 'Driving underneath the pass and trying to chase it from behind instead of cutting across its flight line.',
        tip: 'You don’t need a hard hit—the ball already has speed; a tiny angle change scores top bins.'
      },
      adhd: {
        steps: ['Stay downfield with {{ballCam}} ON.', 'Fast aerial into the pass line early.', 'Angle your hood toward net with {{freeRoll}}.', 'Glance the ball lightly — let its own speed score.'],
        doLine: 'Angle your car like a backboard toward the corner.',
        dontLine: 'Don’t over-hit and slam it off the side wall.',
        drill: 'Practice redirect shots in The Ultimate Warm Up.'
      }
    },
    {
      id: 'aerial-boost-feather',
      title: 'Boost-Feathering Aerial Hover Control',
      category: 'Aerials',
      difficulty: 'beginner',
      packId: 'freeplay',
      combo: ['{{jump}} Up', 'Nose 75° Up', 'Tap-Tap {{boost}}', 'Hold Altitude'],
      complex: {
        concept: 'Beginners hold Boost 100% down in the air and overshoot every ball. Feathering (rapid short taps of boost) lets you hover, adjust speed mid-flight, and conserve 30–50 boost per aerial.',
        steps: [
          'In Freeplay, jump and tilt your nose straight up (~75–85°).',
          'Tap {{boost}} in rhythmic short bursts to keep your car hovering at crossbar height without touching the ceiling or floor.',
          'Fly slowly from one crossbar to the opposite crossbar while keeping exact altitude.',
          'Practice hovering nose-facing-you (upside-down) using {{freeRoll}} to eliminate inverted blackout moments.'
        ],
        mistake: 'Holding {{boost}} non-stop and blasting past the ball at 100 mph with zero control.',
        tip: '5 minutes of crossbar-to-crossbar feathering unlocks aerial car control faster than anything else.'
      },
      adhd: {
        steps: ['Jump & pull L3 Down to 80° in Freeplay.', 'Tap-tap {{boost}} (never hold solid).', 'Fly smoothly from crossbar to crossbar.', 'Repeat flying upside-down for inverted control.'],
        doLine: 'Feather Boost in short taps to control speed.',
        dontLine: 'Don’t hold Boost 100% down during slow reads.',
        drill: 'Fly 4 clean laps around Freeplay crossbars.'
      }
    },

    // ==================== GROUND & SPEED (8) ====================
    {
      id: 'wave-dash',
      title: 'Wave Dash & Wall-to-Ground Dash',
      category: 'Ground & Speed',
      difficulty: 'intermediate',
      packId: 'freeplay',
      combo: ['Short {{jump}}', 'L3 Down (Nose Up)', 'Rear Wheels Touch', 'L3 Up + {{jump}}'],
      complex: {
        concept: 'Wave dashing converts an aerial flip instantly into ground speed when you have zero boost—especially coming off the sidewall.',
        steps: [
          'Tap {{jump}} lightly (or jump off the sidewall and level flat with {{freeRoll}}).',
          'Just before landing, pull L3 Down to tilt nose up (~15–20°) so your REAR wheels touch the turf first.',
          'The millisecond your rear wheels touch, push Left L3 Up and press {{jump}}.',
          'Hold {{powerslide}} briefly if dashing diagonally/sideways so you keep 100% of momentum.'
        ],
        mistake: 'Pressing {{jump}} before your rear wheels actually touch the turf (causes a normal front-flip).',
        tip: 'Wall-to-ground wave dashes save ~30 boost every single rotation.'
      },
      adhd: {
        steps: ['Tiny {{jump}} (or drop off wall).', 'L3 Down (nose up) so rear wheels kiss turf first.', 'Rear wheels touch → L3 Up + {{jump}}.', 'Tap {{powerslide}} if angled sideways.'],
        doLine: 'Wait for rear wheels to touch, THEN flip forward.',
        dontLine: 'Don’t press Jump while still floating in air.',
        drill: 'Do 15 wall-to-ground wave dashes in Freeplay.'
      }
    },
    {
      id: 'speedflip',
      title: 'Speedflip (Kickoff & Supersonic Meta)',
      category: 'Ground & Speed',
      difficulty: 'advanced',
      packId: 'musty-speedflip',
      combo: ['Hold {{boost}}', 'L3 11:00 + {{jump}} x2', 'L3 6:00 Cancel', '{{darLeft}} + {{powerslide}}'],
      complex: {
        concept: 'The fastest way to hit supersonic speed in Rocket League because your thruster points backward the entire flip, letting you hold {{boost}} 100% of the time.',
        steps: [
          'Hold {{drive}} + {{boost}} nonstop. Turn slightly RIGHT for a split second to line up straight.',
          'Aim L3 11:00 (~30° left of UP, NOT 9 o’clock) and double-tap {{jump}} quickly.',
          'WITHIN 50ms, slam the Left Stick straight DOWN to 6 o’clock and HOLD it there to cancel forward pitch.',
          'Hold {{darLeft}} near the end to flatten wheels and tap {{powerslide}} on touchdown to land laser-straight.'
        ],
        mistake: 'Flipping purely sideways (9 o’clock), canceling too slowly, or letting go of {{boost}} mid-flip.',
        tip: 'On Musty’s pack, wait 0.5s after spawning so your wheels settle before pressing {{drive}}'
      },
      adhd: {
        steps: ['Hold {{boost}} + {{drive}} the ENTIRE time.', 'Tiny turn right → L3 11:00 + fast double {{jump}}.', 'Immediately slam L3 Down (6:00) and hold.', 'Hold {{darLeft}} + {{powerslide}} to land straight.'],
        doLine: 'Flip at 11 o’clock and cancel within 50ms.',
        dontLine: 'Never release Boost or flip at 9 o’clock.',
        drill: 'Touch the ball 5x in Musty Speedflip (A503-264C-A7EB-D282).'
      }
    },
    {
      id: 'diagonal-flip-speed',
      title: 'Diagonal Flip Boostless Supersonic',
      category: 'Ground & Speed',
      difficulty: 'beginner',
      packId: 'freeplay',
      combo: ['{{drive}} Forward', 'L3 10:30 / L3 1:30', 'Double {{jump}}', '2 Flips = Supersonic'],
      complex: {
        concept: 'Before you master Speedflips, diagonal flips are faster than front flips because they combine forward AND sideways dodge velocity—getting you supersonic in just 2 flips with 0 boost.',
        steps: [
          'Hold {{drive}} forward to build base rolling speed.',
          'Turn car slightly away from your flip side, aim stick to 10:30 or 1:30, and double-tap {{jump}}.',
          'Never flip once you already see supersonic purple/pink trails—you are already at max speed and flipping only locks you out of turning.',
          'Use two clean diagonal flips while collecting small boost pads on rotation.'
        ],
        mistake: 'Flipping repeatedly after already hitting supersonic speed—making you completely unable to turn if play changes.',
        tip: 'Once supersonic, holding {{drive}} straight keeps you supersonic forever with ZERO boost.'
      },
      adhd: {
        steps: ['Drive straight with {{drive}}.', 'Aim L3 10:30 or L3 1:30 + double {{jump}}.', 'Repeat once → instant supersonic with 0 boost.', 'STOP flipping once supersonic trails appear'],
        doLine: 'Stop flipping as soon as you hit supersonic.',
        dontLine: 'Don’t blindly flip downfield when already at max speed.',
        drill: 'Cross Freeplay diagonally boostless in 2 flips.'
      }
    },
    {
      id: 'chain-wave-dash',
      title: 'Chain Wave Dash (Multi-Dash Acceleration)',
      category: 'Ground & Speed',
      difficulty: 'advanced',
      packId: 'freeplay',
      combo: ['Wave Dash 1', 'Hold {{powerslide}}', 'Tilt Side → Jump', 'Wave Dash 2'],
      complex: {
        concept: 'Chaining two or three side/diagonal wave dashes together launches you from standstill to supersonic instantly while leaving your opponent guessing your direction.',
        steps: [
          'Perform your first forward or slight-diagonal wave dash with {{jump}} while holding {{powerslide}}.',
          'The instant your first wave dash finishes, hold {{powerslide}} + tilt slightly onto 2 wheels and micro-tap {{jump}}.',
          'Immediately tilt the opposite wheels down and wave-dash again with Stick + {{jump}}.',
          'Release {{powerslide}} once pointing straight to lock in supersonic speed.'
        ],
        mistake: 'Releasing {{powerslide}} between dashes, which kills your slide momentum and snaps your car straight.',
        tip: 'Keep your thumb/finger steady on {{powerslide}} throughout the entire chain.'
      },
      adhd: {
        steps: ['Hit Wave Dash #1 while holding {{powerslide}}.', 'Keep {{powerslide}} held → tiny hop {{jump}}.', 'Tilt nose/side → instant Wave Dash #2.', 'Release {{powerslide}} straight to rocket forward.'],
        doLine: 'Keep Powerslide held smoothly through the chain.',
        dontLine: 'Don’t hold Jump too long (keep hops razor-low).',
        drill: 'Chain 3 dashes across Freeplay midfield.'
      }
    },
    {
      id: 'zap-dash',
      title: 'Zap Dash (Nose-Pop Recovery Dash)',
      category: 'Ground & Speed',
      difficulty: 'advanced',
      packId: 'freeplay',
      combo: ['L3 Up + {{jump}} x2', 'Land Nose-First', 'Front Wheels Pop', 'L3 Up + {{jump}}'],
      complex: {
        concept: 'When your car lands nose-first from a flip or bump, your front suspension bounces upward briefly while your rear wheels are still planted—giving you a free instant forward wave dash right out of a flip.',
        steps: [
          'Do a quick front-flip (or slight diagonal flip) with {{jump}} while driving.',
          'Time your landing so your FRONT wheels hit the ground a split-second before your rear wheels.',
          'Watch your hood spring slightly up off the bounce—tap {{jump}} once to pop cleanly, then IMMEDIATELY push L3 Up + {{jump}} to wave-dash.',
          'You jump straight from flip-end to full supersonic with zero boost spent.'
        ],
        mistake: 'Pressing jump too late after all 4 wheels have settled flat on the floor.',
        tip: 'Watch your car’s front bumper bounce—that upward spring is your cue.'
      },
      adhd: {
        steps: ['Front-flip with {{jump}} landing slightly nose-first.', 'Front wheels bounce nose upward.', 'Instant double-beat: micro {{jump}} → Forward + {{jump}}.', 'Instant zero-boost supersonic boost'],
        doLine: 'Trigger the dash on the exact nose-bounce frame.',
        dontLine: 'Don’t wait until all 4 wheels flatten out.',
        drill: 'Practice 10 Zap Dashes straight down Freeplay.'
      }
    },
    {
      id: 'wall-dash',
      title: 'Wall Dash (Supersonic Along Sidewall)',
      category: 'Ground & Speed',
      difficulty: 'advanced',
      packId: 'freeplay',
      combo: ['Drive Along Wall', 'Steer Slightly Down/Up', 'Rapid Double {{jump}}', 'Chain x3'],
      complex: {
        concept: 'Rapidly jumping off the sidewall and instantly dodging diagonally BACK into the wall gives you effortless supersonic speed on the wall with 0 boost—a pro staple for fast clears and recoveries.',
        steps: [
          'Drive smoothly along the flat sidewall holding {{drive}}.',
          'Steer slightly toward the ceiling (or slightly downward) and tap {{jump}} very lightly so you barely leave the wall.',
          'Instantly push the Left Stick diagonally TOWARD the wall + forward and press {{jump}} a second time.',
          'Your dodge slams your wheels straight back onto the wall at huge speed—chain 2–3 in a row to reach supersonic.'
        ],
        mistake: 'Holding the first {{jump}} too long—launching yourself 10 feet out into midfield instead of staying glued to the wall.',
        tip: 'Make the two {{jump}} presses almost as fast as a double-click.'
      },
      adhd: {
        steps: ['Drive straight along the sidewall.', 'Razor-fast double tap {{jump}} while tilting stick INTO the wall + forward.', 'Wheels snap right back onto wall at huge speed.', 'Chain 2x for boostless supersonic.'],
        doLine: 'Ultra-fast double tap so you stay glued to the wall.',
        dontLine: 'Never hold the first Jump button down.',
        drill: 'Wall-dash from corner to corner in Freeplay.'
      }
    },
    {
      id: 'curve-dash',
      title: 'Curve Dash (Wall-Curve Acceleration)',
      category: 'Ground & Speed',
      difficulty: 'intermediate',
      packId: 'freeplay',
      combo: ['Drive Down Wall', 'Hit Curve Seam', 'Light {{jump}}', 'Forward Wave Dash'],
      complex: {
        concept: 'Driving down the side wall onto the curved transition lets you micro-jump right on the bend and immediately wave-dash onto the flat turf—gaining huge speed without using a single drop of boost.',
        steps: [
          'Drive downward off the flat side wall toward the floor curve with {{drive}}.',
          'Right as your front wheels enter the curved wall-to-floor seam, tap {{jump}} lightly.',
          'Because the floor curves upward to meet you, your wheels are almost instantly flush with the flat ground.',
          'Push Left L3 Up and press {{jump}} to wave-dash out onto the pitch.'
        ],
        mistake: 'Jumping too high up on the flat vertical wall (you fall too slowly instead of dashing straight out of the curve).',
        tip: 'Much faster and safer than jumping high off the wall.'
      },
      adhd: {
        steps: ['Drive down the wall into the floor curve.', 'Light tap {{jump}} right on the curve seam.', 'Instantly L3 Up + {{jump}} onto turf.', 'Rocket across midfield with 0 boost.'],
        doLine: 'Jump right on the curved ramp transition.',
        dontLine: 'Don’t jump early high up on the flat wall.',
        drill: 'Hit 10 clean curve dashes in Freeplay.'
      }
    },
    {
      id: 'small-pad-pathing',
      title: 'Small-Pad Pathing (Stay In The Play)',
      category: 'Ground & Speed',
      difficulty: 'beginner',
      packId: 'freeplay',
      combo: ['Skip Far 100s', 'Drive Pad Lanes', 'Grab 3–4 Smalls', 'Keep {{ballCam}} ON'],
      complex: {
        concept: 'Leaving the play to drive all the way to a corner 100-boost orb gives opponents free goals. Memorizing the central small-pad lanes gives you 36–60 boost in 2 seconds while staying right in the action.',
        steps: [
          'Learn the two main small-pad highways: the straight center spine and the horseshoe curve in front of each net.',
          'Keep {{ballCam}} ON and glance briefly with {{ballCam}} OFF for 0.3s only to confirm a lane if needed.',
          'Pick up 3–4 small pads (36–48 boost = plenty for any aerial or save) while rotating backpost.',
          'Only grab a big 100 orb when it is directly on your path or you are starving the opponent.'
        ],
        mistake: 'Driving all the way back to your own corner boost while your teammate is in a 1v2.',
        tip: '36 boost (3 small pads) is enough to reach the ceiling or save any shot on net.'
      },
      adhd: {
        steps: ['Stop chasing far corner 100 orbs', 'Drive central small-pad lanes with {{ballCam}} ON.', '3 small pads = 36 boost (enough for ANY save).', 'Stay tight in the play.'],
        doLine: 'Chain 3–4 small pads along your rotation line.',
        dontLine: 'Never abandon midfield for a far corner 100.',
        drill: 'Play 1 full match trying to grab ONLY small pads.'
      }
    },

    // ==================== AIR ROLL (DAR) (7) ====================
    {
      id: 'dar-control',
      title: 'Directional Air Roll (DAR) Micro-Control',
      category: 'Air Roll (DAR)',
      difficulty: 'advanced',
      packId: 'rings',
      combo: ['Hold {{darLeft}}', 'L3 Neutral Default', 'Micro Tap On Roof', 'Feather {{boost}}'],
      complex: {
        concept: 'Continuous Directional Air Roll stops mid-air ball recoil and enables smooth 3D curving. The secret is keeping the stick NEUTRAL by default and making micro-inputs only when your car’s roof faces you.',
        steps: [
          'Pick ONE main DAR bind (e.g., {{darLeft}}) and hold it continuously during aerial practice.',
          'Leave the L3 Neutral while spinning—do NOT swirl the stick nonstop.',
          'When your car’s ROOF faces you with {{darLeft}}: tap L3 4:30 to turn right, UP-RIGHT to turn left (mirror if using {{darRight}}).',
          'Feather {{boost}} when your nose points toward your target.'
        ],
        mistake: 'Permanently jamming the stick into one corner (uncontrollable wide tornado wobble).',
        tip: 'Fly figure-8s around Freeplay Pillars holding {{darLeft}} 5 mins/day—your brain maps it in 2–3 weeks.'
      },
      adhd: {
        steps: ['Hold {{darLeft}} nonstop in air.', 'Default L3 Neutral.', 'Tap tiny pulses ONLY when roof faces you.', 'Feather {{boost}} toward target.'],
        doLine: 'L3 Neutral + tiny taps = smooth pro control.',
        dontLine: 'Never swirl the stick blindly in circles.',
        drill: '5 mins of Rings or Pillars Map holding DAR.'
      }
    },
    {
      id: 'dar-roof-clock',
      title: 'DAR Roof-Facing Clock Inputs (Step 1)',
      category: 'Air Roll (DAR)',
      difficulty: 'intermediate',
      packId: 'rings',
      combo: ['Hold {{darLeft}}', 'Roof Faces You', 'L3 4:30 = Right', 'L3 1:30 = Left'],
      complex: {
        concept: 'You do not need to memorize 360° of spin to use DAR effectively. Mastering just the two primary roof-facing stick taps gives you instant left/right steering control.',
        steps: [
          'In Freeplay or Rings, jump up holding {{darLeft}} with your nose tilted ~65° upward.',
          'Wait until the ROOF of your car faces your camera.',
          'For {{darLeft}}: tap stick to 4:30 (down-right) to curve RIGHT; tap 1:30 (up-right) to curve LEFT. (For {{darRight}}, mirror to 7:30 left / 10:30 right.)',
          'Immediately return stick to NEUTRAL after each short tap and let the car spin back around.'
        ],
        mistake: 'Trying to adjust while the car’s wheels face you before you have mastered roof-facing taps.',
        tip: 'One clean tap per spin rotation is plenty to clear entire Rings maps.'
      },
      adhd: {
        steps: ['Hold {{darLeft}} while hovering.', 'Wait for car ROOF to face camera.', 'Tap L3 4:30 to turn RIGHT, L3 1:30 to turn left.', 'Set L3 Neutral immediately.'],
        doLine: 'Start with roof-facing taps ONLY.',
        dontLine: 'Don’t panic-steer while wheels face you yet.',
        drill: 'Clear first 5 levels of Rings using roof-only taps.'
      }
    },
    {
      id: 'dar-hood-down-inverted',
      title: 'DAR Hood-Down (Inverted) Corrections',
      category: 'Air Roll (DAR)',
      difficulty: 'advanced',
      packId: 'rings',
      combo: ['Hold {{darLeft}}', 'Wheels Face You', 'Mirror Stick Input', 'Continuous Flow'],
      complex: {
        concept: 'Once roof-facing taps feel automatic, adding wheel-facing (inverted) inputs doubles your adjustment speed so you can make sharp mid-air cuts for double taps and flip resets.',
        steps: [
          'First practice flying upside-down (wheels facing camera) WITHOUT spinning for 2 minutes so inverted left/right feels natural.',
          'Now hold {{darLeft}} continuously and make small adjustments ONLY when the WHEELS face your camera.',
          'Notice that every input is simply the exact mirror opposite of your roof-facing tap.',
          'Gradually combine roof-facing and wheel-facing taps into smooth continuous micro-corrections.'
        ],
        mistake: 'Forcing inverted inputs too early before your brain can fly steadily upside-down.',
        tip: 'Flying upside-down from goal to goal in Freeplay is the fastest shortcut to full DAR fluency.'
      },
      adhd: {
        steps: ['Practice flying upside-down (no spin) for 2 mins.', 'Hold {{darLeft}} and tap ONLY when wheels face you.', 'Inputs are exact opposite of roof-facing taps.', 'Combine both for instant 360° control.'],
        doLine: 'Master basic inverted flight first.',
        dontLine: 'Don’t skip straight to spinning without inverted reps.',
        drill: 'Fly 3 goal-to-goal upside-down laps in Freeplay.'
      }
    },
    {
      id: 'dar-tornado-stabilizer',
      title: 'DAR Tornado Spin (Quick Angle Setup)',
      category: 'Air Roll (DAR)',
      difficulty: 'intermediate',
      packId: 'freeplay',
      combo: ['Hold {{darLeft}}', 'Hold L3 Right', 'Wide Cone Arc', 'Release To Lock'],
      complex: {
        concept: 'Holding DAR plus the opposite horizontal stick direction creates a Tornado Spin. While you shouldn’t spam it nonstop, short 0.3s tornado spins are great for slowing forward momentum and lining up Breezis or resets.',
        steps: [
          'Jump into the air and hold {{darLeft}} + Left Stick straight RIGHT (or {{darRight}} + L3 Left).',
          'Watch your car sweep a wide circular cone—this naturally brakes your forward air speed slightly.',
          'Hold it for ONLY half a rotation (0.3–0.4s) to align your nose toward the ball.',
          'Set L3 Neutral and feather {{boost}} straight into your touch.'
        ],
        mistake: 'Holding Tornado Spin for the entire aerial—wasting boost and flying in slow wobbly circles.',
        tip: 'Think of Tornado Spin as a quick 0.3s brake/re-alignment tool, not a full-flight method.'
      },
      adhd: {
        steps: ['Hold {{darLeft}} + Stick straight RIGHT (opposite).', 'Use for 0.3s ONLY to slow down & swing nose.', 'Set L3 Neutral to lock line.', 'Feather {{boost}} straight into the ball.'],
        doLine: 'Use short bursts to set up angles or Breezis.',
        dontLine: 'Don’t tornado-spin nonstop across the whole field.',
        drill: 'Practice 0.3s tornado stops in Freeplay.'
      }
    },
    {
      id: 'free-air-roll-landing',
      title: 'Free Air Roll 4-Wheel Landing Recovery',
      category: 'Air Roll (DAR)',
      difficulty: 'beginner',
      packId: 'freeplay',
      combo: ['Knocked In Air', 'Hold {{freeRoll}}', 'Align 4 Wheels Flat', 'Hold {{powerslide}}'],
      complex: {
        concept: 'Landing awkwardly on your roof or sideways costs 2 full seconds of recovery. Holding Free Air Roll + Powerslide on every single landing keeps you supersonic after aerials, bumps, and wall hits.',
        steps: [
          'Any time your car leaves the ground (after an aerial, bump, or miss), immediately look at the ground/wall you will land on.',
          'Hold {{freeRoll}} and use the Left Stick to roll your car so all 4 wheels match the exact angle of the surface.',
          'Point your nose in the direction your car is ALREADY traveling (not where you wish you were going).',
          'Hold {{powerslide}} on touchdown for 0.2s so you glide smoothly without losing momentum.'
        ],
        mistake: 'Landing nose-first or sideways without holding {{powerslide}}, coming to a dead stop.',
        tip: 'Bind {{freeRoll}} and {{powerslide}} to the SAME button (L1/LB)—it never conflicts and makes recoveries automatic'
      },
      adhd: {
        steps: ['Airborne or bumped? Hold {{freeRoll}} immediately.', 'Level all 4 wheels flat to the surface.', 'Point nose in your current travel direction.', 'Hold {{powerslide}} on touchdown.'],
        doLine: 'Always land 4-wheels flat with Powerslide held.',
        dontLine: 'Never land sideways without Powerslide.',
        drill: 'Jump off walls and land smoothly 15x in Freeplay.'
      }
    },
    {
      id: 'air-roll-power-angle',
      title: 'Air-Roll Corner-Bumper Power Shot',
      category: 'Air Roll (DAR)',
      difficulty: 'intermediate',
      packId: 'shooting-consistency',
      combo: ['Approach Ball', 'Tilt 30° {{freeRoll}} / {{darLeft}}', 'Front Corner Hit', 'Diagonal {{jump}}'],
      complex: {
        concept: 'The front-left and front-right corners of your car’s hitbox generate the highest shot velocity in Rocket League. Air-rolling ~30° away from the ball right before dodging rockets shots 110+ kph.',
        steps: [
          'Approach a bouncing or low-aerial ball at a slight angle.',
          'Jump with {{jump}} and roll your car ~30° AWAY from the target corner using {{freeRoll}} or {{darLeft}}.',
          'Immediately dodge diagonally THROUGH the ball with {{jump}} so the opposite front corner of your nose whips into it.',
          'Your car’s corner strikes solidly with zero wheel-hit deadening.'
        ],
        mistake: 'Hitting the ball with your bottom wheels (kills 50% of shot speed).',
        tip: 'Roll slightly AWAY from the ball, then flip BACK INTO it—instant 115 kph boomers.'
      },
      adhd: {
        steps: ['Jump slightly before ball contact.', 'Air-roll 30° AWAY from ball with {{freeRoll}} / {{darLeft}}.', 'Diagonal flip {{jump}} BACK into the ball.', 'Strike cleanly with your front bumper corner.'],
        doLine: 'Hit with the hard front corner, never the wheels.',
        dontLine: 'Don’t flat-belly slap power shots.',
        drill: 'Hit 15 shots over 100 kph in Shooting Consistency.'
      }
    },
    {
      id: 'dar-soft-touch-dribble',
      title: 'DAR Anti-Recoil Soft Air Touch',
      category: 'Air Roll (DAR)',
      difficulty: 'advanced',
      packId: 'wall-airdribble',
      combo: ['Hold {{darLeft}} On Impact', 'No Boost At Touch', 'Zero Car Recoil', 'Stay Glued'],
      complex: {
        concept: 'Because Rocket League’s physics resist rotational recoil while air-rolling, holding DAR right as your nose touches the ball keeps your car rock-steady instead of getting knocked sideways by the ball’s weight.',
        steps: [
          'Fly cleanly toward the ball during an air dribble or double-tap setup.',
          'Just before your nose touches the ball, hold {{darLeft}} (or {{darRight}}) and release {{boost}}.',
          'Notice how your nose stays locked on line instead of bouncing off to the side.',
          'Immediately resume feathering {{boost}} to carry or redirect the ball.'
        ],
        mistake: 'Letting go of air roll right before touching the ball and letting the impact spin your car uncontrollably.',
        tip: 'Even a tiny 0.2s hold of {{darLeft}} through contact eliminates 90% of mid-air car recoil.'
      },
      adhd: {
        steps: ['About to touch the ball mid-air?', 'Hold {{darLeft}} through the contact frame.', 'Release {{boost}} briefly for soft glue touch.', 'Zero recoil → instant follow-up control.'],
        doLine: 'Roll THROUGH aerial contact to stop recoil.',
        dontLine: 'Don’t hit aerials stiff with no air roll.',
        drill: 'Practice soft anti-recoil touches in Wall to Air Dribble.'
      }
    },

    // ==================== FLICKS & DRIBBLES (9) ====================
    {
      id: '45-degree-flick',
      title: '45° Power Flick (100+ kph Scorer)',
      category: 'Flicks & Dribbles',
      difficulty: 'intermediate',
      packId: 'freeplay',
      combo: ['Ball Front-Center', 'Short {{jump}}', 'L3 Left 45°', 'L3 4:30 + {{jump}}'],
      complex: {
        concept: 'The deadliest ground shot in 1v1 and 2v2: launches the ball 100+ kph into the top shelf over defenders with almost zero startup warning.',
        steps: [
          'Toggle {{ballCam}} OFF and carry the ball smoothly slightly forward of center roof (zero sparks).',
          'Tap {{jump}} lightly so car and ball rise together.',
          'Yaw 45° with L3 Left (away from net) and tilt nose slightly down.',
          'Immediately L3 4:30 diagonal flip with {{jump}} (L3 4:30). Your tail whips the ball top corner.'
        ],
        mistake: 'Jumping while the ball is bouncing/sparking on your hood (weak pop).',
        tip: 'Match speed smoothly before jumping—no frantic boosting during the turn.'
      },
      adhd: {
        steps: ['{{ballCam}} OFF — carry ball smoothly (no sparks).', 'Light tap {{jump}}.', 'Hold L3 Left 45° mid-air.', 'L3 4:30 flip {{jump}} → 100 kph laser.'],
        doLine: 'Zero sparks on hood before jumping.',
        dontLine: 'Never flick a bouncing ball.',
        drill: 'Score 10 clean 45° flicks in Freeplay.'
      }
    },
    {
      id: 'front-diagonal-flick',
      title: 'Front-Flip & Diagonal Basic Flick',
      category: 'Flicks & Dribbles',
      difficulty: 'beginner',
      packId: 'freeplay',
      combo: ['Carry On Hood', 'Light {{jump}}', 'L3 Up/Diag', 'Tap {{jump}}'],
      complex: {
        concept: 'The foundational flick every controller player should master first. Carrying the ball slightly forward on your hood and doing a quick front or diagonal flip pops the ball high over lunging defenders.',
        steps: [
          'Turn {{ballCam}} OFF and position your car smoothly inside the white ball-circle.',
          'Place the ball slightly toward the front third of your hood (too far back = ball stays behind you).',
          'Tap {{jump}} lightly, wait 0.05s, and immediately front-flip (12:00) or diagonal-flip (10:30/1:30) with {{jump}}.',
          'Follow the shot or rotate back immediately if saved.'
        ],
        mistake: 'Driving with the ball on your windshield/trunk so your flip whiffs right under the ball.',
        tip: 'Sweet spot: front bumper just peeking out ahead of the ball’s shadow.'
      },
      adhd: {
        steps: ['{{ballCam}} OFF — carry ball on front third of hood.', 'Light {{jump}} tap.', 'Instant forward or diagonal flip {{jump}}.', 'Pops cleanly over rushing defenders.'],
        doLine: 'Keep ball on the FRONT third of your hood.',
        dontLine: 'Don’t carry it back on your spoiler.',
        drill: 'Score 15 basic front/diagonal flicks in Freeplay.'
      }
    },
    {
      id: 'delayed-backflip-flick',
      title: 'Delayed Flick (Beat Early Challenges)',
      category: 'Flicks & Dribbles',
      difficulty: 'intermediate',
      packId: 'freeplay',
      combo: ['Short {{jump}} Under Ball', 'Wait 0.3s (Bait)', 'Defender Jumps Early', 'Late {{jump}} Flick'],
      complex: {
        concept: 'At Diamond+ ranks, defenders pre-jump as soon as they see you jump with the ball. Pausing 0.3–0.5 seconds after your first jump lets them fly harmlessly past before you flick underneath/over them.',
        steps: [
          'Carry the ball centered on your hood with {{ballCam}} OFF.',
          'Tap {{jump}} lightly so the ball stays hovering inches above your roof.',
          'HOLD your second jump for 0.3–0.5 seconds while watching the defender commit early.',
          'As they dive past, execute your forward, diagonal, or backflip flick with {{jump}} into the empty net.'
        ],
        mistake: 'Jumping too hard on Jump #1 so the ball flies out of reach during the delay.',
        tip: 'Match the ball’s speed 100% before Jump #1—that keeps it glued during the pause.'
      },
      adhd: {
        steps: ['Carry ball steady → light tap {{jump}}.', 'PAUSE 0.4s — watch defender panic-jump.', 'Wait for them to fly past.', 'Late {{jump}} flick into open net.'],
        doLine: 'Use a super light first jump so the ball stays close.',
        dontLine: 'Don’t panic-flick instantly before checking the defender.',
        drill: 'Practice 10 half-second delayed flicks in Freeplay.'
      }
    },
    {
      id: 'musty-flick',
      title: 'Musty Flick (Back-Tilt Scoop)',
      category: 'Flicks & Dribbles',
      difficulty: 'advanced',
      packId: 'freeplay',
      combo: ['Ball Front Hood', '{{jump}} + Tilt Nose Past 90°', 'L3 Down + {{jump}}', 'Forward Rocket'],
      complex: {
        concept: 'Tilting your nose slightly past vertical (pointing slightly behind you) reverses your backflip into a violent forward-upward scoop—blasting the ball top-bin with huge height and speed.',
        steps: [
          'Carry the ball slightly forward on your hood with {{ballCam}} OFF.',
          'Tap {{jump}} and immediately push L3 Up so your nose tips downward past 90° (pointing slightly under your car).',
          'As soon as your car tips past vertical (~100°), pull Left Stick straight BACK (6:00) and press {{jump}} (backflip).',
          'Your car rockets forward and scoops the ball cleanly off your hood into the top corner.'
        ],
        mistake: 'Backflipping BEFORE your nose passes 90° vertical—launching your car backward away from the ball.',
        tip: 'Push stick forward decisively right after Jump #1; wait until you SEE the hood tip past vertical, THEN backflip.'
      },
      adhd: {
        steps: ['Carry ball on front hood.', 'Tap {{jump}} + push stick FORWARD past 90° vertical.', 'Nose points slightly backward? Pull stick DOWN + {{jump}}.', 'Car scoops ball forward at huge speed.'],
        doLine: 'Push L3 Up past 90° before hitting backflip.',
        dontLine: 'Never backflip while still nose-up.',
        drill: 'Land 10 clean ground Musty Flicks in Freeplay.'
      }
    },
    {
      id: 'breezi-flick',
      title: 'Breezi Flick (Tornado Into Musty)',
      category: 'Flicks & Dribbles',
      difficulty: 'advanced',
      packId: 'freeplay',
      combo: ['Pop Ball High', 'Tornado {{darLeft}} + Right', 'L3 Up -> Past 90°', 'L3 Down + {{jump}}'],
      complex: {
        concept: 'A stylish and deceptive upgrade to the Musty Flick: spinning 180° with a Tornado Spin before scooping into a Musty gives defenders zero read on when or where the shot releases.',
        steps: [
          'Carry the ball slightly further forward and do a slightly higher {{jump}} pop than a normal Musty.',
          'Immediately hold {{darLeft}} + Left L3 Right (Tornado Spin) for ~0.35s until your nose swings sideways/backward.',
          'Let go of {{darLeft}} and smoothly rotate the stick to UP (12:00) so your car pitches past 90° nose-down facing the ball.',
          'Pull L3 Down + press {{jump}} to Musty-scoop the ball top corner (feather {{boost}} slightly if you fall behind).'
        ],
        mistake: 'Holding {{darLeft}} too long during the tornado phase so your car over-rotates sideways.',
        tip: 'Learn a rock-solid standard Musty Flick first—Breezi is just a 0.35s Tornado Spin right before it.'
      },
      adhd: {
        steps: ['Carry ball forward → slightly taller {{jump}}.', 'Hold {{darLeft}} + L3 Right (0.35s tornado).', 'Release DAR → L3 Up to tip nose past 90°.', 'L3 Down + {{jump}} to Musty-scoop'],
        doLine: 'Release DAR cleanly before pitching into the Musty.',
        dontLine: 'Don’t hold Tornado Spin past half a turn.',
        drill: 'Break down the spin motion without the ball first in Freeplay.'
      }
    },
    {
      id: 'bounce-dribble',
      title: 'Bounce Dribble & Half-Volley Threat',
      category: 'Flicks & Dribbles',
      difficulty: 'beginner',
      packId: 'freeplay',
      combo: ['Tap Side Of Ball', 'Let Ball Bounce', 'Stay Beside Arc', 'Boom {{jump}} / Cut'],
      complex: {
        concept: 'Bounce dribbling (letting the ball bounce gently beside you instead of carrying it on your hood) gives you full vision of the entire field AND lets you unleash a 110 kph power shot, hook shot, or fake at any instant.',
        steps: [
          'Tap the ball gently with your side bumper so it bounces at about crossbar/car height ahead of you.',
          'Drive slightly to the side of the ball—never directly behind it—keeping {{ballCam}} ON.',
          'After each bounce, give it another gentle side-tap to steer left or right and bait the defender.',
          'The instant you see an opening, cut straight into the rising bounce for a booming half-volley power shot'
        ],
        mistake: 'Hitting the ball too hard so it bounces 30 feet away to the defender.',
        tip: 'Bounce dribbling is arguably stronger than hood dribbling in 2v2 and 3v3 because you never lose field vision.'
      },
      adhd: {
        steps: ['Keep {{ballCam}} ON — tap ball into gentle bounces.', 'Drive beside the ball, not straight behind.', 'Gentle side taps to steer away from defenders.', 'Defender commits? Smash the rising bounce into net.'],
        doLine: 'Stay close enough to threaten a power shot every bounce.',
        dontLine: 'Don’t boom it too far ahead of your car.',
        drill: 'Bounce-dribble from corner to corner in Freeplay.'
      }
    },
    {
      id: 'low-50-challenge',
      title: 'Low-50 (Single-Jump Ground 50/50)',
      category: 'Flicks & Dribbles',
      difficulty: 'intermediate',
      packId: 'freeplay',
      combo: ['Drive Into Ball', 'Stay Centered Behind', 'Single {{jump}} Only', 'Kill Ball / Win'],
      complex: {
        concept: 'Flipping blindly into every 50/50 leaves you flying upside-down out of the play. A Low-50 uses a single jump (or staying grounded) centered directly behind the ball so the opponent’s flip bounces right off you.',
        steps: [
          'Keep the ball close in front of your nose as the defender rushes in.',
          'Position your car directly between the ball and your own net—covering the entire center mass of the ball.',
          'Do ONE small {{jump}} right at impact (do NOT flip) and tilt nose slightly up to block the pop.',
          'Because you stayed grounded/single-jump, you recover 1 full second faster than the flipping opponent and drive away with the free ball.'
        ],
        mistake: 'Front-flipping straight at the defender—sending you tumbling into their corner while the ball rolls past you.',
        tip: 'The player who touches the ball SECOND in a 50/50 almost always wins it.'
      },
      adhd: {
        steps: ['Put car dead-center behind the ball.', 'Do a SINGLE small {{jump}} on contact — NO FLIP.', 'Absorb opponent’s flip cleanly.', 'Land instantly and take the free ball.'],
        doLine: 'Stay centered and keep your wheels ready to land.',
        dontLine: 'Never flip recklessly into a 50/50 as last man.',
        drill: 'Focus on single-jump 50s in your next 3 ranked games.'
      }
    },
    {
      id: 'powerslide-cut',
      title: 'Powerslide Cut (Zero-Boost Ankle Breaker)',
      category: 'Flicks & Dribbles',
      difficulty: 'beginner',
      packId: 'freeplay',
      combo: ['Ball Rolling Side', 'Tap {{powerslide}} Sharp', 'Cut Across Path', 'Leave Defender'],
      complex: {
        concept: 'A sharp Powerslide Cut changes the ball’s direction 90° in an instant without jumping or burning boost—shredding aggressive defenders who dive at full supersonic speed.',
        steps: [
          'Let the ball roll gently forward-diagonal in front of you with {{ballCam}} ON.',
          'As the defender commits straight at the ball, tap {{powerslide}} + steer sharply around the outside of the ball.',
          'Clip the side of the ball gently with your front corner (no boost needed) to redirect it 90° across the pitch.',
          'Immediately release {{powerslide}} and accelerate into the wide-open space they just vacated.'
        ],
        mistake: 'Holding {{powerslide}} too long so your car spins out 180° instead of snapping a crisp 60–90° cut.',
        tip: 'Tap {{powerslide}} for just 0.15–0.25s—short taps keep maximum traction.'
      },
      adhd: {
        steps: ['Roll ball gently ahead of you.', 'Defender dives? Tap {{powerslide}} + sharp turn.', 'Clip side of ball 90° past them.', 'Release {{powerslide}} and drive into open space.'],
        doLine: 'Keep Powerslide taps super short (0.2s).',
        dontLine: 'Don’t hold Powerslide until you spin out.',
        drill: 'Practice alternating left/right cuts down Freeplay.'
      }
    },
    {
      id: 'soft-ground-catch',
      title: 'Soft Ground Catch (Kill Ball Momentum)',
      category: 'Flicks & Dribbles',
      difficulty: 'beginner',
      packId: 'freeplay',
      combo: ['Read Landing Ring', 'Match Direction', 'Catch On Roof/Side', 'Zero Bounce'],
      complex: {
        concept: 'Booming every falling ball straight back to the opponent hands away free possession. Catching a high falling ball softly onto your hood kills its bounce and immediately starts a dangerous dribble.',
        steps: [
          'Watch the white ball-indicator circle on the ground as the ball falls.',
          'Drive in the SAME direction the ball is traveling—matching its horizontal speed right before impact.',
          'Place the side edge of your hood (not your front nose) right inside the white circle as it lands.',
          'Tap {{reverse}} slightly or feather {{drive}} to absorb the bounce cleanly, then toggle {{ballCam}} OFF to dribble.'
        ],
        mistake: 'Driving HEAD-ON into a falling ball at full speed—causing it to bounce 40 feet straight to the other team.',
        tip: 'Always move WITH the ball’s momentum when catching, just like catching a raw egg.'
      },
      adhd: {
        steps: ['Watch the white landing circle on turf.', 'Drive in the SAME direction the ball is moving.', 'Catch softly on hood edge (not hard front nose).', 'Transition straight into dribble or flick.'],
        doLine: 'Match the ball’s direction to cushion the fall.',
        dontLine: 'Never slam head-on into a falling ball when uncontested.',
        drill: 'Pop the ball high in Freeplay and catch it softly 15x.'
      }
    },

    // ==================== WALL & CEILING (7) ====================
    {
      id: 'ceiling-shot',
      title: 'Ceiling Shot (Fall & Infinite Flip)',
      category: 'Wall & Ceiling',
      difficulty: 'intermediate',
      packId: 'wall-airdribble',
      combo: ['Pop High Off Wall', 'Drive Onto Ceiling', 'Fall Off (No Jump)', 'Infinite {{jump}} Flip'],
      complex: {
        concept: 'Falling off the ceiling WITHOUT pressing Jump gives you an INFINITE flip timer—letting you fall smoothly upside-down next to the ball and smash a delayed shot whenever the goalie commits.',
        steps: [
          'Roll the ball up the sidewall and pop it slightly HIGHER toward the ceiling than a normal air dribble.',
          'Do NOT jump off the wall—keep holding {{drive}} straight up onto the flat ceiling.',
          'Briefly release {{drive}} or gently steer toward the ball as gravity pulls your car straight off the ceiling.',
          'Fall smoothly alongside the ball upside-down (feather {{boost}} if needed) and smash it with your saved {{jump}} flip at the last moment.'
        ],
        mistake: 'Pressing {{jump}} to get off the ceiling—that starts your 1.25s flip timer and kills your infinite delay.',
        tip: 'Wait for gravity to pull you off naturally; only tap {{boost}} downward if the ball drops faster than you.'
      },
      adhd: {
        steps: ['Pop ball high off wall toward ceiling.', 'Drive straight onto ceiling (NO Jump).', 'Let gravity drop you off (gives INFINITE flip).', 'Wait for goalie jump → blast with {{jump}} flip.'],
        doLine: 'FALL off the ceiling without jumping to keep infinite flip.',
        dontLine: 'Don’t press Jump on the ceiling unless speed-rushing.',
        drill: 'Score 5 falling ceiling shots in Wall to Air Dribble.'
      }
    },
    {
      id: 'fast-ceiling-jump',
      title: 'Fast Ceiling-Jump Shot (Jump From Wall)',
      category: 'Wall & Ceiling',
      difficulty: 'advanced',
      packId: 'wall-airdribble',
      combo: ['Pop Ball Mid-High', '{{jump}} To Ceiling', '4 Wheels Touch', 'Boost Down + {{jump}}'],
      complex: {
        concept: 'Driving all the way up onto the ceiling can be slow against high-rank defenders. Jumping directly from mid-wall onto the ceiling with boost gets you your reset twice as fast.',
        steps: [
          'Pop the ball cleanly off the mid-wall toward the net.',
          'Press {{jump}} off the wall, immediately pull L3 Down toward the ceiling, and hold {{boost}}.',
          'Roll flat with {{darLeft}} / {{freeRoll}} so all 4 wheels slap firmly onto the ceiling (refreshes your infinite flip).',
          'Immediately fall/boost back down toward the ball and hammer it top-shelf with {{jump}}.'
        ],
        mistake: 'Touching the ceiling with only 2 wheels (no flip reset) or hitting the ceiling too hard and bouncing off awkwardly.',
        tip: 'Tap {{powerslide}} lightly if you land slightly crooked on the ceiling.'
      },
      adhd: {
        steps: ['Pop ball off mid-wall.', '{{jump}} + {{boost}} straight UP to ceiling.', 'Land 4 wheels flat → instant infinite flip.', 'Drop & blast the ball with {{jump}}.'],
        doLine: 'Confirm all 4 wheels touch the ceiling.',
        dontLine: 'Don’t hold Boost after slapping the ceiling.',
        drill: 'Practice 10 fast wall-to-ceiling jumps in Freeplay.'
      }
    },
    {
      id: 'doomsee-dish',
      title: 'Doomsee Dish (Backwall Side-Angle Dunk)',
      category: 'Wall & Ceiling',
      difficulty: 'intermediate',
      packId: 'freeplay',
      combo: ['Roll Across Backwall', 'Drive Past Post', '{{jump}} Off Wall', 'L3 Left / L3 Right + {{jump}} In'],
      complex: {
        concept: 'When the ball rolls slowly across the opponent’s backboard right above the goal, driving past it on the wall, jumping off, and side-flipping it straight across the open goal line is nearly unsaveable.',
        steps: [
          'Follow a slow ball rolling horizontally across the opponent’s backwall right above the crossbar.',
          'Drive cleanly past the outside of the ball so your car sits between the corner and the ball.',
          'Press {{jump}} off the wall while rotating slightly toward the open net with {{freeRoll}}.',
          'Side-flip or diagonal-flip with {{jump}} across the goal mouth to tuck it cleanly inside the far post.'
        ],
        mistake: 'Hitting the ball BEFORE passing it—smashing it harmlessly into the opposite corner instead of into the net.',
        tip: 'Be patient on the wall: get slightly PAST the ball before jumping off.'
      },
      adhd: {
        steps: ['Ball rolling slowly above enemy crossbar?', 'Drive slightly PAST it on the backwall.', 'Tap {{jump}} off wall facing the goal.', 'L3 Left / L3 Right + {{jump}} straight into the net.'],
        doLine: 'Get past the ball on the wall BEFORE flipping it in.',
        dontLine: 'Don’t ram it straight across to the far corner.',
        drill: 'Roll balls across the backwall and score 5 Doomsee Dishes.'
      }
    },
    {
      id: 'kuxir-pinch',
      title: 'Kuxir Pinch (Sidewall 130+ kph Laser)',
      category: 'Wall & Ceiling',
      difficulty: 'advanced',
      packId: 'freeplay',
      combo: ['Roll Up Wall Flat', 'Angle Nose To Net', 'Flip Into Wall {{jump}}', '130+ kph Pinch'],
      complex: {
        concept: 'Squeezing the ball tightly between your car’s front corner and the flat sidewall fires an explosive 130–160 kph pinch across the entire pitch straight into the opponent’s goal.',
        steps: [
          'Roll the ball smoothly up the flat sidewall so it stays glued flush against the wall (no gap).',
          'Approach slightly below the ball and jump lightly with {{jump}} while angling your nose slightly toward the opponent’s net.',
          'Use {{freeRoll}} / {{darLeft}} to tilt your hood slightly toward the wall, then dodge directly INTO the ball and wall with {{jump}}.',
          'The ball squeezes between your front corner and the wall, firing a laser straight downfield.'
        ],
        mistake: 'Trying to pinch a ball that is bouncing 2 feet off the wall—it needs to be touching the wall cleanly.',
        tip: 'Even when it doesn’t score directly, a clean sidewall pinch is the fastest defensive clear in Rocket League.'
      },
      adhd: {
        steps: ['Ball rolling flush against the flat sidewall.', 'Approach slightly underneath + angle toward net.', 'Light {{jump}} + roll slightly into wall.', 'Flip {{jump}} hard INTO ball + wall → 140 kph laser.'],
        doLine: 'Ball MUST be touching the flat wall cleanly.',
        dontLine: 'Don’t try to pinch a ball floating off the wall.',
        drill: 'Practice 15 sidewall pinches in Freeplay.'
      }
    },
    {
      id: 'ground-pinch',
      title: 'Ground Pinch (Nose-Down Power Boom)',
      category: 'Wall & Ceiling',
      difficulty: 'advanced',
      packId: 'freeplay',
      combo: ['Ball Dropping Low', 'Aerial Above Ball', 'Pitch Nose Down', 'Flip Into Turf {{jump}}'],
      complex: {
        concept: 'Squeezing a low-dropping ball between your nose and the flat turf rockets an instant 120+ kph line drive that leaves goalies frozen.',
        steps: [
          'Wait for a ball falling near the turf (or drop onto it off a low aerial/ceiling).',
          'Fly slightly ABOVE and behind the ball, pushing L3 Up to pitch nose 45° down.',
          'Right as the ball is inches above the grass, front-flip or diagonal-flip downward with {{jump}} straight through the top-back of the ball.',
          'The pinch fires a blazing ground laser straight toward the net.'
        ],
        mistake: 'Hitting the ball too high in the air (normal downward slam instead of pinching against the grass).',
        tip: 'Timing is everything: your nose must strike the ball the exact split-second it kisses the grass.'
      },
      adhd: {
        steps: ['Fly slightly above a ball dropping to the turf.', 'Push L3 Up to tilt nose 45° down.', 'Ball inches from grass → flip DOWN into it with {{jump}}.', 'Pinches cleanly off turf at 120+ kph.'],
        doLine: 'Hit the ball the exact frame it touches the grass.',
        dontLine: 'Don’t strike while it’s still high off the ground.',
        drill: 'Practice 10 ground pinches off low pops in Freeplay.'
      }
    },
    {
      id: 'corner-wall-clear',
      title: 'Corner-Wall Read & High Booming Clear',
      category: 'Wall & Ceiling',
      difficulty: 'beginner',
      packId: 'save-consistency',
      combo: ['Read Corner Bounce', 'Drive Up Wall', 'Single {{jump}} Clear', 'Clear To Side/High'],
      complex: {
        concept: 'Panicking in your own defensive corner causes endless own-goals and weak centers. Driving cleanly up the curved wall to meet the ball removes pressure and launches a booming counter-attack.',
        steps: [
          'Keep {{ballCam}} ON and read whether the ball will hit the corner curve or stay flat on the wall.',
          'Drive smoothly up the wall ahead of the bounce—do NOT stop and stare underneath it on the ground.',
          'Meet the ball cleanly with a solid front bumper hit (or light {{jump}} flip) aiming DOWNFIELD along the sideline—NEVER across your own goal mouth.',
          'Wave-dash back down onto the turf to follow your clear.'
        ],
        mistake: 'Hitting the ball blindly off the side wall so it bounces right back across the center of your own net.',
        tip: 'Clear OUT along the side walls, never across the front of your goal.'
      },
      adhd: {
        steps: ['Don’t park underneath corner balls', 'Drive up the wall to meet it early.', 'Boom it DOWNFIELD along the sideline.', 'Wave-dash down to follow up.'],
        doLine: 'Always clear down the sideline, never across center.',
        dontLine: 'Never hit it weakly into your own front-post.',
        drill: 'Drill corner clears in Save Consistency (5ED2-0D32-270A-3266).'
      }
    },
    {
      id: 'wall-ceiling-musty',
      title: 'Ceiling Musty Flick Setup',
      category: 'Wall & Ceiling',
      difficulty: 'advanced',
      packId: 'wall-airdribble',
      combo: ['Drive Ceiling', 'Fall Beside Ball', 'Nose Past 90°', 'L3 Down + {{jump}} Scoop'],
      complex: {
        concept: 'Combining the infinite flip of a Ceiling Shot with a mid-air Musty Flick creates massive downward-to-upward power that beats even top-tier backboard defenders.',
        steps: [
          'Set up a standard falling Ceiling Shot so you drop off upside-down slightly behind and under the ball.',
          'Feather {{boost}} to line up just underneath the ball while keeping your wheels facing up (or roll slightly so your nose points straight up/back past 90°).',
          'Pull Left Stick straight BACK (6:00) and press {{jump}}—your tail whips upward through the ball with explosive Musty scoop power.',
          'Follow with {{boost}} if it hits the backboard for a double-tap finish'
        ],
        mistake: 'Dropping too far BELOW the ball before triggering the Musty, missing contact completely.',
        tip: 'Stay tight next to the ball as you fall—distance kills Musty consistency.'
      },
      adhd: {
        steps: ['Fall off ceiling with infinite flip.', 'Match height tight behind the ball.', 'Hold L3 Up past 90° pointing away.', 'L3 Down + {{jump}} to rocket it top bins'],
        doLine: 'Stay tight beside the ball before scooping.',
        dontLine: 'Don’t fall way below the ball before flipping.',
        drill: 'Practice setups on shots 1–2 of Wall to Air Dribble.'
      }
    },

    // ==================== ADVANCED MECHS (8) ====================
    {
      id: 'flip-reset',
      title: 'Flip Reset (4-Wheel Contact & Delay)',
      category: 'Advanced Mechs',
      difficulty: 'advanced',
      packId: 'wall-airdribble',
      combo: ['High Pop + Space', 'Upside-Down {{darLeft}}', 'Boost Into Bottom', 'Delay {{jump}}'],
      complex: {
        concept: 'Slapping all 4 wheels simultaneously against the bottom hemisphere of the ball resets your mid-air dodge infinitely—letting you fake defenders and scoop over them at the last instant.',
        steps: [
          'Pop the ball slightly HIGHER off the wall than an air dribble to create space underneath.',
          'Jump with {{jump}}, rotate UPSIDE-DOWN using {{darLeft}} / {{freeRoll}}, and approach the bottom-center of the ball at ~45° upward.',
          'Boost firmly UP into the bottom of the ball—and RELEASE {{drive}} and {{reverse}} at contact so wheels don’t spin the ball away.',
          'Feel the slight downward car bounce confirming the reset, wait 0.3s, then scoop with a diagonal {{jump}} flip.'
        ],
        mistake: 'Softly feathering into the side of the ball (wheels don’t engage) or holding {{reverse}} on contact.',
        tip: 'The subtle downward suspension bounce tells you instantly that you got the reset.'
      },
      adhd: {
        steps: ['Pop ball HIGHER off wall for space.', 'Jump → roll upside-down with {{darLeft}}.', 'Fly firmly UP into ball bottom (let go of {{drive}}/{{reverse}}).', 'Feel 4-wheel slap → pause 0.3s → scoop with {{jump}}.'],
        doLine: 'Hit bottom of ball firmly with gas/brake released.',
        dontLine: 'Don’t hold Reverse or softly graze the side.',
        drill: 'Drill upside-down resets in Wall to Air Dribble.'
      }
    },
    {
      id: 'instant-flip-reset',
      title: 'Rapid / Instant Flip Reset Shot',
      category: 'Advanced Mechs',
      difficulty: 'advanced',
      packId: 'wall-airdribble',
      combo: ['4-Wheel Slap', 'Zero Delay', 'Instant Front/Diag {{jump}}', 'Boom Top Shelf'],
      complex: {
        concept: 'While delayed resets beat patient goalies, an INSTANT flip reset (flipping the exact frame your wheels touch the ball) surprises early-challenging defenders with an explosive immediate shot.',
        steps: [
          'Fly cleanly upside-down into the lower-back third of the ball (slightly more behind the ball than a delayed reset).',
          'As all 4 wheels slap firmly against the ball, immediately push Left L3 Up/DIAGONAL and press {{jump}} on the very next frame.',
          'Your upside-down nose scoops straight up through the ball with surprising velocity.',
          'Recover cleanly with {{freeRoll}} + {{powerslide}}.'
        ],
        mistake: 'Pressing {{jump}} 1 frame TOO early before all 4 wheels register (wasting your flip or doing nothing).',
        tip: 'Aim slightly more behind the ball’s center-bottom so an instant front-flip launches it toward net instead of straight up.'
      },
      adhd: {
        steps: ['Slap 4 wheels on lower-back of ball.', 'Zero pause — instant front/diagonal {{jump}}.', 'Scoops violently past early-challenging defenders.', 'Level wheels with {{freeRoll}} on landing.'],
        doLine: 'Slap lower-back of ball for forward shot power.',
        dontLine: 'Don’t press Jump before wheels actually touch.',
        drill: 'Alternate delayed and instant resets in Freeplay.'
      }
    },
    {
      id: 'double-flip-reset',
      title: 'Double Flip Reset (Rapid Chain)',
      category: 'Advanced Mechs',
      difficulty: 'advanced',
      packId: 'wall-airdribble',
      combo: ['Reset #1 Pop', 'Diagonal Flip Cancel', 'Roll Under Again', 'Reset #2 + Finish'],
      complex: {
        concept: 'Using your first flip reset to pop the ball slightly forward-and-up while keeping your car glued underneath lets you grab a SECOND flip reset—completely destroying high-rank defense.',
        steps: [
          'Get your first Flip Reset cleanly while high in the air with plenty of room to fall.',
          'Use a quick diagonal flip-cancel with {{jump}} (or stall) into the bottom of the ball to pop it gently upward while staying directly underneath it.',
          'Keep holding {{darLeft}} to spin your wheels right back onto the bottom of the ball for Reset #2.',
          'Once Reset #2 clicks, use your final {{jump}} flip to dunk it past the last defender.'
        ],
        mistake: 'Smashing Reset #1 too hard horizontally so the ball flies out of reach before you can align Reset #2.',
        tip: 'Get Reset #1 as HIGH and EARLY as possible—altitude buys you time for Reset #2.'
      },
      adhd: {
        steps: ['Grab Reset #1 HIGH in the air.', 'Soft diagonal flip-cancel {{jump}} to pop ball UP.', 'Stay right underneath → roll wheels back onto ball.', 'Reset #2 clicks → final {{jump}} scoop'],
        doLine: 'Get Reset #1 early while high in the air.',
        dontLine: 'Don’t smash Reset #1 far forward.',
        drill: 'Practice soft upward Reset #1 pops before chasing #2.'
      }
    },
    {
      id: 'reset-musty',
      title: 'Flip Reset Into Musty Flick',
      category: 'Advanced Mechs',
      difficulty: 'advanced',
      packId: 'wall-airdribble',
      combo: ['4-Wheel Reset', 'Drop Slightly Under', 'Pitch Nose Past 90°', 'L3 Down + {{jump}}'],
      complex: {
        concept: 'After slapping a flip reset, letting your car bounce slightly downward naturally creates the exact gap needed to pull L3 Down and unleash a booming mid-air Musty Flick.',
        steps: [
          'Get a firm 4-wheel Flip Reset directly on the bottom of the ball so the ball stays floating right above your wheels.',
          'Allow the natural downward bounce to separate your car ~1 car-length beneath the ball.',
          'Roll upright or tilt your nose so it points slightly backward past vertical while staying behind the ball.',
          'Pull L3 Down + {{jump}} (backflip) while feathering {{boost}} to launch a 115 kph mid-air Musty.'
        ],
        mistake: 'Trying to Musty while still glued against the ball—you need a small separation gap for your tail to swing.',
        tip: 'Hit the reset slightly more under the center so the ball pops softly upward as you drop.'
      },
      adhd: {
        steps: ['Firm 4-wheel reset straight under ball.', 'Let car drop ~1 car-length beneath it.', 'Hold L3 Up past 90° facing back.', 'L3 Down + {{jump}} → massive Musty boom'],
        doLine: 'Use the natural reset bounce to create Musty space.',
        dontLine: 'Don’t trigger Musty while glued flat against the ball.',
        drill: 'Drill reset bounce separation in Wall to Air Dribble.'
      }
    },
    {
      id: 'reset-double-tap',
      title: 'Flip Reset Into Backboard Double Tap',
      category: 'Advanced Mechs',
      difficulty: 'advanced',
      packId: 'wall-airdribble',
      combo: ['Get Flip Reset', 'Flip Ball To Backboard', 'Cancel / Boost Follow', 'Dunk Rebound'],
      complex: {
        concept: 'Instead of shooting straight into a pre-jumping goalie on your flip reset, deliberately flipping the ball ABOVE the crossbar off the backboard lets you immediately follow up with a guaranteed double tap.',
        steps: [
          'Get a clean Flip Reset mid-field or near the opponent’s box.',
          'Instead of aiming low at net, flip with {{jump}} upward to pop the ball cleanly off the backboard above the crossbar.',
          'Cancel your flip slightly (or roll upright with {{darLeft}}) so your nose immediately faces the backboard.',
          'Feather {{boost}} straight into the rebounding ball to slam it down into the open net.'
        ],
        mistake: 'Letting a full un-canceled flip tumble your car backward so you can’t boost toward the rebound.',
        tip: 'Pair with a quick flip cancel so your nose stays pointed straight at the backboard'
      },
      adhd: {
        steps: ['Grab Flip Reset near enemy box.', 'Flip {{jump}} ball off backboard ABOVE crossbar.', 'Flip-cancel to keep nose pointing forward.', '{{boost}} straight into the rebound dunk'],
        doLine: 'Flip-cancel after hitting the backboard to stay aimed forward.',
        dontLine: 'Don’t tumble backward after the reset flip.',
        drill: 'Aim resets above crossbar in Wall to Air Dribble.'
      }
    },
    {
      id: 'aerial-flip-cancel',
      title: 'Aerial Flip Cancel (Clean Follow-Through)',
      category: 'Advanced Mechs',
      difficulty: 'intermediate',
      packId: 'ultimate-warmup',
      combo: ['Front/Diag Flip {{jump}}', 'Instant L3 Down Cancel', 'Hold Cancel', 'Stay Nose-Forward'],
      complex: {
        concept: 'Canceling a mid-air flip freezes your car’s pitch rotation so your nose stays glued to the ball instead of tumbling nose-down—essential for double taps, air-dribble finishes, and fast recoveries.',
        steps: [
          'Strike a mid-air ball with a forward (12:00) or diagonal (11:00/1:00) flip using {{jump}}.',
          'The EXACT instant you press {{jump}} to flip, pull the Left L3 Down and HOLD it.',
          'Notice how your car punches cleanly through the ball and stops spinning nose-down.',
          'Hold {{boost}} immediately to follow the ball for a backboard double tap or smooth recovery.'
        ],
        mistake: 'Releasing the stick cancel too quickly—your car resumes spinning as soon as you let go.',
        tip: 'Works on front flips and diagonal flips—remember you can ONLY cancel forward/backward pitch, never pure sideways roll.'
      },
      adhd: {
        steps: ['Front or diagonal flip {{jump}} into aerial ball.', 'INSTANTLY pull Left Stick straight to 6:00 & HOLD.', 'Car stays flat & nose-forward (no tumbling).', 'Immediate {{boost}} follow-up.'],
        doLine: 'Hold L3 Down until the flip finishes.',
        dontLine: 'Don’t let go of the stick halfway through.',
        drill: 'Practice 15 canceled aerial shots in Ultimate Warm Up.'
      }
    },
    {
      id: 'pogo-shot',
      title: 'Pogo Bounce Shot (Nose-Bounce Pop)',
      category: 'Advanced Mechs',
      difficulty: 'advanced',
      packId: 'freeplay',
      combo: ['Fall Nose-First', 'Bounce Off Turf', 'Keep Flip / Air', 'Redirect Into Net'],
      complex: {
        concept: 'Landing deliberately on the tip of your front bumper at a 45° angle bounces your car straight back up into the air like a pogo stick—turning a low ceiling/reset play into a deceptive second-wave pop.',
        steps: [
          'Fall off the ceiling or a high wall with a ball bouncing nearby and your flip still saved.',
          'Tilt your nose downward at ~45° and hold {{boost}} slightly into the floor so your front bumper slaps the turf.',
          'Do NOT hold {{powerslide}}—the stiff bumper bounce launches your car cleanly back upward into the ball’s path.',
          'Align with {{darLeft}} and fire your saved {{jump}} flip into the net.'
        ],
        mistake: 'Hitting the floor at 90° straight vertical (sticks your nose into the turf and stops you dead).',
        tip: '45° forward angle = high bouncy rebound; 90° straight down = dead stop.'
      },
      adhd: {
        steps: ['Fall with saved flip toward turf.', 'Hit floor at ~45° nose angle (NOT 90°).', 'Car springs right back into the air.', 'Aim with {{darLeft}} → blast with {{jump}}.'],
        doLine: 'Hit the turf at a clean 45° forward angle.',
        dontLine: 'Never lawn-dart straight down at 90°.',
        drill: 'Practice 10 clean 45° nose bounces in Freeplay.'
      }
    },
    {
      id: 'air-dribble-bump',
      title: 'Air-Dribble Bump (Carry & Demo Goalie)',
      category: 'Advanced Mechs',
      difficulty: 'advanced',
      packId: 'wall-airdribble',
      combo: ['Start Air Dribble', 'Pop Ball Toward Net', 'Drop Nose To Goalie', 'Full {{boost}} Bump'],
      complex: {
        concept: 'One of the highest-percentage pro plays in 1v1 and 2v2: once your air dribble is heading on target, stop touching the ball and dive straight through the defender waiting on the goal line.',
        steps: [
          'Start a standard wall or ground air dribble aimed cleanly on target toward the goal.',
          'Once you give the ball one clean push that will roll/drop into net on its own, STOP feathering under the ball.',
          'Spot the defender waiting in goal (toggle {{ballCam}} OFF briefly if needed), point your nose straight at their car, and hold full {{boost}}.',
          'Bump or demo the goalkeeper out of the way—the ball drops harmlessly into the wide-open net.'
        ],
        mistake: 'Diving for the bump BEFORE the ball is actually heading on target—missing both the bump and the shot.',
        tip: 'Always confirm the ball is ON TARGET first, then hunt the defender.'
      },
      adhd: {
        steps: ['Carry air dribble until ball is ON TARGET.', 'Stop touching the ball', 'Point nose straight at the goalie + full {{boost}}.', 'Bump/demo them → ball rolls into empty net.'],
        doLine: 'Make sure the ball is on target BEFORE diving for the bump.',
        dontLine: 'Don’t dive if the ball is heading wide.',
        drill: 'Practice dropping from air dribbles straight onto goal line.'
      }
    },

    // ==================== SHOOTING & TOUCHES (7) ====================
    {
      id: 'half-volley-boomer',
      title: 'Half-Volley Power Shot (110+ kph Boomer)',
      category: 'Shooting & Touches',
      difficulty: 'beginner',
      packId: 'shooting-consistency',
      combo: ['Wait For Bounce', 'Hit 0.05s After', 'Front Nose + {{jump}}', '115 kph Top Shelf'],
      complex: {
        concept: 'Striking a ball the exact split-second AFTER it bounces off the turf combines the ball’s upward rebound energy with your car’s forward flip—effortlessly blasting 110+ kph shots across the entire field.',
        steps: [
          'Watch a falling ball—resist hitting it while it’s still falling downward.',
          'Time your approach so your front bumper hits the ball 0.05–0.1s AFTER it bounces off the grass.',
          'Front-flip or diagonal-flip straight through the ball’s lower-center with {{jump}}.',
          'Even at moderate driving speed, the double physics impulse rockets the ball top-bin.'
        ],
        mistake: 'Hitting the ball BEFORE it bounces (driving it weakly into the ground instead of launching it).',
        tip: 'Patience for 0.2s extra turns weak rollers into unstoppable 120 kph top-corner lasers.'
      },
      adhd: {
        steps: ['Don’t hit falling balls early', 'Wait for ball to kiss the turf.', 'Hit 0.05s AFTER bounce with L3 Up + {{jump}}.', 'Instant 115 kph boomer.'],
        doLine: 'Always strike right AFTER the bounce.',
        dontLine: 'Never slam a downward-falling ball into the grass.',
        drill: 'Hit 20 clean half-volleys in Shooting Consistency.'
      }
    },
    {
      id: 'hook-shot',
      title: 'Hook Shot (Wide Arc Top-Corner Laser)',
      category: 'Shooting & Touches',
      difficulty: 'beginner',
      packId: 'freeplay',
      combo: ['Roll Ball Wide', 'Drive Wide Arc', 'Cut Sharp In', 'Power Flip {{jump}}'],
      complex: {
        concept: 'A Hook Shot lets you generate massive top-corner power on a flat rolling ball with zero bounce by swinging wide around the ball and whipping your car sharply back into it.',
        steps: [
          'Roll the ball gently forward-diagonal toward the opponent’s net.',
          'Instead of staying behind it, steer WIDE out to the side (~2–3 car lengths away) to build a sharp cutting angle.',
          'Whip your car sharply back inward at full speed (tap {{boost}}), striking the bottom-side corner of the ball.',
          'Flip cleanly through the ball with {{jump}} (or stay grounded for a quick top-corner chip) to blast it far post.'
        ],
        mistake: 'Driving directly behind a rolling ball—you can only push it slowly forward instead of hooking it hard.',
        tip: 'The wider your arc out to the side, the harder and higher the Hook Shot flies.'
      },
      adhd: {
        steps: ['Roll ball gently ahead of you.', 'Swing WIDE out to the side (2–3 car lengths).', 'Cut sharply back into the ball with {{boost}}.', 'Flip {{jump}} cleanly into the far top corner.'],
        doLine: 'Create a wide outside arc before cutting in.',
        dontLine: 'Don’t drive straight behind a rolling ball.',
        drill: 'Score 10 rolling Hook Shots at 95+ kph in Freeplay.'
      }
    },
    {
      id: 'top-bin-placement',
      title: 'Top-Bin Corner Placement (Aim Small)',
      category: 'Shooting & Touches',
      difficulty: 'intermediate',
      packId: 'shooting-consistency',
      combo: ['Read Goalie Position', 'Aim Opposite Top Corner', 'Contact Slightly Off-Center', 'Clean {{jump}}'],
      complex: {
        concept: 'Shooting dead-center at the goalie hands away free saves even at 110 kph. Deliberately hitting slightly left or right of the ball’s center puts every shot cleanly into the upper 90s.',
        steps: [
          'Glance at the defender’s position BEFORE striking—always shoot behind their momentum (where they just came from) or far top corner.',
          'To shoot RIGHT, strike the LEFT side of the ball; to shoot LEFT, strike the RIGHT side.',
          'Hit the bottom half of the ball for upper-90 lift—avoid jumping too high and hitting the top half.',
          'Use {{freeRoll}} slightly to match the exact contact face of your front corner.'
        ],
        mistake: 'Looking ONLY at the ball and blasting it straight into the goalkeeper’s chest.',
        tip: 'In Shooting Consistency, don’t count a goal unless it goes in cleanly WITHOUT bouncing first'
      },
      adhd: {
        steps: ['Glance at goalie BEFORE shooting.', 'Aim opposite top corner (or behind their turn).', 'Hit lower-side of ball for top-bin lift.', 'Never accept weak ground-bouncing goals in practice.'],
        doLine: 'Shoot behind the goalie’s momentum.',
        dontLine: 'Don’t stare only at the ball and hit the goalie.',
        drill: 'Score 10 no-bounce top-corner goals in Shooting Consistency.'
      }
    },
    {
      id: 'first-touch-pop-control',
      title: 'Controlled First-Touch Out of Defense',
      category: 'Shooting & Touches',
      difficulty: 'intermediate',
      packId: 'freeplay',
      combo: ['No Panic Boom', 'Soft Touch Forward', 'Beat 1st Man', 'Start Dribble / Pass'],
      complex: {
        concept: 'In Platinum/Diamond everyone booms the ball away as hard as possible. In Champ+, taking a soft first touch into open space beats the first challenger and starts a 2v1 counterattack.',
        steps: [
          'When clearing from your own half, check if an opponent is actually pressuring you immediately.',
          'If you have space, DO NOT flip into the ball—drive smoothly into it with {{drive}} to push it 2 car lengths ahead.',
          'Keep your speed controlled so you can immediately pop it over a rushing attacker, cut with {{powerslide}}, or carry it up the sidewall.',
          'Only boom hard when you are genuinely boost-starved or trapped under heavy pressure.'
        ],
        mistake: 'Blindly smashing every defensive touch straight back to the opponent’s 3rd man.',
        tip: 'Space = Soft First Touch. Immediate pressure = Hard Clear.'
      },
      adhd: {
        steps: ['Got space in defense? STOP flipping at the ball', 'Take a soft touch 2 car lengths ahead.', 'Beat the 1st rushing attacker with cut/flick.', 'Turn defense into a 2v1 attack.'],
        doLine: 'Keep possession whenever nobody is immediately on you.',
        dontLine: 'Don’t give away free balls with panic clears.',
        drill: 'Focus on soft first touches for 2 ranked matches.'
      }
    },
    {
      id: 'backboard-center-read',
      title: 'Backboard Pass & Midfield Bounce Read',
      category: 'Shooting & Touches',
      difficulty: 'intermediate',
      packId: 'ultimate-warmup',
      combo: ['Watch Wall Impact', 'Angle In = Angle Out', 'Fast Aerial Early', 'One-Time {{jump}}'],
      complex: {
        concept: 'Reading wall bounces 0.5 seconds BEFORE the ball actually hits the wall lets you take off early and beat every defender to easy open-net rebounds.',
        steps: [
          'Watch the ball’s speed and spin as it flies toward the backboard—remember: Angle In = Angle Out (plus slight spin curve).',
          'Start your Fast Aerial ({{jump}} + {{boost}}) BEFORE the ball touches the backboard—if you wait until after it bounces, you are already too late.',
          'Hover slightly further out from the wall than you think—hard shots rebound deep into the box.',
          'Slam the ball downward into the net with your front bumper or saved flip.'
        ],
        mistake: 'Parking on the ground watching the ball hit the wall first before jumping.',
        tip: 'Fast ball = bounces FAR out. Slow ball = drops tight near the crossbar.'
      },
      adhd: {
        steps: ['Judge speed: fast hit = far bounce; slow = drops tight.', 'Take off with Fast Aerial BEFORE ball hits wall.', 'Align nose with {{freeRoll}} / {{darLeft}}.', 'Slam downward into open net.'],
        doLine: 'Jump BEFORE the ball strikes the backboard.',
        dontLine: 'Never wait on the turf for the bounce to happen.',
        drill: 'Drill backboard reads in The Ultimate Warm Up.'
      }
    },
    {
      id: 'kickoff-center-control',
      title: 'Consistent Kickoff (Flip Through Center)',
      category: 'Shooting & Touches',
      difficulty: 'beginner',
      packId: 'musty-speedflip',
      combo: ['{{boost}} Straight', '1st Flip Mid-Run', 'Land Centered', '2nd {{jump}} Into Center'],
      complex: {
        concept: 'Even without a Speedflip, hitting the exact dead-center of the ball on kickoff with a second flip beats sloppy speedflippers and saves 12+ boost for immediate follow-up.',
        steps: [
          'Hold {{drive}} + {{boost}} cleanly through the first small pad in front of you.',
          'Perform a diagonal flip (or Speedflip) halfway to the ball, landing dead-center between the ball and your own net.',
          'Stop boosting ~1 car-length before contact (keeps 12 boost for recovery) and single-jump + flip with {{jump}} directly through the ball’s center mass.',
          'Aim slightly toward the side your teammate is cheating/grabbing boost.'
        ],
        mistake: 'Hitting the ball off-center on the edge—getting dunked straight into your own goal in 2 seconds.',
        tip: 'Being dead-center behind the ball matters MORE than arriving 0.1s faster off-center.'
      },
      adhd: {
        steps: ['{{boost}} straight through the first small pad.', 'Diagonal/Speedflip midway, land dead-center.', 'Save last 12 boost before impact.', 'Flip {{jump}} straight through center of ball.'],
        doLine: 'Stay dead-center between ball and your own net.',
        dontLine: 'Never hit the thin outer edge on kickoff.',
        drill: 'Practice all 3 spawn angles in Freeplay.'
      }
    },
    {
      id: 'fake-shot-outplay',
      title: 'Fake Shot & Low-Boost Outplay',
      category: 'Shooting & Touches',
      difficulty: 'intermediate',
      packId: 'freeplay',
      combo: ['Drive Full Speed', 'Sell The Shot', 'Tap {{reverse}} / Turn', 'Walk In Empty Net'],
      complex: {
        concept: 'High-rank defenders react to your car’s momentum before you ever touch the ball. Driving straight at the ball full speed and suddenly braking/turning sends them flying across the goal line.',
        steps: [
          'Approach a rolling ball toward net at fast speed so the defender expects an instant boomer or flick.',
          'About 2 car-lengths before touching the ball, tap {{reverse}} briefly or steer smoothly past the side WITHOUT touching it.',
          'Watch the goalkeeper pre-jump violently across the goal mouth.',
          'Calmly tap the ball straight into the wide-open net with zero boost required.'
        ],
        mistake: 'Trying to fake low-rank players who don’t pre-jump (just shoot cleanly past them instead).',
        tip: 'Fakes work BEST right after you’ve already scored a real power shot or flick earlier in the match.'
      },
      adhd: {
        steps: ['Drive fast at ball to sell a booming shot.', '2 car lengths out → tap {{reverse}} or dodge past.', 'Goalie flies harmlessly across net.', 'Calmly roll ball into empty goal.'],
        doLine: 'Sell the fake with real speed before braking.',
        dontLine: 'Don’t fake defenders who are sitting still waiting.',
        drill: 'Use 1 clean fake in your next 1v1 or 2v2 match.'
      }
    },

    // ==================== DEFENSE & RECOVERY (7) ====================
    {
      id: 'half-flip',
      title: 'Half-Flip (Instant 180° Recovery)',
      category: 'Defense & Recovery',
      difficulty: 'beginner',
      packId: 'freeplay',
      combo: ['L3 Down + {{jump}} x2', 'Snap L3 Up', 'Hold {{darLeft}}', 'Boost {{drive}}'],
      complex: {
        concept: 'Canceling a backflip mid-air and rolling upright with Directional Air Roll flips you 180° at full speed—essential for emergency defensive recoveries.',
        steps: [
          'Pull Left L3 Down and double-tap {{jump}} for a straight backflip.',
          'The instant your roof faces the floor (upside-down), slam L3 Up and HOLD it.',
          'While holding UP, hold {{darLeft}} (or {{darRight}}) to roll your wheels smoothly back underneath.',
          'Hold {{boost}} + {{drive}} and tap {{powerslide}} if slightly angled on landing.'
        ],
        mistake: 'Releasing the UP stick cancel too early so your car finishes backflipping into the grass.',
        tip: 'Using {{darLeft}} / {{darRight}} makes half-flips dramatically cleaner than {{freeRoll}}.'
      },
      adhd: {
        steps: ['Stick straight DOWN + double {{jump}} (backflip).', 'Upside-down? Jam L3 Up & HOLD.', 'Hold {{darLeft}} to roll wheels down.', 'Hold {{boost}} + {{drive}} away.'],
        doLine: 'Hold L3 Up until all 4 wheels land.',
        dontLine: 'Never release the cancel halfway through.',
        drill: 'Do 20 clean half-flips across Freeplay.'
      }
    },
    {
      id: 'shadow-powerslide',
      title: 'Shadow Defense & Powerslide Recovery',
      category: 'Defense & Recovery',
      difficulty: 'beginner',
      packId: 'shadow-defense',
      combo: ['{{ballCam}} ON', 'Match Speed', 'Backpost Angle', 'Micro {{powerslide}}'],
      complex: {
        concept: 'Shadowing keeps you moving parallel to the attacker toward your backpost—forcing low-percentage flicks while keeping full momentum to save top-corner shots.',
        steps: [
          'Keep {{ballCam}} ON and position slightly inside the attacker toward your backpost.',
          'Match their exact speed (~2–3 car lengths ahead) using {{drive}} and feathering {{boost}}.',
          'Use micro-taps of {{powerslide}} to tighten your turn radius cleanly without sliding out.',
          'Fake-challenge briefly to force an early flick, then jump backward/sideways with {{jump}} + {{boost}} to clear into your corner.'
        ],
        mistake: 'Stopping dead in the middle of the goal line with zero momentum.',
        tip: 'ALWAYS clear shadow saves into your side corners, never back across center.'
      },
      adhd: {
        steps: ['{{ballCam}} ON — drive parallel toward backpost.', 'Match attacker’s speed ~2 car lengths away.', 'Tiny {{powerslide}} taps to stay aligned.', 'Clear saves into your CORNER, never center.'],
        doLine: 'Keep momentum moving Momentum saves top bins.',
        dontLine: 'Never park dead-still on the goal line.',
        drill: 'Complete Shadow Defense pack (5CCE-FB29-7B05-A0B1).'
      }
    },
    {
      id: 'backpost-rotation',
      title: 'Backpost Rotation & Goal-Line Positioning',
      category: 'Defense & Recovery',
      difficulty: 'beginner',
      packId: 'save-consistency',
      combo: ['Rotate Far Post', 'Face Across Goal', 'Full Net Coverage', 'Push Forward Clear'],
      complex: {
        concept: 'Rotating to the far post (backpost) puts the entire goal line in front of your nose—meaning every single save is an easy forward drive/jump instead of an awkward backwards turn.',
        steps: [
          'When rotating back on defense, ALWAYS loop wide to the post OPPOSITE the ball (backpost).',
          'Park just inside or at the backpost facing across the goal line toward the ball—never drive up your own near-post corner into your teammate.',
          'From backpost, you see the entire play and can boost forward to cover near post, far post, AND high crossbar shots.',
          'Never jump backward from near post when a clean backpost rotation gives you a forward clear.'
        ],
        mistake: 'Driving directly down the same sideline as the ball (cutting off your defending teammate and landing awkward near-post).',
        tip: 'Backpost rotation alone carries players from Gold/Plat straight to Champ.'
      },
      adhd: {
        steps: ['Rotate to the post OPPOSITE the ball.', 'Face across the goal line (entire net in front of you).', 'Drive FORWARD into every save.', 'Never cut into your teammate’s near-post corner.'],
        doLine: 'Always approach saves moving FORWARD from backpost.',
        dontLine: 'Never follow the ball straight down your near-post line.',
        drill: 'Focus strictly on backpost rotations for 3 ranked matches.'
      }
    },
    {
      id: 'backboard-defense',
      title: 'Backboard Defense & Corner Clear',
      category: 'Defense & Recovery',
      difficulty: 'intermediate',
      packId: 'save-consistency',
      combo: ['Drive Up Backwall', 'Sit Above Crossbar', 'Read High Shot', 'Clear To Corner'],
      complex: {
        concept: 'At Champ+ ranks, high aerials, air dribbles, and double taps destroy goal-line defenders. Driving up onto your own backboard lets you intercept high threats easily with minimal boost.',
        steps: [
          'When an opponent sets up a high wall air dribble or backboard pass (and your teammate covers the goal line), drive up your backwall above the crossbar.',
          'Stay facing slightly sideways along the wall so you can jump straight across the ball’s path.',
          'Jump off the wall with {{jump}} and strike the ball firmly toward your SIDE CORNER (never straight down in front of your own net).',
          'Wave-dash down onto the ground immediately after clearing.'
        ],
        mistake: 'Jumping straight downward into the ball and accidentally pinching/passing it right into your own goal.',
        tip: 'One player on backboard + one player backpost on ground = an impenetrable defense.'
      },
      adhd: {
        steps: ['Teammate on goal line? Drive up above your crossbar.', 'Intercept high passes/air dribbles on the wall.', 'Clear firmly OUT to your side corner.', 'Wave-dash down to rotate out.'],
        doLine: 'Clear sideways into your corner from the backboard.',
        dontLine: 'Never smash the ball downward in front of your own goal.',
        drill: 'Practice backboard clears in Save Consistency.'
      }
    },
    {
      id: 'over-the-shoulder-save',
      title: 'Over-The-Shoulder Awkward Save',
      category: 'Defense & Recovery',
      difficulty: 'intermediate',
      packId: 'shadow-defense',
      combo: ['Drive Toward Net', 'Fast Aerial Back', 'Air Roll {{freeRoll}} / {{darLeft}}', 'Deflect Wide'],
      complex: {
        concept: 'Sometimes a booming shot flies straight over your head while you are retreating toward your own net. Learning to jump, lean back, and air-roll sideways to tip it over the crossbar or to the corner saves guaranteed goals.',
        steps: [
          'Do NOT slam {{reverse}} and try to turn around—keep your forward momentum driving toward your net.',
          'Perform a Fast Aerial ({{jump}} + {{boost}} + stick back) curving slightly behind the ball’s arc.',
          'Use {{freeRoll}} or {{darLeft}} to roll your roof/nose toward the corner or crossbar so your touch deflects it AWAY from goal.',
          'If close to the crossbar, a gentle upward touch onto your own backboard buys your teammate time to clear.'
        ],
        mistake: 'Hitting the brakes to turn around (killing all speed) or touching the ball straight downward into your own net.',
        tip: 'Shadow Defense pack (5CCE-FB29-7B05-A0B1) is specifically built to master this exact save.'
      },
      adhd: {
        steps: ['Shot flying over your head? DON’T brake', 'Keep speed → Fast Aerial leaning back.', 'Roll with {{freeRoll}} / {{darLeft}} to tip it to corner/crossbar.', 'Never swat it downward into your own net.'],
        doLine: 'Use your existing speed to fly up and tip it wide.',
        dontLine: 'Never stop dead and try to do a 3-point turn.',
        drill: 'Run Shadow Defense pack (5CCE-FB29-7B05-A0B1) daily.'
      }
    },
    {
      id: 'nose-down-wall-recovery',
      title: 'Nose-Down Wall Recovery (Zero Gravity Stall)',
      category: 'Defense & Recovery',
      difficulty: 'beginner',
      packId: 'freeplay',
      combo: ['Land On Wall', 'Roll Nose DOWN', 'Gravity Accelerates', 'Wave Dash Turf'],
      complex: {
        concept: 'If you get bumped onto a wall and land pointing UPWARD, gravity fights you and brings your car to a crawl. Always air-roll so your nose points DOWNWARD onto the wall—gravity launches you straight back into the play.',
        steps: [
          'Whenever you fly into the opponent’s backboard or side wall after a shot, immediately hold {{freeRoll}} / {{darLeft}}.',
          'Orient all 4 wheels flat to the wall with your NOSE pointing straight DOWN toward the grass.',
          'Hold {{powerslide}} for 0.1s on impact + hold {{drive}} to accelerate straight down the wall with gravity.',
          'Hit a clean Curve Dash or Wave Dash off the bottom curve back to defense in 1 second flat.'
        ],
        mistake: 'Landing nose-up on the opponent’s backboard and slowly sliding backward while they score an open counterattack.',
        tip: 'Nose-down wall landings shave 2 full seconds off every missed shot recovery.'
      },
      adhd: {
        steps: ['Flying into the backboard after a shot?', 'Roll with {{freeRoll}} so NOSE points DOWN.', 'Land 4-wheels flat + hold {{drive}}.', 'Wave-dash off bottom curve back to defense'],
        doLine: 'Always land on walls pointing DOWNWARD.',
        dontLine: 'Never land nose-up fighting gravity.',
        drill: 'Practice nose-down backboard recoveries after every Freeplay shot.'
      }
    },
    {
      id: 'demo-dodge-survival',
      title: 'Demo Dodge & Boost-Starve Survival',
      category: 'Defense & Recovery',
      difficulty: 'beginner',
      packId: 'freeplay',
      combo: ['Hear Engine Audio', 'Single Micro {{jump}}', 'Stay On Goal Line', 'Grab 12-Pads'],
      complex: {
        concept: 'Aggressive teams hunt demos on your goal line while starving your corner boost. Listening for supersonic engine audio and doing a single low hop dodges demos cleanly without launching yourself out of position.',
        steps: [
          'Listen closely for the high-pitched supersonic boost/engine rush behind or beside you (never rely on visuals alone when {{ballCam}} is locked on the ball).',
          'Tap ONE short {{jump}} straight up—do NOT double-jump or flip away from your goal.',
          'Let the demo-hunter fly harmlessly underneath you, land cleanly back on the goal line with {{powerslide}}, and make the save.',
          'When boost-starved, grab the 2 small pads right in front of your goal mouth (24 boost = plenty to save any shot).'
        ],
        mistake: 'Panic-flipping sideways out of the net to dodge a demo—leaving the goal completely empty anyway.',
        tip: 'Play with game audio clear—you can hear incoming demo cars 1 full second before they hit you.'
      },
      adhd: {
        steps: ['Hear a supersonic car rushing you?', 'Tap ONE tiny {{jump}} straight up (don’t flip).', 'Demo hunter flies harmlessly underneath.', 'Land back on post + grab 2 goal-line small pads.'],
        doLine: 'One small straight hop keeps you in position to save.',
        dontLine: 'Never flip out of the net trying to dodge a demo.',
        drill: 'Listen for engine cues during defense in ranked.'
      }
    }
  ],

  packs: [
    {
      id: 'ultimate-warmup',
      name: 'The Ultimate Warm Up (Hinata)',
      code: 'FA24-B2B7-2E8E-193B',
      featured: true,
      tag: 'Daily Essential',
      desc: '50-shot all-rounder covering fast aerials, ground power shots, wall hits, backboard reads, and redirects.'
    },
    {
      id: 'musty-speedflip',
      name: 'Musty Speedflip Training',
      code: 'A503-264C-A7EB-D282',
      featured: true,
      tag: 'Speedflip Test',
      desc: 'The gold-standard timer test for true diagonal flip-cancel speedflips. Wait 0.5s after reset before driving'
    },
    {
      id: 'wall-airdribble',
      name: 'Wall to Air Dribble',
      code: '5A65-4073-F310-5495',
      featured: false,
      tag: 'Air Dribbles & Resets',
      desc: 'Clean rolling wall setups ideal for drilling soft first touches, air dribbles, ceiling shots, and flip resets.'
    },
    {
      id: 'shooting-consistency',
      name: 'Shooting Consistency',
      code: '6CF3-4C0B-32B4-1AC7',
      featured: false,
      tag: 'Power Shots',
      desc: 'High-percentage open nets, half-volleys, and booming top-corner power shots.'
    },
    {
      id: 'shadow-defense',
      name: 'Shadow Defense (Why You Suck)',
      code: '5CCE-FB29-7B05-A0B1',
      featured: false,
      tag: 'Defense',
      desc: 'Awkward over-the-shoulder saves and backpost corner clears under pressure.'
    },
    {
      id: 'save-consistency',
      name: 'Save Consistency (Joey)',
      code: '5ED2-0D32-270A-3266',
      featured: false,
      tag: 'Fast Saves',
      desc: 'Competitive-speed shots forcing fast aerials, backboard clears, and corner saves.'
    },
    {
      id: 'rings',
      name: "Lethamyr's Giant Rings / Pillars",
      code: 'Steam Workshop / BakkesMod (or Pillars Map)',
      featured: false,
      tag: 'DAR Control',
      desc: 'Best environment to master continuous Directional Air Roll micro-adjustments. Console players: use Freeplay Pillars map.'
    },
    {
      id: 'freeplay',
      name: 'Freeplay Ball-Chasing & Recoveries',
      code: 'In-Game Freeplay (Unlimited Boost)',
      featured: false,
      tag: 'Speed & Flow',
      desc: 'Chain wave dashes, half-flips, zap dashes, 45° flicks, bounce dribbles, and supersonic powerslide cuts.'
    }
  ],

  routines: {
    warmup15: {
      name: '15m Ranked Warmup',
      subtitle: 'Quickly wake up your stick control, aerial launches, and recovery binds.',
      items: [
        {
          title: 'Freeplay Recovery Flow',
          time: '5 min',
          packCode: 'Freeplay',
          desc: 'Boom the ball hard and chase at max speed: chain half-flips ({{darLeft}}), wall wave-dashes, and {{powerslide}} landings.'
        },
        {
          title: 'The Ultimate Warm Up (First 15 Shots)',
          time: '6 min',
          packCode: 'FA24-B2B7-2E8E-193B',
          desc: 'Focus on zero-backflip Fast Aerials (release stick before 2nd {{jump}}) and clean booming contact.'
        },
        {
          title: 'Speedflip Kickoff Check',
          time: '4 min',
          packCode: 'A503-264C-A7EB-D282',
          desc: 'Hit 5 consecutive clean touches on Musty’s Speedflip pack while holding {{boost}} the full time.'
        }
      ]
    },
    aerial30: {
      name: '30m Aerial & DAR Grind',
      subtitle: 'Unlock clean Directional Air Roll, wall air dribbles, and flip resets.',
      items: [
        {
          title: 'DAR Rings / Pillars Control',
          time: '10 min',
          packCode: 'Workshop / Pillars',
          desc: 'Hold {{darLeft}} nonstop; keep stick neutral and make micro-taps only when your roof faces you.'
        },
        {
          title: 'Wall-to-Air Dribble Consistency',
          time: '10 min',
          packCode: '5A65-4073-F310-5495',
          desc: 'Focus purely on matching ball speed on the wall and releasing {{boost}} on your first aerial touch.'
        },
        {
          title: 'Flip Reset & Double-Tap Practice',
          time: '10 min',
          packCode: '5A65-4073-F310-5495',
          desc: 'Pop higher, roll upside-down, release {{drive}}/{{reverse}} on wheel slap, pause 0.3s, then flip with {{jump}}.'
        }
      ]
    },
    ranked45: {
      name: '45m Complete Rank-Up Block',
      subtitle: 'Balanced mechanical + defensive training for climbing ranks fast.',
      items: [
        {
          title: 'Freeplay Speed + 45° Flicks',
          time: '10 min',
          packCode: 'Freeplay',
          desc: '5m supersonic recoveries (wave dashes + half-flips) + 5m scoring clean 45° flicks with {{ballCam}} OFF.'
        },
        {
          title: 'Shooting Consistency',
          time: '12 min',
          packCode: '6CF3-4C0B-32B4-1AC7',
          desc: 'Aim top corners at 95+ kph with zero bounces. Repeat any shot you miss until you score it twice cleanly.'
        },
        {
          title: 'Shadow Defense & Awkward Saves',
          time: '10 min',
          packCode: '5CCE-FB29-7B05-A0B1',
          desc: 'Clear every save safely into the side corner using fast aerials and smooth {{powerslide}} recoveries.'
        },
        {
          title: 'Mechanics Focus (Speedflip or Air Dribble)',
          time: '13 min',
          packCode: '5A65-4073-F310-5495',
          desc: 'Spend the final block grinding your single weakest mechanic from the Skill Book.'
        }
      ]
    }
  }
};
