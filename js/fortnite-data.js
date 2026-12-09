/* NeonGuide — Fortnite KBM Data (60 Masterclass & MarrentM-Style Skills) */
window.FN_DATA = {
  bindFields: [
    { key: 'wall', label: 'Wall', required: true, placeholder: 'MB4 / Q' },
    { key: 'floor', label: 'Floor', required: true, placeholder: 'C / E' },
    { key: 'ramp', label: 'Ramp / Stair', required: true, placeholder: 'MB5 / V' },
    { key: 'cone', label: 'Cone / Roof', required: true, placeholder: 'L-Shift' },
    { key: 'edit', label: 'Edit', required: true, placeholder: 'F / E' },
    { key: 'selectEdit', label: 'Select Edit Tile', required: true, placeholder: 'LMB' },
    { key: 'reset', label: 'Reset Edit', required: true, placeholder: 'MWheelDown' },
    { key: 'shotgun', label: 'Shotgun', required: true, placeholder: 'Q / 2' },
    { key: 'spray', label: 'SMG / AR', required: true, placeholder: '3 / R' },
    { key: 'pickaxe', label: 'Pickaxe', required: true, placeholder: '1 / Tab' },
    { key: 'jump', label: 'Jump', required: true, placeholder: 'Space' },
    { key: 'crouch', label: 'Crouch', required: true, placeholder: 'L-Ctrl' },
    { key: 'sprint', label: 'Sprint', required: false, placeholder: 'Caps / L-Alt' },
    { key: 'use', label: 'Use / Interact', required: false, placeholder: 'MWheelUp / E' },
    { key: 'reload', label: 'Reload', required: false, placeholder: 'R' },
    { key: 'utility', label: 'Heals / Utility', required: false, placeholder: '4 / Z' }
  ],

  presets: {
    proOptimal: {
      name: 'Optimal Pro KBM',
      binds: {
        wall: 'MB4', floor: 'C', ramp: 'MB5', cone: 'L-Shift',
        edit: 'F', selectEdit: 'LMB', reset: 'MWheelDown',
        shotgun: 'Q', spray: '3', pickaxe: '1', jump: 'Space',
        crouch: 'L-Ctrl', sprint: 'Caps', use: 'MWheelUp', reload: 'R', utility: '4'
      }
    },
    classicKBM: {
      name: 'Classic Q/E/F KBM',
      binds: {
        wall: 'Q', floor: 'X', ramp: 'C', cone: 'L-Shift',
        edit: 'E', selectEdit: 'LMB', reset: 'MWheelDown',
        shotgun: '2', spray: '3', pickaxe: '1', jump: 'Space',
        crouch: 'L-Ctrl', sprint: 'L-Alt', use: 'F', reload: 'R', utility: '4'
      }
    }
  },

  categories: [
    'All',
    'Edit Resets',
    'Retakes',
    'Pre-Fires',
    'Escape Pressure',
    'Piece Control',
    'Peeks & Fighting',
    'Box Fighting & Exploits',
    'Tarp & Endgame'
  ],

  skills: [
    // ==================== EDIT RESETS (8) ====================
    {
      id: 'scroll-reset-bait',
      title: 'Instant Scroll Wheel Reset & Bait',
      category: 'Edit Resets',
      difficulty: 'beginner',
      mapId: 'mech-v3',
      combo: ['{{edit}} Corner', '{{shotgun}}', '{{reset}} Bait', '{{edit}} + Shoot'],
      complex: {
        concept: 'Scroll wheel reset closes an edited wall in one flick. Opening a safe right-hand edit and immediately resetting baits impatient opponents into firing their shotgun at your newly closed wall, giving you a free counter-window.',
        steps: [
          'Stand left of center behind your wall so your body stays fully covered.',
          'Press {{edit}} and open a top-right 3-tile peanut butter edit, then pull {{shotgun}}.',
          'If they stare directly at you with a shotgun ready, do NOT swing wide—flick {{reset}} instantly.',
          'The millisecond their pellets hit your closed wall, re-open with {{edit}}, shoot {{shotgun}}, and flick {{reset}}.'
        ],
        mistake: 'Jumping wide into the edit before checking whether the opponent is pre-aiming you.',
        tip: 'Keep your crosshair parked on the closest tile seam so the re-edit requires minimal mouse movement.'
      },
      adhd: {
        steps: ['{{edit}} top-right corner from left cover.', 'Pull {{shotgun}} — enemy staring? Instant {{reset}}.', 'Hear their shot hit wall → re-open {{edit}}.', 'Fire {{shotgun}} → instant {{reset}}.'],
        doLine: 'Reset BEFORE they shoot; punish their cooldown.',
        dontLine: 'Never swing wide while they pre-aim your window.',
        drill: '20 open-bait-reset reps in Mechanics Training V3.'
      }
    },
    {
      id: 'double-triple-reset',
      title: 'Double & Triple Edit Reset Chaining',
      category: 'Edit Resets',
      difficulty: 'intermediate',
      mapId: 'mech-v3',
      combo: ['{{edit}} Floor', '{{edit}} Cone', '{{reset}} Cone', '{{reset}} Floor'],
      complex: {
        concept: 'Chaining floor-cone edits and resets builds clean crosshair discipline and blueprint reach. Keeping a build blueprint out extends your edit distance compared to holding a gun.',
        steps: [
          'Ramp up with {{floor}} + {{cone}} overhead while keeping smooth forward movement.',
          'Aim near the inner tile intersection and press {{edit}} on the floor, then {{edit}} on the cone.',
          'To bait height or lock an opponent above you, flick {{reset}} on the cone then {{reset}} on the floor without stopping.',
          'Keep {{wall}} or {{cone}} blueprint out during long chains so you never lose edit range.'
        ],
        mistake: 'Swiping the mouse across half the mousepad for every tile, breaking rhythm and aim.',
        tip: 'Practice at 80% speed in Mechanics Training V3 with zero misses before pushing max speed.'
      },
      adhd: {
        steps: ['Place {{floor}} + {{cone}} above your ramp.', 'Tiny crosshair circle: {{edit}} floor → {{edit}} cone.', 'Keep blueprint out for longer edit reach.', 'Flick {{reset}} fast to close behind you.'],
        doLine: 'Draw tiny micro-circles on tile seams.',
        dontLine: 'Don’t drag your mouse across the whole tile.',
        drill: '5 mins of Edit + Reset tunnels in Mechanics Training V3.'
      }
    },
    {
      id: 'crouch-reset-peek',
      title: 'Crouch-Reset Peek (Zero Exposure)',
      category: 'Edit Resets',
      difficulty: 'intermediate',
      mapId: 'mech-v3',
      combo: ['{{crouch}} Behind Wall', '{{edit}} Window', 'Stand + {{shotgun}}', '{{crouch}} + {{reset}}'],
      complex: {
        concept: 'Combining crouch height changes with instant scroll resets makes your head visible for less than 150ms, turning standard window fights into nearly unhittable peeks.',
        steps: [
          'Press {{crouch}} slightly left of a center window spot while holding {{shotgun}}.',
          'Open the window with {{edit}} while still crouched so your head stays below the opening.',
          'Uncrouch (or tap jump) to pop your head up for one frame, fire {{shotgun}}, and immediately press {{crouch}} + flick {{reset}}.',
          'Step back slightly so your character stays tight behind cover during the reset.'
        ],
        mistake: 'Standing upright during the edit animation, letting the opponent headshot you before your gun pulls out.',
        tip: 'Works best on brick or metal walls where opponents cannot easily track your crouch through cracks.'
      },
      adhd: {
        steps: ['Hit {{crouch}} behind your wall.', '{{edit}} window while staying crouched.', 'Pop up + shoot {{shotgun}}.', 'Instant {{crouch}} + {{reset}}.'],
        doLine: 'Edit while crouched so your head never shows early.',
        dontLine: 'Don’t stay standing after firing.',
        drill: '15 crouch-window-reset shots on bots in Mechanics V3.'
      }
    },
    {
      id: 'reset-through-window-bait',
      title: 'Window Reset-Hold Fake',
      category: 'Edit Resets',
      difficulty: 'intermediate',
      mapId: 'turtle',
      combo: ['{{edit}} Window', 'Hold Pre-Edit', 'Confirm Fake', '{{reset}} + Re-Open'],
      complex: {
        concept: 'Holding your edit selection for half a second lets you read the opponent’s movement through the blue tiles. Canceling or resetting immediately tricks aggressive players into committing to a bad angle.',
        steps: [
          'Press {{edit}} and highlight a center window without confirming immediately.',
          'Track where the opponent sprints through the translucent blue tiles.',
          'Confirm the window, immediately flick {{reset}} to force their pre-fire or wall-swing.',
          'Once they whiff, open the opposite top-right corner with {{edit}} and punish with {{shotgun}}.'
        ],
        mistake: 'Holding the blue edit screen while standing dead-still in front of a low-HP wall they are about to break.',
        tip: 'Only hold edit peeks on fresh/healthy builds (100+ HP).'
      },
      adhd: {
        steps: ['Hold {{edit}} blue tiles to track enemy movement.', 'Confirm window → instant {{reset}} to bait shot.', 'Switch to top-right {{edit}} corner.', 'Punish with {{shotgun}}.'],
        doLine: 'Use blue edit tiles to track before committing.',
        dontLine: 'Don’t hold edits on 1-shot weak walls.',
        drill: 'Use 5 window-reset baits in Martoz Turtle Fights.'
      }
    },
    {
      id: 'floor-cone-drop-reset',
      title: 'Floor-Cone Fake Drop Reset',
      category: 'Edit Resets',
      difficulty: 'beginner',
      mapId: 'mech-v3',
      combo: ['{{edit}} Floor + Cone', 'Bait Look Up', '{{reset}} Both', 'Side Angle'],
      complex: {
        concept: 'When you sit directly above an opponent’s box, opening your floor and cone makes them aim straight up. Immediately resetting traps them looking at the ceiling while you drop beside their box for a free wall take.',
        steps: [
          'Stand on the edge of your {{floor}} + {{cone}} directly above an enemy box.',
          'Press {{edit}} on the floor and cone to open one tile—stay on the uncut corner so you do NOT fall in.',
          'Wait 0.2s for the opponent to aim straight up, then flick {{reset}} on both pieces.',
          'Drop off the side of their box instead and pressure their side wall with {{pickaxe}} / {{shotgun}}.'
        ],
        mistake: 'Editing the tile right under your own feet and accidentally dropping into a 50/50 inside their box.',
        tip: 'Always edit the tile furthest from your feet when baiting from height.'
      },
      adhd: {
        steps: ['Stand on the edge of your {{floor}} + {{cone}}.', '{{edit}} the opposite corner open (don’t fall in).', 'Enemy looks up → flick {{reset}}.', 'Drop outside their side wall instead.'],
        doLine: 'Edit the far corner so you stay in control.',
        dontLine: 'Never fall straight into an enemy box blindly.',
        drill: '10 fake-drop resets in Mechanics Training V3.'
      }
    },
    {
      id: 'blueprint-reset-hold',
      title: 'Blueprint Reset Into Instant Turbo-Wall',
      category: 'Edit Resets',
      difficulty: 'beginner',
      mapId: 'turtle',
      combo: ['{{shotgun}} Shoot', '{{reset}} Scroll', 'Hold {{wall}}', 'Strafe Back'],
      complex: {
        concept: 'Scroll-wheel resetting leaves your wall at very low starting HP for the first second. Immediately holding your wall bind after scrolling ensures that if the opponent shoots the newly reset wall, turbo-build catches it instantly.',
        steps: [
          'Fire your {{shotgun}} through an open right-hand edit.',
          'Flick {{reset}} to close the wall immediately after shooting.',
          'Keep holding left-click with {{wall}} active for 0.4s in case the opponent shoots or sprays your fresh reset.',
          'Once safe, switch back to {{shotgun}} or expand diagonally.'
        ],
        mistake: 'Scrolling {{reset}} and relaxing while holding your shotgun—letting an SMG spray bleed right through the fresh 1-HP reset wall.',
        tip: 'Make Shoot → {{reset}} → brief {{wall}} hold one automatic muscle-memory rhythm.'
      },
      adhd: {
        steps: ['Fire {{shotgun}} through your edit.', 'Instant {{reset}} flick.', 'Tap & hold {{wall}} briefly to block bleed-through.', 'Swap back to {{shotgun}} or re-box.'],
        doLine: 'Always turbo-hold after resetting against SMG sprayers.',
        dontLine: 'Don’t trust a fresh reset wall to tank spray alone.',
        drill: 'Practice shoot → reset → hold wall in Turtle Fights.'
      }
    },
    {
      id: 'side-wall-reset-trap',
      title: 'Side-Wall Reset Trap (Catch W-Keyers)',
      category: 'Edit Resets',
      difficulty: 'intermediate',
      mapId: 'piece-v3',
      combo: ['Leave Side Open', 'Enemy Enters', '{{reset}} Wall Behind', '{{edit}} + {{shotgun}}'],
      complex: {
        concept: 'Instead of closing every doorway behind you when escaping a box, leave an edited arch open as bait. The instant an aggressive player runs through it, flick reset behind them to cut off their exit.',
        steps: [
          'Edit an arch or peanut butter out of your box with {{edit}} and expand into Box 2.',
          'Place a {{cone}} inside Box 1 before backing into Box 2—leave the connecting wall open.',
          'Wait for the opponent to sprint into Box 1 chasing you; the instant they cross the threshold, flick {{reset}} on the wall.',
          'Now they stand on YOUR cone surrounded by YOUR walls—open a right-hand {{edit}} and pump with {{shotgun}}.'
        ],
        mistake: 'Letting them run too far forward so they phase through your reset wall into Box 2.',
        tip: 'Reset half a second EARLY—if they are inside Box 1, the wall slams shut cleanly in front of their face.'
      },
      adhd: {
        steps: ['Drop {{cone}} in Box 1, {{edit}} out to Box 2.', 'Leave doorway open as bait.', 'Enemy chases in → flick {{reset}}.', 'You own every piece → {{edit}} + {{shotgun}}.'],
        doLine: 'Reset slightly early so they can’t phase through.',
        dontLine: 'Don’t bait without placing a cone in Box 1 first.',
        drill: 'Set up 5 reset traps in Piece Control V3.'
      }
    },
    {
      id: 'multi-tile-flick-reset',
      title: 'Low-Travel Crosshair Edit Reset',
      category: 'Edit Resets',
      difficulty: 'beginner',
      mapId: 'mech-v3',
      combo: ['Aim Center Seam', 'Micro Drag {{edit}}', 'Zero Overshoot', '{{reset}}'],
      complex: {
        concept: 'Fast editors are not moving their wrists faster—they draw smaller shapes. Starting and ending every 3-tile or 4-tile edit on the inner corners cuts your edit time in half and keeps your crosshair near head level.',
        steps: [
          'Stand facing a wall in Mechanics Training V3 at normal fighting distance (1 tile back).',
          'Press {{edit}} on the top-middle tile, drag slightly right and down just across the border of the corner and middle-right tiles—never to the outer edges.',
          'Confirm and immediately flick {{reset}} without letting your crosshair drop to the floor.',
          'Repeat on left-side arches, windows, and floor-cone combos keeping every drag inside a tiny invisible box.'
        ],
        mistake: 'Dragging all the way to the ceiling/floor edges of tiles, leaving your crosshair staring at the ground after confirming.',
        tip: 'If your crosshair ends at head height after every edit, your shotgun aim instantly improves.'
      },
      adhd: {
        steps: ['Start {{edit}} on inner tile borders only.', 'Draw tiny micro-lines (touch corners, not outer edges).', 'Keep crosshair at head height.', 'Flick {{reset}} smoothly without overshooting.'],
        doLine: 'Keep every edit drag inside a tiny inner box.',
        dontLine: 'Don’t whip your crosshair down to the floor.',
        drill: '3 mins slow-motion crosshair placement in Mechanics V3.'
      }
    },

    // ==================== RETAKES (9) ====================
    {
      id: 'protected-cone-retake',
      title: 'Protected Cone-Jump Highground Retake',
      category: 'Retakes',
      difficulty: 'intermediate',
      mapId: 'mech-v3',
      combo: ['{{cone}} Above', '{{jump}} Side', '{{wall}} High', '{{floor}} + {{ramp}}'],
      complex: {
        concept: 'Whenever an opponent sits directly above your ramp, a naked side jump gets you beamed. Placing a high wall mid-air and catching yourself with floor-ramp blocks height while claiming two layers safely.',
        steps: [
          'Run up your {{ramp}} with a {{cone}} placed at the tip to block shots from above.',
          'Near the top third of the ramp, jump out around the cone to the right or left.',
          'Mid-air, look slightly up-forward to place a protective high {{wall}}, then flick down to land on {{floor}} + {{ramp}}.',
          'Immediately place another {{cone}} above your new ramp or edit through the high wall with {{edit}}.'
        ],
        mistake: 'Jumping from the bottom of the ramp (bumping your head on the cone) or skipping the high wall.',
        tip: 'Jump near the top edge of your ramp so you always land ON TOP of your new stair.'
      },
      adhd: {
        steps: ['Cap your {{ramp}} with a {{cone}}.', 'Jump off the top side edge around it.', 'Mid-air: snap high {{wall}} to block height.', 'Look down: catch with {{floor}} + {{ramp}}.'],
        doLine: 'Jump near the TOP edge of your ramp.',
        dontLine: 'Never side-jump naked without a high wall.',
        drill: '15 left + 15 right protected cone jumps in Mechanics V3.'
      }
    },
    {
      id: 'thwifo-ramp-flip',
      title: 'Thwifo Cone & 180° Protected Turn',
      category: 'Retakes',
      difficulty: 'beginner',
      mapId: 'freebuild',
      combo: ['{{ramp}} Up', 'Spin 180°', '{{wall}} x2', '{{cone}} + {{ramp}}'],
      complex: {
        concept: 'The Thwifo Cone is the safest 180-degree direction reversal in Fortnite. It shuts down height players tracking your back while flipping your momentum cleanly onto the opposite grid.',
        steps: [
          'Ramp up with {{ramp}} while pressured from behind/above.',
          'Jump near the top of your ramp and whip your camera 180° slightly upward.',
          'Hold turbo-build on {{wall}} mid-spin to place two stacked walls behind your ramp, then tap {{cone}} on top of the upper wall.',
          'Catch yourself on a fresh {{ramp}} facing the new direction and keep climbing.'
        ],
        mistake: 'Spinning after landing instead of mid-air, exposing your entire back to height spray.',
        tip: 'A 45° upward flick while spinning places both walls and the high cone reliably.'
      },
      adhd: {
        steps: ['Run up {{ramp}}, jump near the top.', 'Whip 180° holding {{wall}} (2 stacked walls).', 'Tap {{cone}} on top of the high wall.', 'Land on a new {{ramp}} going the opposite way.'],
        doLine: 'Look slightly UP mid-spin so the high cone snaps.',
        dontLine: 'Don’t stop moving on touchdown.',
        drill: 'Chain 10 Thwifo cones back-to-back in Freebuild.'
      }
    },
    {
      id: 'high-wall-sidejump',
      title: 'High-Wall {{jump}} Side Into Full Box',
      category: 'Retakes',
      difficulty: 'advanced',
      mapId: 'piece-v3',
      combo: ['{{cone}} Overhead', '{{jump}} Side', '{{wall}} x2 High', '{{edit}} + {{shotgun}}'],
      complex: {
        concept: 'Turns a defensive side jump into instant offensive piece control. Sweeping two high walls around the upper grid traps any height player who drops down to contest you.',
        steps: [
          'Approach your overhead {{cone}} and side-jump to the right (setting up a right-hand peek).',
          'At jump apex, sweep {{wall}} across the front AND side upper tiles (L-shape), then land cleanly on {{floor}}.',
          'Pause 0.2s—if the enemy stayed high, ramp up with {{ramp}}. If they dropped behind your wall, press {{edit}} for a window or top-right corner.',
          'Slide a {{cone}} in, fire {{shotgun}}, and flick {{reset}}.'
        ],
        mistake: 'Panic-placing a ramp over your head when landing—always catch with {{floor}} first.',
        tip: 'Favor jumping to the side that gives you a natural right-hand edit angle.'
      },
      adhd: {
        steps: ['Side-jump right around your {{cone}}.', 'Sweep high {{wall}} (front + side) at peak.', 'Land on {{floor}} (no panic ramp).', 'Enemy dropped? {{edit}} → {{shotgun}} → {{reset}}.'],
        doLine: 'Catch with Floor first so you keep every option open.',
        dontLine: 'Don’t Harry Potter yourself under your own ramp.',
        drill: '15 high-wall side jumps in Piece Control V3.'
      }
    },
    {
      id: 'double-ramp-cone-flip',
      title: 'Double-Ramp Protected Cone Flip',
      category: 'Retakes',
      difficulty: 'beginner',
      mapId: 'freebuild',
      combo: ['{{ramp}} Above + Below', '{{cone}} Tip', '{{edit}} 2 Tiles', 'Keep Climbing'],
      complex: {
        concept: 'Running double ramps (one under your feet, one over your head) protects your front and head simultaneously. Capping the top ramp with a cone and editing two tiles turns it into an armored stairway.',
        steps: [
          'Place a {{ramp}} under your feet and a second {{ramp}} directly above your head.',
          'As you reach the top, place a {{cone}} at the end of your upper ramp.',
          'Press {{edit}} and drag through the two right-hand tiles of the cone (turning it into a ramp) OR edit a single corner and side-jump out.',
          'Place a {{wall}} on the exposed side and repeat upward.'
        ],
        mistake: 'Forgetting to place the upper ramp early, leaving a wide open gap for height to beam your head.',
        tip: 'Look slightly downward for your foot ramp, then flick up-forward for the roof ramp in one smooth beat.'
      },
      adhd: {
        steps: ['Double-{{ramp}} (under feet + over head).', 'Cap the upper ramp with {{cone}}.', '{{edit}} two tiles of the cone to keep moving.', 'Protect the open side with {{wall}}.'],
        doLine: 'Keep the upper ramp placed ahead of your head.',
        dontLine: 'Don’t single-ramp straight at height.',
        drill: 'Freebuild 5 layers up using double-ramp cone flips.'
      }
    },
    {
      id: 'sway-elevated-retake',
      title: 'Elevated Cone-Floor Retake',
      category: 'Retakes',
      difficulty: 'advanced',
      mapId: 'freebuild',
      combo: ['{{cone}} Above', '{{edit}} Single Tile', '{{floor}} + {{cone}} Jump', '{{ramp}} Flip'],
      complex: {
        concept: 'Editing a single tile of an overhead cone lets you stay sheltered while jumping straight up onto a new layer with a wall and ramp protecting your back—great for changing direction rapidly.',
        steps: [
          'Ramp up with {{ramp}}, place a {{cone}} above you, and press {{edit}} on the front-left tile.',
          'Run halfway through the edited cone, look up-right, and place a {{wall}} + {{cone}} above your head.',
          'Jump to the right catching yourself with {{floor}} + {{ramp}} while placing a protective {{wall}} behind you.',
          'Edit through your overhead {{cone}} with {{edit}} or chain into protected 90s.'
        ],
        mistake: 'Editing two tiles instead of one, which removes the overhead cover before you jump.',
        tip: 'Use {{sprint}} just before the side-hop to clear the tile cleanly without slowing down.'
      },
      adhd: {
        steps: ['{{ramp}} up → {{cone}} above → {{edit}} 1 tile.', 'Place protective {{wall}} + high {{cone}}.', 'Jump out onto {{floor}} + {{ramp}}.', 'Edit through or crank 90s.'],
        doLine: 'Edit ONLY 1 tile to keep cover over your head.',
        dontLine: 'Don’t lose sprint momentum during the hop.',
        drill: 'Chain 8 elevated cone-floor retakes in Freebuild.'
      }
    },
    {
      id: 'bizzle-diagonal-sidejump',
      title: 'Protected Diagonal {{jump}} Side (Low-Mats)',
      category: 'Retakes',
      difficulty: 'intermediate',
      mapId: 'mech-v3',
      combo: ['{{cone}} Overhead', 'Jump Out', '{{wall}} Back', '{{floor}} Catch'],
      complex: {
        concept: 'In competitive matches you cannot waste 300 mats on flashy retakes. This low-mat diagonal side jump uses just 3 builds (cone, single wall, floor) to safely step out from under height.',
        steps: [
          'Cap your ramp with a {{cone}} so height cannot shoot straight down.',
          'Jump diagonally out around the cone while turning 90° toward the opponent’s height angle.',
          'Place one {{wall}} blocking their line of sight and catch yourself on a single {{floor}}.',
          'Immediately box up or place a {{ramp}} to keep climbing depending on your mat count.'
        ],
        mistake: 'Spamming 4 unnecessary walls around yourself in mid-air and burning 80 mats on one jump.',
        tip: 'Track where the opponent actually is—only build walls on the exact angle they can shoot.'
      },
      adhd: {
        steps: ['Cap ramp with {{cone}}.', 'Jump diagonally out around it.', 'Place 1 {{wall}} toward enemy + {{floor}} under feet.', 'Ramp up or box based on mats.'],
        doLine: 'Build only the exact wall blocking their angle.',
        dontLine: 'Don’t waste 100 mats spinning in circles.',
        drill: 'Practice 20 low-mat 3-piece side jumps in Mechanics V3.'
      }
    },
    {
      id: 'cone-stair-fake-reverse',
      title: 'Stair-Cone Fake Reverse Retake',
      category: 'Retakes',
      difficulty: 'intermediate',
      mapId: 'freebuild',
      combo: ['{{ramp}} Up', '{{cone}} Front', 'Fake Left → Spin Right', '{{wall}} + {{ramp}}'],
      complex: {
        concept: 'Good height players predict standard side jumps and pre-aim your exit. Stepping left briefly before snapping 180° right with a wall-ramp breaks their crosshair tracking completely.',
        steps: [
          'Ramp up with {{ramp}} and cap the top with {{cone}}.',
          'Angle slightly left as if you are going to side-jump left—wait half a beat so height aims left.',
          'Instantly whip right 180°, place {{wall}} behind your back, and ramp up the opposite side with {{ramp}} + {{cone}}.',
          'Take height uncontested while they stare at the empty left grid.'
        ],
        mistake: 'Committing too far off the left edge so you fall off your ramp before spinning.',
        tip: 'Stay near the middle third of the ramp when faking direction.'
      },
      adhd: {
        steps: ['{{ramp}} up + cap with {{cone}}.', 'Angle left for 0.2s to pull height’s aim.', 'Whip 180° right → place {{wall}} + {{ramp}}.', 'Claim height on the open side.'],
        doLine: 'Fake from the center of your ramp so you don’t slip off.',
        dontLine: 'Don’t do the same predictable side jump twice in a row.',
        drill: 'Alternate left/right fake reverses 10x in Freebuild.'
      }
    },
    {
      id: 'double-edit-protected-90s',
      title: 'Double-Edit Into Protected 90s',
      category: 'Retakes',
      difficulty: 'beginner',
      mapId: 'mech-v3',
      combo: ['{{edit}} Floor + Cone', '{{wall}} Wrap', '{{floor}} + {{ramp}}', 'Repeat x2'],
      complex: {
        concept: 'Once you break free from an opponent’s cone with a double edit, rapid protected 90s are still the fastest vertical climb in Fortnite to reclaim highground.',
        steps: [
          'Place {{floor}} + {{cone}} above your ramp and clean-edit through both with {{edit}}.',
          'Hold W and hug the left edge of your ramp (for right-turn 90s) so you get a phase-boost upward.',
          'Sweep {{wall}} front and right, jump, and place {{floor}} + {{ramp}} under your feet in one fluid motion.',
          'Cap at 2–3 consecutive 90s before jump-fatigue slows you down, then ramp straight out.'
        ],
        mistake: 'Hitting the right wall face-first (losing all sprint speed) or doing 4+ 90s in a row into jump fatigue.',
        tip: 'Only do 2 clean 90s, run one full ramp tile to reset jump fatigue, then 90 again.'
      },
      adhd: {
        steps: ['Double-{{edit}} your {{floor}} + {{cone}}.', 'Hug the far edge of the ramp (don’t hit wall).', 'Sweep {{wall}} → jump → {{floor}} + {{ramp}}.', 'Max 2–3 90s, then run 1 ramp to reset jump fatigue.'],
        doLine: 'Hug the open side of your ramp to keep max speed.',
        dontLine: 'Never slam your face into your own 90 wall.',
        drill: 'Do 5 sets of Double-Edit → 2 Protected 90s in Mechanics V3.'
      }
    },
    {
      id: 'waterfall-drop-catch',
      title: 'Low-Mats Waterfall Drop & Catch',
      category: 'Retakes',
      difficulty: 'beginner',
      mapId: 'freebuild',
      combo: ['Drop Off Height', 'Hold {{wall}} Down', 'Catch {{floor}}', 'Instant Box'],
      complex: {
        concept: 'When a build fight goes too high and gets chopped out (or storm pulls low), dropping safely via a waterfall saves you from fall damage using minimal materials.',
        steps: [
          'Walk off the edge of a high build while facing directly back toward the vertical wall column.',
          'Hold turbo-build on {{wall}} while looking straight down so walls connect smoothly as you fall.',
          'About 2–3 tiles above the ground, flick slightly under your feet and press {{floor}} (or {{ramp}}) to catch yourself cleanly.',
          'Immediately wrap {{wall}}s if enemies are nearby so you don’t get beamed on landing.'
        ],
        mistake: 'Jumping outward too far from the wall column so your catch {{floor}} cannot connect to anything.',
        tip: 'Walk gently off the edge (do NOT jump) so your body hugs the vertical walls all the way down.'
      },
      adhd: {
        steps: ['Walk (don’t jump) off the edge facing your build.', 'Look down + hold {{wall}} while falling.', '2 tiles above ground → tap {{floor}} under feet.', 'Box up immediately if contested.'],
        doLine: 'Hug the wall tightly so your catch floor always connects.',
        dontLine: 'Never jump outward away from your waterfall.',
        drill: 'Practice 5 tall waterfall catches in Freebuild.'
      }
    },

    // ==================== PRE-FIRES (7) ====================
    {
      id: 'shotgun-prefire',
      title: 'Shotgun Pre-Fire & Instant Wall Replace',
      category: 'Pre-Fires',
      difficulty: 'intermediate',
      mapId: 'turtle',
      combo: ['Hold {{shotgun}}', 'Read Swing', 'Shoot Frame 1', 'Hold {{wall}}'],
      complex: {
        concept: 'Instead of holding turbo-build forever against lower ping, time your shotgun shot for the exact frame your 1-HP wall breaks—dealing 100+ damage while still replacing the wall immediately after.',
        steps: [
          'When your wall has 1 pickaxe swing left (~50–75 HP), stop turbo-building and hold {{shotgun}}.',
          'Line your crosshair directly on the opponent’s head through the build cracks.',
          'The instant their pickaxe arm swings forward to strike, fire {{shotgun}} and IMMEDIATELY hold {{wall}}.',
          'Your shot hits through the breaking wall and turbo-build replaces it before they can pull their shotgun.'
        ],
        mistake: 'Shooting a split-second too early (breaking your own wall) or forgetting to hold {{wall}} right after firing.',
        tip: 'Always keep a {{cone}} or flipped {{ramp}} inside your box before attempting a pre-fire.'
      },
      adhd: {
        steps: ['Wall is 1-shot? Pull {{shotgun}} at head height.', 'Watch their pickaxe swing forward.', 'Click fire on the break frame.', 'INSTANTLY hold {{wall}} to rebuild.'],
        doLine: 'Have a Cone or Ramp inside your box first.',
        dontLine: 'Don’t fire early and break your own wall.',
        drill: 'Force 10 shotgun pre-fires in Martoz Turtle Fights.'
      }
    },
    {
      id: 'blueprint-counter-prefire',
      title: 'Edit-Read Counter Pre-Fire',
      category: 'Pre-Fires',
      difficulty: 'advanced',
      mapId: 'realistic-1v1',
      combo: ['Watch Blueprint', 'Pre-Aim Head', 'Confirm → {{shotgun}}', '{{ramp}} / Exit'],
      complex: {
        concept: 'When an opponent steals your wall, their shotgun has a pull-out delay right after confirming their edit while your shotgun is ALREADY out. Pre-aiming their head beats their edit every time.',
        steps: [
          'Never turn your back when a wall is stolen—hug the left side of your box with {{shotgun}} ready.',
          'Track the enemy’s head and hand position through the wall as they hold their blueprint.',
          'The exact millisecond their edit confirms, fire {{shotgun}} during their pull-out delay.',
          'Drop a {{ramp}} between you two or {{edit}} out the back wall immediately so you don’t trade.'
        ],
        mistake: 'Holding {{pickaxe}} or trying to panic-run out the back with your back turned.',
        tip: 'Tap {{crouch}} right after firing to throw off their return flick.'
      },
      adhd: {
        steps: ['They stole your wall? Don’t turn your back.', 'Hold {{shotgun}}, track their head through the wall.', 'Fire the instant their edit opens (you shoot FIRST).', 'Drop {{ramp}} or {{edit}} out the back.'],
        doLine: 'Punish their shotgun pull-out delay.',
        dontLine: 'Never stare at an enemy wall holding pickaxe.',
        drill: 'Drill defensive wall-lost pre-fires in Realistic 1v1s.'
      }
    },
    {
      id: 'material-swing-prefire',
      title: 'Material HP Pre-Fire Timing (Wood/Brick/Metal)',
      category: 'Pre-Fires',
      difficulty: 'intermediate',
      mapId: 'turtle',
      combo: ['Check Wall HP', 'Count Swings', 'Hold {{shotgun}}', 'Fire + {{wall}}'],
      complex: {
        concept: 'Pickaxes deal 75 damage per swing to structures. Knowing the exact swing count for Wood (150 HP = 2 swings), Brick (300 HP = 4 swings), and Metal (500 HP = 7 swings) lets you pre-fire without guessing.',
        steps: [
          'Glance at your wall’s current HP number—any wall at ≤75 HP will break on the very next pickaxe hit.',
          'On a fresh Wood wall (starts low HP), the FIRST swing breaks it—prime {{shotgun}} immediately.',
          'On built Brick or Metal, hold turbo-build on early swings, then release on the final ≤75 HP swing with {{shotgun}} lined up.',
          'Fire on contact and instantly snap back to {{wall}}.'
        ],
        mistake: 'Trying to pre-fire a 120-HP wall that takes two more swings to break, wasting your shot into your own build.',
        tip: '75 HP is the magic number—burn it into your brain for instant pre-fire reads.'
      },
      adhd: {
        steps: ['Watch wall HP: ≤75 HP = breaks on NEXT pickaxe hit.', 'Ignore early swings on full Brick/Metal.', 'Last swing coming? Pull {{shotgun}} at head height.', 'Shoot on impact → instant {{wall}}.'],
        doLine: 'Memorize 75 HP = 1 pickaxe swing.',
        dontLine: 'Don’t guess wall HP—check the health bar.',
        drill: 'Practice counting swings in Martoz Turtle Fights.'
      }
    },
    {
      id: 'phase-in-prefire',
      title: 'Anti-Phase-In Shotgun Pre-Fire',
      category: 'Pre-Fires',
      difficulty: 'intermediate',
      mapId: 'turtle',
      combo: ['Spot Ramp Behind', 'Back Up + {{shotgun}}', 'Shoot Phase Frame', 'Flip {{ramp}}'],
      complex: {
        concept: 'When an attacker places a stair behind their own back to phase through your wall, they are telegraphing an all-in commit. Stepping back with your shotgun out gives you a free 150+ pump as they fly in.',
        steps: [
          'Watch through your wall: if the opponent places a ramp over their own head and sprints at your wall, they are setting up a phase exploit.',
          'Do NOT keep holding your front wall—step back to the rear of your box (or into Box 2) with {{shotgun}} aimed center-chest/head.',
          'The instant they smash through the wall mid-jump, blast them with {{shotgun}}.',
          'Drop a {{ramp}} or {{edit}} out the side wall so they cannot spray you down.'
        ],
        mistake: 'Holding turbo-build on the front wall while they phase right through it and barrel-stuff you.',
        tip: 'Once you recognize the phase-ramp setup, you get the easiest free pump in Fortnite.'
      },
      adhd: {
        steps: ['Enemy puts ramp over their head? Phase incoming', 'Stop holding wall — back up with {{shotgun}} ready.', 'Blast them mid-air the frame they fly in.', 'Drop {{ramp}} or exit to Box 2.'],
        doLine: 'Back up and take the free mid-air pump.',
        dontLine: 'Don’t sit on the wall trying to turbo-build a phase.',
        drill: 'Bait phase-ins in Martoz Turtle Fights.'
      }
    },
    {
      id: 'spray-bleed-prefire',
      title: 'SMG Spray-Reload Counter Pre-Fire',
      category: 'Pre-Fires',
      difficulty: 'intermediate',
      mapId: 'turtle',
      combo: ['Hold {{wall}} vs Spray', 'Count Mag / Reload', '{{edit}} Wide Peek', '{{shotgun}}'],
      complex: {
        concept: 'Against nonstop SMG/AR sprayers, holding a weak wall forever bleeds your HP. Wait for the exact end of their magazine (or the wall break between bullets) to counter-pump while they are stuck reloading.',
        steps: [
          'Switch to brick/metal and hold {{wall}} while strafing left/right inside your box.',
          'Listen closely to their gunfire rhythm—as their magazine nears empty (or right as they reload), pull {{shotgun}}.',
          'If they break your wall on their last 2 bullets, fire {{shotgun}} through the break and instantly replace {{wall}}.',
          'If you hear the reload click, immediately {{edit}} a right-hand peek and hit them with {{shotgun}} + {{spray}}.'
        ],
        mistake: 'Opening an edit right in the middle of a full 30-round SMG spray and eating 100 damage.',
        tip: 'Audio cues win spray fights—the reload sound is your green light to counter-attack.'
      },
      adhd: {
        steps: ['Hold hard-mat {{wall}} while they spray.', 'Listen for magazine empty / reload click.', 'Instant {{edit}} right-hand corner.', 'Punish with {{shotgun}} + {{reset}}.'],
        doLine: 'Counter-edit the millisecond their spray stops.',
        dontLine: 'Never edit into the middle of an active SMG clip.',
        drill: 'Practice reload-punish edits in Turtle Fights.'
      }
    },
    {
      id: 'ceiling-drop-prefire',
      title: 'Ceiling-Drop Counter Pre-Fire',
      category: 'Pre-Fires',
      difficulty: 'advanced',
      mapId: 'turtle',
      combo: ['Own {{cone}} Inside', 'Aim Up {{shotgun}}', 'Drop Frame Fire', '{{edit}} Exit'],
      complex: {
        concept: 'When an opponent owns your roof and edits down to drop into your box, they cannot shoot cleanly until falling past the floor plane. Pre-aiming the hole lets you blast them mid-air.',
        steps: [
          'If an opponent claims your roof/cone, stand in a corner of your box with {{shotgun}} aimed straight at the center floor tile above.',
          'Place a {{cone}} at your own feet first so they cannot drop a stair on top of you.',
          'The instant they edit the floor open to drop in, fire {{shotgun}} upward into their chin.',
          'Immediately {{edit}} out a side wall into a fresh box so you don’t get stuck in a 50/50.'
        ],
        mistake: 'Trying to pickaxe their roof back while standing directly beneath their free edit.',
        tip: 'If you have time, editing out the side into a 2x1 is even safer—use this pre-fire when you are cornered.'
      },
      adhd: {
        steps: ['Keep a {{cone}} at your feet.', 'Hug box corner + aim {{shotgun}} up at their edit.', 'They open ceiling → blast them mid-drop.', 'Instant {{edit}} out side wall.'],
        doLine: 'Pre-aim upward from the corner of your box.',
        dontLine: 'Don’t stare straight up from dead-center without a cone.',
        drill: 'Drill roof-pressure defense in Turtle Fights.'
      }
    },
    {
      id: 'fake-heal-prefire',
      title: 'Fake-Heal Bait Into Shotgun Pre-Fire',
      category: 'Pre-Fires',
      difficulty: 'beginner',
      mapId: 'realistic-1v1',
      combo: ['Tap {{utility}} Sound', 'Cancel Immediately', 'Hold {{shotgun}}', 'Punish Rush'],
      complex: {
        concept: 'Good players play off audio. Starting a mini-shield or medkit audio cue for 0.4s triggers aggressive players to sprint recklessly at your wall—walking straight into your pre-aimed shotgun.',
        steps: [
          'After taking damage, expand into a fresh 2x1 box so the enemy expects you to heal.',
          'Start using {{utility}} for ~0.4s so the audio cue plays loudly, then immediately swap to {{shotgun}}.',
          'Pre-aim the exact wall they are sprinting toward to pickaxe.',
          'When they recklessly swing at your wall without defending themselves, hit the pre-fire or quick {{edit}} pump + {{reset}}.'
        ],
        mistake: 'Actually committing to the full 2-second heal while they are already swinging on your wood wall.',
        tip: 'Works best in 1v1s and mid-game fights right after the opponent tags you for 50–80 damage.'
      },
      adhd: {
        steps: ['Expand to a fresh box after getting tagged.', 'Tap heal for 0.4s to trigger the audio cue.', 'Cancel immediately → hold {{shotgun}}.', 'Punish their reckless sprint with a pre-fire.'],
        doLine: 'Use heal audio to force reckless W-key pushes.',
        dontLine: 'Don’t stay stuck in the heal animation if they rush.',
        drill: 'Use 3 fake-heal baits in Realistic 1v1s.'
      }
    },

    // ==================== ESCAPE PRESSURE (8) ====================
    {
      id: 'double-box-escape',
      title: 'Double-Box Diagonal Escape (Anti-Pressure)',
      category: 'Escape Pressure',
      difficulty: 'beginner',
      mapId: 'turtle',
      combo: ['{{edit}} Side/Back', '{{floor}} + {{wall}} x3', '{{cone}} Inside', 'Re-Anchor'],
      complex: {
        concept: 'Never defend inside a single 1x1—one lost wall kills you. Always expand diagonally into a 2x1 so the attacker loses track of which wall to pressure and you regain right-hand peek control.',
        steps: [
          'The moment an opponent pressures your front wall, press {{edit}} on a side or back wall while moving.',
          'Build Box 2 immediately: {{floor}} + {{wall}} surround + {{cone}} on the floor.',
          'Block the doorway between Box 1 and Box 2 with a {{ramp}} or {{reset}}.',
          'Heal behind hard mats or pre-fire them when they blindly sprint into Box 1.'
        ],
        mistake: 'Holding turbo-build inside a 1x1 until mats or HP hit zero.',
        tip: 'Switch to brick or metal before building Box 2 so fresh walls resist SMG bleed.'
      },
      adhd: {
        steps: ['Pressured in a 1x1? Stop holding 1 wall.', '{{edit}} out the SIDE or BACK.', 'Build Box 2: {{floor}} + {{wall}}s + {{cone}}.', 'Block doorway with {{ramp}} or {{reset}}.'],
        doLine: 'Always live in a 2x1 minimum — expand diagonally.',
        dontLine: 'Never sit still turbo-building a single 1x1.',
        drill: '10 mins in Turtle Fights focusing strictly on 2x1 escapes.'
      }
    },
    {
      id: 'flip-ramp-turnaround',
      title: 'Flip-Ramp Bait & Counter-Piece Turnaround',
      category: 'Escape Pressure',
      difficulty: 'advanced',
      mapId: 'piece-v3',
      combo: ['{{ramp}} Inside', '{{edit}} Flip Ramp', 'Exit Back', '{{wall}} + {{shotgun}}'],
      complex: {
        concept: 'When an aggressive W-keyer breaks into your box, flipping your internal ramp absorbs their shot, blocks their chase, and traps THEM inside your old box where you own every wall.',
        steps: [
          'Place a {{ramp}} between you and the attacker as they break/enter your front wall.',
          'Press {{edit}} on the ramp and drag backward to flip it away from them—blocking their vision while opening your back exit.',
          'Sprint out the back/side wall into a connected box and flick {{reset}} behind you.',
          'Now THEY are trapped inside YOUR walls—take a clean right-hand {{edit}} + {{shotgun}}.'
        ],
        mistake: 'Taking a panic 50/50 shotgun duel inside the same tile instead of putting a ramp between you first.',
        tip: 'You can do the exact same move with an internal {{cone}} edited up into a ramp.'
      },
      adhd: {
        steps: ['Enemy breaks in → drop {{ramp}} between you.', '{{edit}} flip the ramp to block them.', 'Exit out back/side into a fresh box.', 'They’re trapped in YOUR old box → {{edit}} + {{shotgun}}.'],
        doLine: 'Put a build between you BEFORE exiting.',
        dontLine: 'Never take a 50/50 bloom fight inside your own box.',
        drill: 'Drill 15 ramp-flip escapes in Mechanics Training V3.'
      }
    },
    {
      id: 'cone-drop-down-escape',
      title: 'Vertical Drop-Down Re-Box Escape',
      category: 'Escape Pressure',
      difficulty: 'beginner',
      mapId: 'turtle',
      combo: ['{{edit}} Floor', 'Drop 1 Layer', '{{reset}} Floor Above', '{{wall}} x4 + {{cone}}'],
      complex: {
        concept: 'If you are pinched on the same layer by two walls (or third-partied), expanding horizontally runs into gunfire. Editing your floor straight down one layer and resetting above breaks contact immediately.',
        steps: [
          'Check that you are at least 1 layer above ground with an open tile beneath you.',
          'Press {{edit}} on your {{floor}} (single corner tile) and drop smoothly straight down.',
          'The instant you fall through, look straight up and flick {{reset}} on the floor above you.',
          'Wrap {{wall}}s around your new lower box and drop a {{cone}} at your feet.'
        ],
        mistake: 'Forgetting to reset the floor above you, letting the opponent drop straight down onto your head.',
        tip: 'Place a {{cone}} inside your old upper box before dropping if you have a split-second—double layer overhead'
      },
      adhd: {
        steps: ['Pinched horizontally? Look down.', '{{edit}} your {{floor}} and drop 1 layer.', 'Look straight up → flick {{reset}}.', 'Box up with {{wall}}s + {{cone}}.'],
        doLine: 'ALWAYS reset the floor above you immediately.',
        dontLine: 'Don’t drop down without resetting the hole.',
        drill: 'Practice 10 vertical drop-and-reset escapes in Freebuild.'
      }
    },
    {
      id: 'fake-edit-side-exit',
      title: 'Fake-Edit Misdirection Exit',
      category: 'Escape Pressure',
      difficulty: 'intermediate',
      mapId: 'realistic-1v1',
      combo: ['{{edit}} Left Wall', 'Leave Open', '{{edit}} Right Wall', 'Expand Safe'],
      complex: {
        concept: 'When pressured from the front, editing one side wall open makes the opponent rotate that way to pre-piece you. Leaving it open and exiting the OPPOSITE side gives you 2 full seconds of free space to heal.',
        steps: [
          'While pressured on your front wall, quickly {{edit}} an arch on your LEFT wall—do NOT walk through it.',
          'Wait 0.2s as the attacker rotates left to block/piece your exit.',
          'Immediately {{edit}} out your RIGHT (or back) wall instead and sprint into a 2x1 box.',
          'Reset or block behind you and pop your heals cleanly.'
        ],
        mistake: 'Running straight out the obvious single exit where good players already placed a wall and cone waiting for you.',
        tip: 'Good players always pre-piece your most obvious exit—fake once and take the free side.'
      },
      adhd: {
        steps: ['{{edit}} LEFT wall open — DO NOT walk out.', 'Enemy rotates left to piece you.', 'Immediately {{edit}} out RIGHT/BACK wall instead.', 'Build 2x1 and heal safely.'],
        doLine: 'Fake the obvious exit against smart piece-control players.',
        dontLine: 'Don’t sprint blindly into pre-placed enemy builds.',
        drill: 'Use fake-exit escapes 5x in Realistic 1v1s.'
      }
    },
    {
      id: 'hard-mat-rebox',
      title: 'Hard-Mat Switch & Double-Layer Re-Box',
      category: 'Escape Pressure',
      difficulty: 'beginner',
      mapId: 'turtle',
      combo: ['Switch Brick/Metal', 'Expand 2x1', '{{cone}} + {{floor}} Roof', 'Heal Safe'],
      complex: {
        concept: 'Wood walls break in 2 pickaxe hits and let bullets bleed through easily. Switching to Brick or Metal when expanding to heal forces attackers to spend 4–7 swings, giving you full time for minis or a big pot.',
        steps: [
          'The instant you get cracked (shield broken), switch your material to Brick or Metal BEFORE editing out.',
          'Expand 2 tiles away using {{wall}} + {{floor}} + {{cone}} overhead (double roof layer).',
          'Start your heal inside the furthest box while facing the connecting wall.',
          'Keep {{shotgun}} ready to cancel only if they reach your immediate inner wall.'
        ],
        mistake: 'Re-boxing in wood right next to a full-health attacker and getting sprayed right through your builds.',
        tip: 'Wood is for building/fighting; Brick & Metal are for boxing and healing.'
      },
      adhd: {
        steps: ['Shield cracked? Switch to Brick or Metal FIRST.', 'Expand 2 tiles out with double roof ({{floor}} + {{cone}}).', 'Heal in the back tile facing the doorway.', 'Hold {{shotgun}} if they reach your inner wall.'],
        doLine: 'Fight in Wood, heal in Brick/Metal.',
        dontLine: 'Never heal behind a single wood wall.',
        drill: 'Build the habit of switching mats on every shield crack.'
      }
    },
    {
      id: 'ramp-overhead-phase-escape',
      title: 'Ramp-Over-Head Out-The-Top Escape',
      category: 'Escape Pressure',
      difficulty: 'intermediate',
      mapId: 'mech-v3',
      combo: ['{{edit}} Roof + Cone', '{{ramp}} Overhead', 'Jump Out Top', 'Highground Reset'],
      complex: {
        concept: 'If an attacker is aggressively pressuring your ground walls and you own your ceiling, editing straight UP with a protective ramp over your head lets you escape vertically and steal highground at once.',
        steps: [
          'Confirm you own your {{floor}} and {{cone}} above you (check edit prompt).',
          'Place a {{ramp}} inside your box leading up, then double-{{edit}} your floor and cone.',
          'Sprint up out the top while immediately placing a protective {{wall}} toward the attacker + a {{cone}} overhead.',
          'Now you have height over them while they are still staring at your empty lower box.'
        ],
        mistake: 'Editing out the roof without placing a protective wall/cone, letting a third party or quick player beam you.',
        tip: 'Pair this with a quick Thwifo turn if they try to crank up after you.'
      },
      adhd: {
        steps: ['Own your roof? Drop {{ramp}} inside box.', 'Double-{{edit}} {{floor}} + {{cone}} straight up.', 'Sprint out + snap {{wall}} toward enemy.', 'Take instant height over them.'],
        doLine: 'Verify roof ownership before committing upward.',
        dontLine: 'Don’t jump out the top uncovered.',
        drill: 'Practice 10 box-to-height vertical exits in Mechanics V3.'
      }
    },
    {
      id: 'split-angle-2x2-control',
      title: '2x2 L-Shape Anti-Third-Party Control',
      category: 'Escape Pressure',
      difficulty: 'intermediate',
      mapId: 'turtle',
      combo: ['Build L-Shape 3 Boxes', 'Own All Floors', 'Rotate Corners', 'Isolate 1v1'],
      complex: {
        concept: 'When two players pressure you at once (third-party), fighting in a straight line gets you shot in the back. Expanding into an L-shape (3 connected boxes) lets you put one enemy between you and the other.',
        steps: [
          'Start in Box 1, expand sideways to Box 2, then expand backward into Box 3 forming an L-shape.',
          'Keep {{cone}}s on every floor so neither enemy can piece your ground.',
          'Rotate to the corner box where Enemy A’s builds physically block Enemy B’s line of sight.',
          'Force a clean isolated 1v1 or let them fight each other while you heal.'
        ],
        mistake: 'Staying stuck in the middle tile between two spraying teams.',
        tip: 'Always move AWAY from the middle of two fighters—make them fight each other first.'
      },
      adhd: {
        steps: ['Third-partied? Build an L-shape (3 boxes).', 'Put {{cone}}s in every tile.', 'Rotate to the corner blocking one enemy’s angle.', 'Heal or force a clean 1v1.'],
        doLine: 'Always escape OUT of the middle of two attackers.',
        dontLine: 'Never hold walls against two opposite sides at once.',
        drill: 'Practice L-shape survival in Martoz Turtle Fights.'
      }
    },
    {
      id: 'anti-spray-strafe-rebuild',
      title: 'Anti-Spray Strafe & Ramp-Shield Rebuild',
      category: 'Escape Pressure',
      difficulty: 'beginner',
      mapId: 'turtle',
      combo: ['Hold {{wall}}', 'Drop {{ramp}} Inside', 'Strafe Side', '{{edit}} Exit'],
      complex: {
        concept: 'Even when holding turbo-build on a wall, high fire-rate SMGs bleed bullets straight through the center. Dropping an internal ramp and strafing off-center blocks 100% of bleed damage while preparing your exit.',
        steps: [
          'While holding {{wall}} against heavy spray, step slightly off-center (left or right).',
          'Flick down once to place a {{ramp}} inside your box between you and the wall—now two layers block bullets.',
          'Hold the ramp angle briefly, then {{edit}} out the back or side wall behind the ramp’s cover.',
          'Build a fresh hard-mat box out of their spray line.'
        ],
        mistake: 'Standing dead-center staring straight into an SMG barrel hoping turbo-build blocks every bullet.',
        tip: 'Two thin layers ({{wall}} + {{ramp}}) stop 100% of bleed bullets on any ping.'
      },
      adhd: {
        steps: ['SMG bleeding through your {{wall}}?', 'Drop a {{ramp}} inside your box immediately.', 'Strafe behind the ramp (zero bleed damage).', '{{edit}} out the side into hard mats.'],
        doLine: 'Wall + Ramp = zero bullet bleed on any ping.',
        dontLine: 'Don’t stand centered staring down an SMG.',
        drill: 'Use double-layer wall+ramp holds in Turtle Fights.'
      }
    },

    // ==================== PIECE CONTROL (9) ====================
    {
      id: 'full-box-peanut-butter',
      title: 'Cone-Slide Full Box & Peanut Butter Peek',
      category: 'Piece Control',
      difficulty: 'intermediate',
      mapId: 'piece-v3',
      combo: ['{{edit}} Window', 'Slide {{cone}}', '{{wall}} Full Box', 'PB {{jump}} + {{shotgun}}'],
      complex: {
        concept: 'Piece control happens BEFORE you shoot. Sliding a cone through a center window locks your opponent’s feet so they cannot place a ramp, letting you wrap their full box and finish with a safe Peanut Butter jump peek.',
        steps: [
          'Own the wall in front of the enemy. Press {{edit}} for a center window while hugging the left cover.',
          'Aim through the window at their floor and slide a {{cone}} inside their tile first.',
          'Immediately sweep {{wall}} left, right, and back through the window, then flick {{reset}}.',
          'Open a top-right 3-tile Peanut Butter {{edit}}, stand 1.5 steps back, jump-peek with {{shotgun}}, and flick {{reset}}.'
        ],
        mistake: 'Shooting before placing the cone, letting the enemy drop a stair and escape cleanly.',
        tip: 'Stand 1.5 steps back from the wall on Peanut Butter jumps so your shotgun never clips the bottom-left triangle.'
      },
      adhd: {
        steps: ['{{edit}} window from the left side.', 'Slide {{cone}} inside FIRST (locks their feet).', 'Sweep {{wall}}s to full-box → flick {{reset}}.', '{{edit}} top-right PB → jump {{shotgun}} → {{reset}}.'],
        doLine: 'Cone FIRST, walls SECOND, right-hand peek LAST.',
        dontLine: 'Don’t hug the wall too close on PB jumps.',
        drill: 'Run tunnels 1–8 in Raider’s Piece Control V3.'
      }
    },
    {
      id: 'high-wall-ramp-over-box',
      title: 'Ramp-Over Full Box From Height',
      category: 'Piece Control',
      difficulty: 'intermediate',
      mapId: 'piece-v3',
      combo: ['Spot Enemy Below', '{{cone}} + {{floor}} Trap', '{{wall}} x3 Drop', '{{edit}} + {{shotgun}}'],
      complex: {
        concept: 'When an opponent runs up a ramp one layer below you, placing a cone over their head stops their climb instantly. Wrapping walls around their tile turns height advantage into a guaranteed elimination.',
        steps: [
          'Spot the opponent ramping up one tile below/ahead of you.',
          'Immediately cap the top of their ramp with your {{cone}} so they slam into it.',
          'Drop alongside their box (NOT inside it) while sweeping {{wall}}s around their open sides.',
          'Stand on the left of your front wall, open a right-hand {{edit}}, pump with {{shotgun}}, and flick {{reset}}.'
        ],
        mistake: 'Jumping straight down onto their ramp without placing walls, turning height advantage into a 50/50.',
        tip: 'Cap them with {{cone}} FIRST—it freezes their momentum for a full second so your walls are effortless.'
      },
      adhd: {
        steps: ['Enemy ramping below? Cap them with {{cone}}.', 'Drop OUTSIDE their box (never inside).', 'Sweep {{wall}}s around their open sides.', 'Right-hand {{edit}} → {{shotgun}} → {{reset}}.'],
        doLine: 'Cone their head first to kill their momentum.',
        dontLine: 'Don’t jump inside their box with them.',
        drill: 'Drill overhead cone-boxes in Piece Control V3.'
      }
    },
    {
      id: 'mongraal-classic',
      title: 'Mongraal Classic (Wall Take → Ramp → Edit)',
      category: 'Piece Control',
      difficulty: 'beginner',
      mapId: 'mech-v3',
      combo: ['Take {{wall}}', '{{edit}} Wide', 'Place {{ramp}} Inside', '{{edit}} Ramp + {{shotgun}}'],
      complex: {
        concept: 'The iconic box-fight finisher. Taking an opponent’s wall, editing open, and immediately slamming a ramp into their box traps them underneath or behind it while you dictate the exact edit angle.',
        steps: [
          'Break and replace the opponent’s wall with {{wall}} (stand diagonally left for safety).',
          'Quickly {{edit}} the wall open (window or 4-tile corner) and instantly place a {{ramp}} inside their box.',
          'Press {{edit}} on your newly placed ramp (flip it or cut half-stair) to expose them while keeping a right-hand angle.',
          'Fire {{shotgun}} and immediately flick {{reset}} on your front wall.'
        ],
        mistake: 'Doing a wide 4-tile edit when the opponent is pre-aiming you—use a window or cone-slide instead against pre-fire players.',
        tip: 'Best used when the opponent is panicking, reloading, or healing inside a box with no cone.'
      },
      adhd: {
        steps: ['Claim enemy {{wall}}.', 'Quick {{edit}} open → slam {{ramp}} inside.', '{{edit}} the ramp to expose them.', 'Fire {{shotgun}} → {{reset}} wall.'],
        doLine: 'Use fast when they have no cone inside their box.',
        dontLine: 'Don’t wide-edit into a pre-aimed shotgun.',
        drill: '20 clean Mongraal Classics in Mechanics Training V3.'
      }
    },
    {
      id: 'reverse-mongraal-cone',
      title: 'Safe Cone-Classic (Anti-Pre-Fire Piece)',
      category: 'Piece Control',
      difficulty: 'intermediate',
      mapId: 'piece-v3',
      combo: ['Take {{wall}}', '{{edit}} Window Left', 'Place {{cone}} Inside', 'PB {{edit}} + {{shotgun}}'],
      complex: {
        concept: 'The modern competitive upgrade to the Mongraal Classic. Placing a cone through a safe window instead of a wide ramp edit protects you from shotgun pre-fires while still locking the opponent’s floor.',
        steps: [
          'Take the enemy wall from a diagonal left angle.',
          'Open a center window with {{edit}} while staying completely behind the left half of the wall.',
          'Place {{cone}} through the window onto their floor, then immediately flick {{reset}}.',
          'Now open a top-right Peanut Butter {{edit}} and jump-shot with {{shotgun}}—zero exposure.'
        ],
        mistake: 'Peeking your body into the center window while placing the cone.',
        tip: 'You can place a cone through a window while standing completely hidden behind the left side.'
      },
      adhd: {
        steps: ['Claim {{wall}} from left cover.', '{{edit}} center window (stay hidden left).', 'Slide {{cone}} through → flick {{reset}}.', 'Switch to PB {{edit}} → {{shotgun}} → {{reset}}.'],
        doLine: 'Stay completely hidden behind left cover during the cone slide.',
        dontLine: 'Don’t peek through the center window.',
        drill: '15 safe cone-classics in Piece Control V3.'
      }
    },
    {
      id: 'over-the-wall-cone',
      title: 'Over-The-Wall Pre-Piece Cone',
      category: 'Piece Control',
      difficulty: 'advanced',
      mapId: 'piece-v3',
      combo: ['Aim Over Half-Wall', 'Place {{cone}} Behind', 'Wrap {{wall}}s', '{{edit}} + {{shotgun}}'],
      complex: {
        concept: 'You can place a cone over the top of a low/edited wall or ramp before your opponent even arrives in that grid tile—predicting their escape route and boxing them before they can react.',
        steps: [
          'Read which direction the opponent is running or exiting their box.',
          'Look slightly above the dividing wall/ramp into the empty tile AHEAD of them and tap {{cone}}.',
          'Follow immediately with {{wall}}s on the back and far side of that tile.',
          'As they sprint straight into your trap, close the last wall, open a right-hand {{edit}}, and finish with {{shotgun}}.'
        ],
        mistake: 'Chasing behind the opponent’s current tile instead of boxing the tile they are ABOUT to enter.',
        tip: 'Predict 1 tile ahead—great piece control always meets the enemy where they are going, not where they were.'
      },
      adhd: {
        steps: ['Read which empty tile enemy is running toward.', 'Place {{cone}} into that tile BEFORE they arrive.', 'Sweep {{wall}}s around it.', 'They run inside → {{edit}} + {{shotgun}}.'],
        doLine: 'Piece the tile 1 step AHEAD of them.',
        dontLine: 'Don’t build behind where they already ran.',
        drill: 'Practice predictive boxing in Piece Control V3.'
      }
    },
    {
      id: 'running-cutoff-box',
      title: 'Running-Opponent Cut-Off Wall & Box',
      category: 'Piece Control',
      difficulty: 'intermediate',
      mapId: 'realistic-1v1',
      combo: ['Sprint Parallel', 'Snap {{wall}} In Front', '{{cone}} + Side {{wall}}', 'PB {{shotgun}}'],
      complex: {
        concept: 'When an opponent tries to disengage and run away, shooting from behind lets them keep turbo-building. Sprinting slightly ahead on an angle and snapping a wall directly across their path stops them cold.',
        steps: [
          'Use {{sprint}} to run on a slightly angled parallel line beside a fleeing opponent.',
          'The instant you get even with them, flick across their path with {{wall}} to stop their momentum dead.',
          'Immediately place a {{cone}} at their feet + side {{wall}}s to finish the box.',
          'Step left of your cut-off wall, open a top-right {{edit}}, and pump with {{shotgun}}.'
        ],
        mistake: 'Running directly behind their back in a straight line where they can just place walls behind themselves forever.',
        tip: 'Cut off their forward tile with {{wall}} first—then box the rest.'
      },
      adhd: {
        steps: ['{{sprint}} angled beside fleeing enemy.', 'Snap {{wall}} directly in front of their face.', 'Drop {{cone}} + side {{wall}}s.', 'Right-hand {{edit}} + {{shotgun}}.'],
        doLine: 'Stop their forward momentum with a cut-off wall first.',
        dontLine: 'Don’t chase straight behind their heels.',
        drill: 'Practice cut-off boxes in Realistic 1v1s.'
      }
    },
    {
      id: 'stair-above-cone-trap',
      title: 'Ramp-Push High Cone Trap',
      category: 'Piece Control',
      difficulty: 'beginner',
      mapId: 'mech-v3',
      combo: ['Spot Enemy Ramp', 'Look Up + {{cone}}', 'Side {{wall}}s', '{{edit}} + {{shotgun}}'],
      complex: {
        concept: 'During build fights, placing a cone on top of your opponent’s ramp stops them dead in their tracks and forces them to either side-jump predictably or get full-boxed.',
        steps: [
          'As you approach an opponent ramping toward you, aim at the upper edge of their ramp and tap {{cone}}.',
          'Immediately place {{wall}}s on the left and right sides of their ramp so they cannot side-jump cleanly.',
          'Keep your height angle above them, open a safe {{edit}} or shoot down from the side edge with {{shotgun}}.',
          'Follow with {{spray}} if they try to break out.'
        ],
        mistake: 'Placing the cone and then standing directly on top of it doing nothing while they edit/break out the side.',
        tip: 'Cone + 2 side walls is the fastest build-fight trap in the game.'
      },
      adhd: {
        steps: ['Enemy ramping at you? Tap {{cone}} on their stair.', 'Instantly place left & right {{wall}}s.', 'Block their side-jump escape.', 'Take clean {{edit}} + {{shotgun}} shot.'],
        doLine: 'Always add side walls right after coning their ramp.',
        dontLine: 'Don’t cone them and stare without boxing sides.',
        drill: 'Drill 15 ramp-cone traps in Piece Control V3.'
      }
    },
    {
      id: 'window-through-stair-box',
      title: 'Full-Box Through Half-Broken Enemy Stair',
      category: 'Piece Control',
      difficulty: 'advanced',
      mapId: 'piece-v3',
      combo: ['Break Enemy Stair', 'Replace {{cone}}', '{{wall}} Wrap', 'Right-Hand {{shotgun}}'],
      complex: {
        concept: 'If an opponent sits behind a ramp inside their box, breaking that ramp and immediately sliding your own cone in steals the interior of their box even before taking all their outer walls.',
        steps: [
          'Own the front wall and open a safe left-cover window with {{edit}}.',
          'Break their interior ramp with {{pickaxe}} or {{spray}} through the window.',
          'The frame it breaks, slam your own {{cone}} into their tile and flick {{reset}} on your window.',
          'Open a Peanut Butter {{edit}} and eliminate them with {{shotgun}} now that they have zero interior cover.'
        ],
        mistake: 'Standing wide open in front of the window while pickaxing their ramp.',
        tip: 'Stand left of the window so even if they edit their stair, they cannot see you.'
      },
      adhd: {
        steps: ['Own front wall → {{edit}} safe window.', 'Break their ramp inside with {{spray}}/{{pickaxe}}.', 'Instant {{cone}} slide inside → {{reset}} wall.', 'PB {{edit}} → {{shotgun}}.'],
        doLine: 'Steal the interior cone as soon as their ramp breaks.',
        dontLine: 'Don’t stand centered in the window while breaking.',
        drill: 'Practice window ramp-breaks in Piece Control V3.'
      }
    },
    {
      id: 'under-stair-cone-slide',
      title: 'Under-Stair Pre-Cone (Stop Ramp Escapes)',
      category: 'Piece Control',
      difficulty: 'intermediate',
      mapId: 'piece-v3',
      combo: ['Aim Low Under Stair', 'Slide {{cone}}', 'Trap Below', '{{edit}} + {{shotgun}}'],
      complex: {
        concept: 'When an opponent runs underneath a ramp in a build fight, sliding a cone onto the floor underneath their feet prevents them from building a ramp to protect themselves.',
        steps: [
          'Track an opponent ducking underneath a stair tile.',
          'Aim at the floor beneath the stair and tap {{cone}} to claim the ground tile.',
          'Wrap {{wall}}s around the front and side of the under-stair space.',
          'Take a right-hand {{edit}} peek with {{shotgun}} while they scramble with no floor control.'
        ],
        mistake: 'Forgetting that an open under-stair tile has no floor cover until you place your cone.',
        tip: 'Always look for empty floor tiles under ramps—free piece control every fight.'
      },
      adhd: {
        steps: ['Enemy ducks under a stair?', 'Aim at the floor → slide {{cone}} under them.', 'Wrap front & side {{wall}}s.', 'Right-hand {{edit}} + {{shotgun}}.'],
        doLine: 'Claim the empty floor tile before they build.',
        dontLine: 'Don’t jump under the stair into a 50/50.',
        drill: 'Drill under-stair boxes in Piece Control V3.'
      }
    },

    // ==================== PEEKS & FIGHTING (8) ====================
    {
      id: 'peanut-butter-jump-peek',
      title: 'Top-Right Peanut Butter Jump Peek',
      category: 'Peeks & Fighting',
      difficulty: 'beginner',
      mapId: 'mech-v3',
      combo: ['{{edit}} Top-Right 3', 'Step 1.5 Back', '{{jump}} + {{shotgun}}', '{{reset}}'],
      complex: {
        concept: 'Fortnite’s third-person camera sits over your right shoulder. A top-right 3-tile triangle edit (Peanut Butter) lets you jump up behind the bottom-left cover, fire at jump apex, and fall behind full cover before enemies can react.',
        steps: [
          'Press {{edit}} and select the top-middle, top-right, and middle-right tiles.',
          'Step to the LEFT side of the wall and take 1.5 steps BACK so your shotgun barrel clears the triangle.',
          'Jump straight up—fire {{shotgun}} at the very peak of your jump.',
          'Immediately flick {{reset}} before your feet even touch the floor.'
        ],
        mistake: 'Pressing your chest directly against the wall—your shotgun shoots the triangle instead of the enemy.',
        tip: '1.5 steps back + left alignment = clean shot every single time.'
      },
      adhd: {
        steps: ['{{edit}} top-right 3 tiles.', 'Hug left side + stand 1.5 steps BACK.', 'Jump straight up → fire {{shotgun}} at peak.', 'Flick {{reset}} mid-air before landing.'],
        doLine: 'Always stand 1.5 steps back from the wall.',
        dontLine: 'Never press your face right against the PB wall.',
        drill: '25 Peanut Butter jump-shots in Mechanics Training V3.'
      }
    },
    {
      id: 'far-left-window-peek',
      title: 'Far-Left Strafe Window Peek',
      category: 'Peeks & Fighting',
      difficulty: 'beginner',
      mapId: 'mech-v3',
      combo: ['{{edit}} Center Window', 'Hug Left Side', 'Micro Strafe Right', '{{shotgun}} + Strafe Left'],
      complex: {
        concept: 'A center window peek is only safe if you hug the left wall edge and micro-strafe right for a split second to shoot, then instantly strafe left back into full cover.',
        steps: [
          'Open a center window with {{edit}} while standing far left.',
          'Pre-aim your crosshair at head level through the wall edge before stepping out.',
          'Tap D (strafe right) just far enough for your reticle to clear the doorframe, click {{shotgun}}, and immediately tap A back left.',
          'Flick {{reset}} right after stepping back behind cover.'
        ],
        mistake: 'Walking forward through the window or standing directly in front of the glass.',
        tip: 'Your left shoulder stays hidden—the opponent barely sees an elbow.'
      },
      adhd: {
        steps: ['{{edit}} center window from far left.', 'Pre-aim head level before peeking.', 'Micro-tap Right → fire {{shotgun}} → tap Left.', 'Flick {{reset}}.'],
        doLine: 'Tiny right-left strafe; never walk straight forward.',
        dontLine: 'Never stand still in the middle of a window.',
        drill: '20 strafe-window peeks in Mechanics Training V3.'
      }
    },
    {
      id: 'half-stair-headglitch',
      title: 'Half-Stair Headglitch Peek',
      category: 'Peeks & Fighting',
      difficulty: 'intermediate',
      mapId: 'realistic-1v1',
      combo: ['Stand Behind {{ramp}}', 'Edge Crest', '{{shotgun}} / {{spray}}', 'Step Back'],
      complex: {
        concept: 'Peeking just over the top lip of a ramp exposes only the top sliver of your head while giving you a full clear shot on opponents below or level with you.',
        steps: [
          'Stand two-thirds up your {{ramp}} facing the opponent.',
          'Walk slowly up just until your reticle clears the top plank of the stair (tap {{crouch}} to drop back instantly).',
          'Fire a clean {{shotgun}} tag or burst of {{spray}}.',
          'Instantly step back one step or press {{crouch}} so their return shot hits your ramp.'
        ],
        mistake: 'Running all the way to the very top edge of the stair, exposing your entire body.',
        tip: 'Combine with {{crouch}} rhythm: uncrouch → fire → crouch in 0.2s.'
      },
      adhd: {
        steps: ['Stand 2/3 up your {{ramp}}.', 'Edge up just until crosshair clears the lip.', 'Fire {{shotgun}} or {{spray}} burst.', 'Instant {{crouch}} or step back.'],
        doLine: 'Barely clear the top plank with your reticle.',
        dontLine: 'Don’t stand fully exposed at the top of the ramp.',
        drill: 'Use stair headglitches in Realistic 1v1s.'
      }
    },
    {
      id: 'dorito-arch-peek',
      title: 'Bottom-Corner Arch (Dorito) Peek',
      category: 'Peeks & Fighting',
      difficulty: 'intermediate',
      mapId: 'mech-v3',
      combo: ['{{edit}} 3 Bottom-Right', 'Right-Hand Walk', '{{shotgun}}', '{{reset}}'],
      complex: {
        concept: 'Editing the bottom-right 3 tiles creates a wide right-hand walk-peek without needing to jump. Because you stay grounded, your aim is steadier and you never suffer jump fatigue.',
        steps: [
          'Stand left behind your wall and press {{edit}} on the bottom-right 3 tiles.',
          'Stay grounded—strafe smoothly right around the diagonal edge with {{shotgun}} pre-aimed.',
          'Fire the instant the opponent appears on your right shoulder line, then strafe left and flick {{reset}}.',
          'Works cleanly when the opponent is sitting low behind a cone or crouched.'
        ],
        mistake: 'Editing the bottom-LEFT 3 tiles (giving your opponent the right-hand peek instead of you).',
        tip: 'Grounded peeks let you strafe faster and keep tighter shotgun spread.'
      },
      adhd: {
        steps: ['{{edit}} bottom-RIGHT 3 tiles.', 'Stay grounded (no jump fatigue).', 'Strafe right → {{shotgun}} → strafe left.', 'Instant {{reset}}.'],
        doLine: 'Always open the RIGHT side, never left.',
        dontLine: 'Don’t wide-swing past the diagonal cover.',
        drill: '15 grounded Dorito peeks in Mechanics V3.'
      }
    },
    {
      id: 'right-hand-door-peek',
      title: 'Right-Hand Door Peek (Micro-Angle)',
      category: 'Peeks & Fighting',
      difficulty: 'intermediate',
      mapId: 'turtle',
      combo: ['{{edit}} Right Door', 'Open Door Outward', 'Step Left + {{shotgun}}', '{{reset}}'],
      complex: {
        concept: 'A right-side door edit lets you use the physical swung door panel as extra cover while creating an unexpected tight angle that catches opponents pre-aiming standard window/PB spots.',
        steps: [
          'Press {{edit}} on the two right-hand vertical tiles (middle-right + bottom-right) to make a right-side door.',
          'Keep your body tucked behind the solid left two-thirds of the wall.',
          'Open the door (or leave auto-open off and press use), micro-strafe right for a fast {{shotgun}} shot.',
          'Strafe back left and flick {{reset}} to seal the wall.'
        ],
        mistake: 'Using a door edit on the left side or walking straight through the doorway.',
        tip: 'Great surprise mix-up when an opponent has memorized your Peanut Butter timing.'
      },
      adhd: {
        steps: ['{{edit}} right-side vertical door.', 'Stay tucked behind the solid left wall.', 'Micro-strafe right → {{shotgun}} → left.', 'Flick {{reset}}.'],
        doLine: 'Use as a surprise mix-up against PB readers.',
        dontLine: 'Never walk straight through the doorway.',
        drill: 'Mix 5 door peeks into Turtle Fights.'
      }
    },
    {
      id: 'strafe-aim-discipline',
      title: 'Strafe-Aiming Over Panic Flicking',
      category: 'Peeks & Fighting',
      difficulty: 'beginner',
      mapId: 'mech-v3',
      combo: ['Hold Crosshair Head-Level', 'Move With A/D', 'Let Enemy Walk In', 'Calm {{shotgun}}'],
      complex: {
        concept: 'Most KBM players miss easy shotgun shots because they violently flick their mouse at the last frame. Keeping your crosshair calm at head height and using A/D movement to line up the shot boosts consistency dramatically.',
        steps: [
          'Keep your crosshair glued to opponent head-level at all times—never look at the floor while moving.',
          'When lining up a close-range {{shotgun}} shot, let your A/D strafe bring the crosshair onto the target rather than jerking your wrist.',
          'Wait an extra 0.1s to confirm your reticle is actually ON the enemy before clicking.',
          'Immediately pull {{wall}} or {{reset}} after firing.'
        ],
        mistake: 'Clicking instantly out of panic while your reticle is still 2 inches beside the enemy.',
        tip: 'Slow, deliberate 150-damage pumps win 5x more fights than fast 30-damage panic flicks.'
      },
      adhd: {
        steps: ['Keep crosshair at head height.', 'Line up shots with A/D movement (less mouse jerk).', 'Confirm reticle is ON target before clicking {{shotgun}}.', 'Instant {{wall}} or {{reset}}.'],
        doLine: 'Take 0.1s extra to hit a clean 140+ pump.',
        dontLine: 'Don’t panic-flick and whiff for 28 damage.',
        drill: '5 mins Aim Duel bots in Mechanics Training V3.'
      }
    },
    {
      id: 'jump-fatigue-control',
      title: 'Jump-Fatigue Control & Micro-Hop Discipline',
      category: 'Peeks & Fighting',
      difficulty: 'beginner',
      mapId: 'realistic-1v1',
      combo: ['Strafe + {{crouch}}', 'Save Jump', 'Single Peak Hop', '{{shotgun}}'],
      complex: {
        concept: 'Jumping repeatedly in close-range fights makes your trajectory 100% predictable AND triggers jump fatigue so you cannot clear builds. Staying grounded with crouch-strafes makes you much harder to track.',
        steps: [
          'In close-range fights, default to A/D strafing combined with occasional {{crouch}} taps instead of bunny-hopping.',
          'Save your jump strictly for Peanut Butter peeks, side-jumps, or clearing a ramp.',
          'Wait 1.5 seconds between consecutive jumps when building so you always get full jump height.',
          'Track jumping opponents by aiming where they will LAND.'
        ],
        mistake: 'Spamming {{jump}} in box fights—giving enemies a slow, floating target.',
        tip: 'Grounded A/D + {{crouch}} dodges 3x more bullets than jumping.'
      },
      adhd: {
        steps: ['Stop bunny-hopping in box fights', 'Use A/D strafes + {{crouch}} taps instead.', 'Save jumps for PB peeks & side-jumps only.', 'Shoot jumping enemies on their way down.'],
        doLine: 'Stay grounded with crouch-strafes.',
        dontLine: 'Never spam jump in a 1x1 box.',
        drill: 'Play 3 rounds of Realistic 1v1 with zero panic jumps.'
      }
    },
    {
      id: 'shotgun-smg-swap',
      title: 'Shotgun-to-Spray Swap Timing',
      category: 'Peeks & Fighting',
      difficulty: 'beginner',
      mapId: 'mech-v3',
      combo: ['{{shotgun}} Click', 'Instant {{spray}}', 'Track 0.5s', '{{wall}} Cover'],
      complex: {
        concept: 'Never stand around waiting for a pump shotgun’s slow fire rate when an opponent is exposed in the open. Immediately swapping to your SMG/AR after a big pump finishes kills before they can build.',
        steps: [
          'Fire your {{shotgun}} cleanly—only swap to {{spray}} when the opponent is exposed (no wall between you).',
          'The exact frame you click left-mouse with shotgun, tap {{spray}} and track smoothly.',
          'Fire a crisp 0.4–0.6s burst—do NOT tunnel-vision and trade 100 HP back.',
          'Snap {{wall}} back up the instant they turn toward you with their shotgun.'
        ],
        mistake: 'Swapping to {{spray}} through an edited wall when you should have just clicked {{reset}} instead.',
        tip: 'Rule of thumb: Wall between you = Shoot + {{reset}}. Open tile / cracked enemy = Shoot + {{spray}}.'
      },
      adhd: {
        steps: ['Enemy exposed in open? Hit {{shotgun}}.', 'Instant tap {{spray}} on the same beat.', 'Track 0.5s burst to finish.', 'Snap {{wall}} up if they turn on you.'],
        doLine: 'Only spray-swap when they have no cover.',
        dontLine: 'Don’t spray through an open edit when you should reset.',
        drill: 'Drill pump-to-SMG swaps on bots in Mechanics V3.'
      }
    },

    // ==================== BOX FIGHTING & EXPLOITS (6) ====================
    {
      id: 'ramp-phase-exploit',
      title: 'Ramp-Phase Wall Exploit (Beat Low Ping)',
      category: 'Box Fighting & Exploits',
      difficulty: 'intermediate',
      mapId: 'turtle',
      combo: ['Place {{ramp}} Overhead', 'Hold W + {{jump}}', 'Break With {{pickaxe}}', 'Phase Inside + {{shotgun}}'],
      complex: {
        concept: 'If an opponent has 0 ping and holds their wall nonstop, placing a ramp above your head and jumping into the wall as it breaks launches your body through turbo-build directly into their box.',
        steps: [
          'Weaken the opponent’s wall to 1 pickaxe swing (≤75 HP).',
          'Place a {{ramp}} directly over your own head facing the wall.',
          'Hold W forward against the wall, jump into the underside of your ramp, and swing {{pickaxe}} right as your head hits the stair.',
          'Your momentum pushes you clean through their turbo-build—immediately swap to {{shotgun}} as you land inside.'
        ],
        mistake: 'Using this when you are lower HP than the opponent—you are forcing a close-range fight, so only phase when you have a big HP lead',
        tip: 'Also works cleanly by firing a shotgun or SMG burst as you jump against the ramp.'
      },
      adhd: {
        steps: ['Get enemy wall to 1-shot (≤75 HP).', 'Place {{ramp}} right over your own head.', 'Hold W + jump into ramp + break with {{pickaxe}}.', 'Fly through turbo-build → swap {{shotgun}}.'],
        doLine: 'Only phase when you have an HP advantage.',
        dontLine: 'Don’t phase into a full-HP player pre-aiming you.',
        drill: 'Land 5 clean ramp-phases in Martoz Turtle Fights.'
      }
    },
    {
      id: 'stair-ceiling-phase',
      title: 'Jump-Drop Ceiling Phase Exploit',
      category: 'Box Fighting & Exploits',
      difficulty: 'intermediate',
      mapId: 'turtle',
      combo: ['Stand On Enemy Floor', 'Weak To 1-Shot', 'Jump + Break {{pickaxe}}', 'Drop In {{shotgun}}'],
      complex: {
        concept: 'Gravity works in your favor when attacking from above. Jumping straight up and breaking a weak enemy roof on the way DOWN lets your falling hitbox phase right past their turbo-built floor.',
        steps: [
          'Claim or remove the enemy’s top cone, then weaken their {{floor}} to 1 swing.',
          'Stand dead-center on the floor tile, jump straight up, and swing {{pickaxe}} on your way DOWN.',
          'As the floor breaks on touchdown, your downward momentum phases you straight into their box.',
          'Pull {{shotgun}} mid-fall and eliminate them while they are stuck holding blueprint.'
        ],
        mistake: 'Swinging while rising upward instead of on the way down (you won’t phase through).',
        tip: 'Wait until you hear them start healing for a guaranteed free drop-in.'
      },
      adhd: {
        steps: ['Remove enemy cone, get their floor to 1-shot.', 'Jump straight up on center of floor.', 'Swing {{pickaxe}} on the way DOWN.', 'Phase straight in → swap {{shotgun}}.'],
        doLine: 'Break the floor on the DOWNWARD fall.',
        dontLine: 'Don’t drop in if they are pre-aiming straight up.',
        drill: 'Practice 5 ceiling-drop phases in Turtle Fights.'
      }
    },
    {
      id: 'wall-swing-cancel-bait',
      title: 'Pickaxe Swing-Cancel Bait (Counter Pre-Fires)',
      category: 'Box Fighting & Exploits',
      difficulty: 'advanced',
      mapId: 'realistic-1v1',
      combo: ['Wall 1-Shot', 'Fake Swing {{pickaxe}}', 'Swap {{wall}} / {{shotgun}}', 'Claim Wall Free'],
      complex: {
        concept: 'Against skilled players who try to shotgun pre-fire you, swinging predictably gets you pumped for 150. Faking a swing (or swinging once and instantly swapping to {{wall}}) baits their shot into their own wall.',
        steps: [
          'Get the enemy wall to 1-shot (≤75 HP) while standing slightly left behind a protective cone/ramp.',
          'Walk up holding {{pickaxe}} as if about to swing—if you see them pull their shotgun, STOP and hold {{wall}} or jump sideways.',
          'Often they panic-fire early, breaking their OWN wall for you—your turbo {{wall}} claims it instantly',
          'Even better: swing at a diagonal angle from the side tile so they cannot shoot straight at you.'
        ],
        mistake: 'Standing dead-center in front of a 1-HP wall rhythmically tapping pickaxe like a robot.',
        tip: 'Change your swing rhythm (pause 0.5s between swings) to ruin every pre-fire player’s timing.'
      },
      adhd: {
        steps: ['Wall 1-shot & enemy holds shotgun?', 'Break your rhythm — pause 0.5s or fake-walk in.', 'Wait for them to whiff into their own wall.', 'Claim free {{wall}} → right-hand {{edit}}.'],
        doLine: 'Randomize your pickaxe swing timing.',
        dontLine: 'Never swing robotically on beat in front of a shotgun.',
        drill: 'Bait 5 pre-fires in Realistic 1v1s.'
      }
    },
    {
      id: 'diagonal-safe-wall-take',
      title: 'Diagonal Safe Wall Taking (Zero-Angle)',
      category: 'Box Fighting & Exploits',
      difficulty: 'beginner',
      mapId: 'piece-v3',
      combo: ['Stand 1 Tile Left', 'Place Own {{wall}} Cover', 'Angle {{pickaxe}}', 'Claim {{wall}}'],
      complex: {
        concept: 'You do not need to stand directly in front of a wall to break and claim it. Taking a wall from a diagonal left angle with your own wall protecting you makes it impossible for the defender to edit-pump you.',
        steps: [
          'Place a protective {{wall}} (or edited cover) on the tile directly beside the enemy’s box.',
          'Stand to the LEFT side of your target wall at a 45° angle so you can barely reach it with {{pickaxe}}.',
          'Swing and replace with {{wall}} from that protected diagonal spot.',
          'If they edit out straight ahead, they have zero line of sight on you—and you immediately piece their exit.'
        ],
        mistake: 'Standing smack in the middle of an enemy wall with zero cover behind or beside you.',
        tip: 'Pros almost NEVER stand centered on an opponent’s wall—diagonal left is the golden rule.'
      },
      adhd: {
        steps: ['Stand at a 45° angle LEFT of enemy wall.', 'Keep your own cover {{wall}} beside you.', 'Swing {{pickaxe}} → claim {{wall}} from angle.', 'Open safe right-hand {{edit}}.'],
        doLine: 'Always take walls from an off-center diagonal angle.',
        dontLine: 'Never stand dead-center in front of an enemy wall.',
        drill: 'Force diagonal wall takes every round in Realistic 1v1s.'
      }
    },
    {
      id: 'cone-under-ramp-claim',
      title: 'Standing-Cone Anti-Piece Protection',
      category: 'Box Fighting & Exploits',
      difficulty: 'beginner',
      mapId: 'turtle',
      combo: ['Enter Any Box', 'Instant {{cone}} Feet', 'Own Floor Control', 'Safe Fight'],
      complex: {
        concept: 'The single highest-impact defensive habit in Fortnite: the instant you box up anywhere, place a cone on your own floor. It guarantees the attacker can NEVER Mongraal Classic or slide a cone under your feet.',
        steps: [
          'Every single time you build a box, make {{floor}} + {{wall}}s + {{cone}} at your feet one automatic sequence.',
          'If pressured, edit the front two tiles of your cone up into a protective ramp facing the attacker.',
          'If you need to escape backward, flip or reset the cone with {{reset}} cleanly.',
          'Standing on your own cone also lets you crouch behind its peak to dodge stray shots.'
        ],
        mistake: 'Leaving your own box floor completely empty—inviting every decent player to slide a cone/ramp in.',
        tip: 'Empty box = dead box. Cone on your floor every time.'
      },
      adhd: {
        steps: ['Build box → INSTANT {{cone}} on your own floor.', 'Blocks enemy cones & Mongraal Classics 100%.', '{{edit}} front 2 tiles up into ramp if breached.', 'Flick {{reset}} when exiting.'],
        doLine: 'Never sit in an empty box without your own cone/ramp.',
        dontLine: 'Don’t wait until they take your wall to place a cone.',
        drill: 'Make cone-in-box automatic in every Turtle Fight.'
      }
    },
    {
      id: 'no-50-50-reset-rule',
      title: 'Zero-50/50 Rule (Shoot → Build/Reset)',
      category: 'Box Fighting & Exploits',
      difficulty: 'beginner',
      mapId: 'realistic-1v1',
      combo: ['Right-Hand Peek', 'Fire {{shotgun}}', 'Instant {{wall}} / {{reset}}', 'Never Trade'],
      complex: {
        concept: 'Taking 100 damage to deal 100 damage loses games to third parties. The core Fortnite Masterclass fighting rule: EVERY single shotgun click must be immediately followed by a build or reset within 0.1s.',
        steps: [
          'Set up any right-hand angle (Peanut Butter, window, or ramp headglitch).',
          'Fire ONE clean {{shotgun}} shot.',
          'Do NOT stare to see how much damage you hit—immediately press {{reset}} or place {{wall}} in the same beat.',
          'Read the damage number AFTER you are safely behind cover, then decide whether to pressure or hold.'
        ],
        mistake: 'Waiting after shooting to watch the damage number pop up, eating a 120-damage return shot for free.',
        tip: 'Train the 2-beat cadence: CLICK → BUILD. Never just CLICK.'
      },
      adhd: {
        steps: ['Take right-hand peek.', 'Click {{shotgun}}.', 'INSTANTLY hit {{reset}} or {{wall}} (don’t watch).', 'Read damage number safely behind cover.'],
        doLine: 'Every shotgun shot = automatic instant reset/wall.',
        dontLine: 'Never trade damage just to finish a kill faster.',
        drill: 'Play 5 rounds of Realistic 1v1 trying to take ZERO return damage.'
      }
    },

    // ==================== TARP & ENDGAME (5) ====================
    {
      id: 'full-box-forward-tarp',
      title: 'Full-Box Forward Tarp (4-Piece Tunnel)',
      category: 'Tarp & Endgame',
      difficulty: 'intermediate',
      mapId: 'mech-v3',
      combo: ['{{floor}} Down', '{{floor}} Up', '{{wall}} Left + Right', 'Repeat Moving'],
      complex: {
        concept: 'In stacked endgames and zone wars, clean forward tarping moves you safely into zone while protecting your sides, roof, and feet from every lobby angle.',
        steps: [
          'Sprint forward holding {{floor}} while sweeping your crosshair down-then-up to place floor + ceiling simultaneously.',
          'Sweep {{wall}} left and right to close both side walls as you step into the next tile.',
          'If you only have pressure on one side, skip the safe-side wall to save 10 mats per tile (3-piece tarp).',
          'Keep your crosshair centered between moves so you never accidentally wall off your own front.'
        ],
        mistake: 'Looking too far forward with {{wall}} out and accidentally placing a wall right in front of your own face.',
        tip: 'Place floor + roof first, then look strictly 90° left/right for side walls.'
      },
      adhd: {
        steps: ['Sweep {{floor}} down + up (feet & ceiling).', 'Snap {{wall}} 90° left and right.', 'Skip the safe side wall to save mats.', 'Keep moving smoothly without blocking front.'],
        doLine: 'Look strictly 90° sideways for tarp walls.',
        dontLine: 'Don’t place a wall in front of your own face.',
        drill: 'Tarp 15 straight tiles cleanly in Mechanics Training V3.'
      }
    },
    {
      id: 'diagonal-snake-tarp',
      title: 'Low-Mats Diagonal Snake Tarp',
      category: 'Tarp & Endgame',
      difficulty: 'advanced',
      mapId: 'freebuild',
      combo: ['{{floor}} + {{wall}} Front-Right', 'Turn 45°', '{{ramp}} Overhead', 'Save 50% Mats'],
      complex: {
        concept: 'When zone pulls diagonally or your mats drop under 200, a diagonal tarp uses just 2–3 pieces per tile (floor + ramp overhead + one side wall) to cut material cost in half.',
        steps: [
          'Run diagonally toward zone placing {{floor}} under your feet and a {{ramp}} angled above/behind your head.',
          'Place a single {{wall}} only on the side facing the crowded lobby.',
          'Zig-zag smoothly onto the next diagonal tile keeping your head covered by the angled ramp.',
          'Always hug existing player-built structures ("old tarp") whenever possible to spend 0 mats.'
        ],
        mistake: 'Full 4-wall tarping in straight lines when zone is diagonal, running dry of mats halfway there.',
        tip: 'Reusing old builds + diagonal snake tarping wins low-mat endgames.'
      },
      adhd: {
        steps: ['Run 45° diagonal toward zone.', 'Place {{floor}} + angled overhead {{ramp}}.', 'Add 1 {{wall}} ONLY on the lobby side.', 'Reuse old builds whenever possible.'],
        doLine: 'Cut mat usage in half on diagonal zones.',
        dontLine: 'Don’t full-box tarp when below 200 mats.',
        drill: 'Practice 10 diagonal snake tiles in Freebuild.'
      }
    },
    {
      id: 'upward-layer-tarp',
      title: 'Protected Upward Layer-Change Tarp',
      category: 'Tarp & Endgame',
      difficulty: 'intermediate',
      mapId: 'freebuild',
      combo: ['{{ramp}} Up', '{{wall}} Sides + Back', '{{floor}} + {{cone}} Top', 'Level Out'],
      complex: {
        concept: 'Moving up a hill or changing layers during endgame is the #1 moment players get beamed. Protecting both sides and capping your head as you ramp up keeps you 100% shielded.',
        steps: [
          'Place a {{ramp}} upward while immediately wrapping {{wall}}s on any exposed sides.',
          'Place a {{cone}} (or upper ramp) over your head before reaching the top of your stair.',
          'Edit through the overhead cone with {{edit}} or exit out the protected front onto a new {{floor}}.',
          'Resume normal flat tarping on the new layer.'
        ],
        mistake: 'Placing a naked ramp up a hill in endgame and getting 200-0 beamed by height.',
        tip: 'Always check directly above before ramping up so you don’t ram into height’s floor.'
      },
      adhd: {
        steps: ['Place {{ramp}} up + side {{wall}}s immediately.', 'Cap your head with {{cone}}.', '{{edit}} forward onto new {{floor}}.', 'Resume flat tarp on new layer.'],
        doLine: 'Cover your head and sides BEFORE climbing.',
        dontLine: 'Never single-ramp up a hill uncovered.',
        drill: 'Practice climbing 3 protected layers in Freebuild.'
      }
    },
    {
      id: 'refresh-box-claim',
      title: 'Endgame Refresh Kill & Instant Loot Claim',
      category: 'Tarp & Endgame',
      difficulty: 'intermediate',
      mapId: 'turtle',
      combo: ['Finish Kill', 'Instant {{wall}} + {{floor}}', 'Close Roof', 'Grab Mats Fast'],
      complex: {
        concept: 'Getting an endgame elimination means nothing if another player steals the mats or pumps you while looting. Claiming the dead player’s box FIRST secures every shield and material safely.',
        steps: [
          'The instant you eliminate an opponent, do NOT run onto their loot uncovered.',
          'Immediately place {{wall}}s and a {{floor}} + {{cone}} roof around the loot pile.',
          'Grab the dropped mats and siphon/heals cleanly inside your sealed box.',
          'Only reload and edit out once you have full cover around the refresh.'
        ],
        mistake: 'Diving straight onto dropped gold loot in the open and dying instantly to a sniper or third party.',
        tip: 'Box the loot FIRST, pick it up SECOND.'
      },
      adhd: {
        steps: ['Get a kill in endgame? Don’t dive naked', 'Instantly box the loot with {{wall}} + roof.', 'Grab mats & heals safely inside.', 'Reload, then rotate out.'],
        doLine: 'Box the loot BEFORE grabbing it.',
        dontLine: 'Never loot in the open in endgame.',
        drill: 'Force instant loot-boxing after kills in Turtle Fights.'
      }
    },
    {
      id: 'height-cone-deny',
      title: 'Height-Hold Spray & Cone-Deny',
      category: 'Tarp & Endgame',
      difficulty: 'beginner',
      mapId: 'realistic-1v1',
      combo: ['Hold High {{floor}}', 'Spot Crank Below', 'Cap With {{cone}}', 'Pressure {{spray}}'],
      complex: {
        concept: 'Holding highground isn’t about cranking higher endlessly—it’s about denying anyone else from climbing to your layer using quick cones and controlled AR pressure.',
        steps: [
          'Stay 1–2 layers above the lobby—never over-build 6 layers high where you waste mats and risk getting chopped.',
          'Watch players below; the instant someone ramps upward toward you, cap their stair with your {{cone}}.',
          'Follow with a short {{spray}} burst to crack their wood ramp and force them back down.',
          'Connect your height layer across multiple grids with {{floor}}s so you can’t be chopped easily.'
        ],
        mistake: 'Tunnel-visioning one player below while another player cranks straight up behind your back for free.',
        tip: 'Scan 360° every 3 seconds when holding height.'
      },
      adhd: {
        steps: ['Stay 1–2 layers above (don’t skybase).', 'Someone cranking up? Instant {{cone}} on their ramp.', 'Tap {{spray}} to force them back down.', 'Scan 360° every 3 seconds.'],
        doLine: 'Cone climbers early before they reach your layer.',
        dontLine: 'Don’t over-build 6 layers high or tunnel-vision one player.',
        drill: 'Practice holding height cleanly in Realistic 1v1s.'
      }
    }
  ],

  maps: [
    {
      id: 'mech-v3',
      name: "Raider's Mechanics Training V3",
      code: '6464-0829-5975',
      featured: true,
      tag: 'User Favorite',
      desc: 'All-in-one KBM gold standard: edit tunnels, scroll-reset drills, piece control bots, aim duels, and freebuild speed pads.'
    },
    {
      id: 'piece-v3',
      name: "Raider's Piece Control Practice V3",
      code: '6818-9760-6633',
      featured: false,
      tag: 'Piece Control',
      desc: 'Dedicated piece control scenarios (cone slides, high-wall side jumps, peanut butter peeks) against reactive targets.'
    },
    {
      id: 'turtle',
      name: 'Martoz Turtle Fights (FFA)',
      code: '1513-6690-9481',
      featured: false,
      tag: 'Anti-Pressure & Pre-Fires',
      desc: 'Non-stop close-range box fighting. Best map to drill shotgun pre-fires, 2x1 diagonal escapes, and staying calm under W-key pressure.'
    },
    {
      id: 'realistic-1v1',
      name: "Finest's Realistic 1v1",
      code: '6078-7811-0032',
      featured: false,
      tag: 'Real Fight IQ',
      desc: 'Apply your retakes, piece control, and peeks in realistic terrain and loot scenarios against real players.'
    },
    {
      id: 'freebuild',
      name: 'Private Freebuild Island',
      code: 'Any 0-Delay Creative Map',
      featured: false,
      tag: 'Flow & Retakes',
      desc: 'Zero-pressure space to chain Thwifo cones, protected side jumps, tarps, and double/triple edit resets until automatic.'
    }
  ],

  routines: {
    warmup15: {
      name: '15m Quick Warmup',
      subtitle: 'Fast finger activation before jumping into Ranked or Tournaments.',
      items: [
        {
          title: 'Freebuild Flow & Thwifo Cones',
          time: '4 min',
          mapCode: '6464-0829-5975',
          desc: 'Load Mechanics Training V3 freebuild. Chain {{wall}}/{{ramp}}/{{cone}} smoothly + 10 Thwifo turns.'
        },
        {
          title: 'Edit + Scroll Reset Warmup',
          time: '5 min',
          mapCode: '6464-0829-5975',
          desc: 'In Mechanics Training V3, run double/triple edit tunnels focusing on tiny crosshair circles and crisp {{reset}} timing.'
        },
        {
          title: 'Shotgun Peek & Tracking',
          time: '6 min',
          mapCode: '6464-0829-5975',
          desc: 'Mechanics Training V3 Aim section: 3m tracking with {{spray}}, 3m peanut butter flicks with {{shotgun}}.'
        }
      ]
    },
    mechanics30: {
      name: '30m MarrentM Mechanics Grind',
      subtitle: 'Pure mechanical upgrade: resets, protected retakes, and piece control.',
      items: [
        {
          title: 'Mechanics Training V3 — Edit & Reset Drills',
          time: '8 min',
          mapCode: '6464-0829-5975',
          desc: 'Drill instant {{edit}} → {{shotgun}} → {{reset}} baits and double-edit resets at 90% accuracy before max speed.'
        },
        {
          title: 'Protected Retakes & High-Wall {{jump}} Sides',
          time: '7 min',
          mapCode: '6464-0829-5975',
          desc: 'Practice 15 left + 15 right protected cone jumps catching yourself with {{wall}} + {{floor}} + {{ramp}}.'
        },
        {
          title: 'Piece Control Scenarios',
          time: '8 min',
          mapCode: '6818-9760-6633',
          desc: 'Raider Piece Control V3: cone-slide through windows with {{cone}}, full-box with {{wall}}, finish with PB peek.'
        },
        {
          title: 'Pre-Fire & Anti-Pressure Live Reps',
          time: '7 min',
          mapCode: '1513-6690-9481',
          desc: 'Martoz Turtle Fights: force at least 5 shotgun pre-fires and always expand into a 2x1 when pressured.'
        }
      ]
    },
    masterclass45: {
      name: '45m Full KBM Masterclass',
      subtitle: 'Complete daily improvement block from raw mechanics to live fighting.',
      items: [
        {
          title: 'Crosshair Control & Freebuild',
          time: '10 min',
          mapCode: '6464-0829-5975',
          desc: 'Mechanics Training V3: 5 min slow-motion perfection (no missed {{edit}}), 5 min full-speed protected retakes.'
        },
        {
          title: 'Piece Control V3 Mastery',
          time: '10 min',
          mapCode: '6818-9760-6633',
          desc: 'Complete 6 different piece-control tunnels focusing on right-hand peeks and instant {{reset}} after every shot.'
        },
        {
          title: 'Anti-Pressure & Pre-Fire Conditioning',
          time: '10 min',
          mapCode: '1513-6690-9481',
          desc: 'Martoz Turtle Fights: zero 50/50s. Use ramp-flip turnarounds and diagonal 2x1 escapes whenever tagged.'
        },
        {
          title: 'Live Realistic 1v1 Application',
          time: '15 min',
          mapCode: '6078-7811-0032',
          desc: 'Finest Realistic 1v1: consciously use 1 new skill per round (pre-fire, high-wall jump, or PB reset bait).'
        }
      ]
    }
  }
};
