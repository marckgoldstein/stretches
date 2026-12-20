// Routine data, copied from "Marck's four daily stretching routines".
// Edit names, copy and timings here; the player needs no code changes.
// secs: length of the move. sides: true plays a switch-sides cue at the halfway mark.
// breath: optional pacer pattern for breathing steps, as [label, seconds] pairs.
window.ROUTINES = {
  gapSecs: 5, // "Next up" pause between moves (one standard gap in v1)
  leadInSecs: 3, // 3, 2, 1 before the first move
  list: [
    {
      id: "morning",
      name: "Morning",
      icon: "🌅",
      minutes: 10,
      moves: [
        { fig: "m1", secs: 45, name: "Full-body reach and ankle pumps", how: "Reach arms overhead and push heels away. Then point and flex both feet 20 times, and circle the ankles 5 each way." },
        { fig: "m2", secs: 45, name: "Knee to chest", how: "Hug one knee in for 3 slow breaths, switch, then hug both and rock gently side to side." },
        { fig: "m3", secs: 60, sides: true, name: "Lying spinal twist", how: "Knees bent, let both drop to one side, arms out wide. 30 seconds each side." },
        { fig: "m4", secs: 60, sides: true, name: "Lying hamstring opener", how: "Hold behind one thigh with the knee bent. Slowly straighten the knee until you feel the pull, then bend it. 8 reps, then switch legs." },
        { fig: "m5", secs: 30, name: "Neck and shoulder rolls", how: "5 slow shoulder rolls back, then ear to shoulder each side." },
        { fig: "m6", secs: 30, name: "Seated cat-cow", how: "Hands on knees. Round your back as you exhale, arch and lift your chest as you inhale. 6 reps." },
        { fig: "m7", secs: 45, name: "Calf raises", how: "Rise onto your toes and lower slowly. 20 reps. This is the main pump for circulation in your lower legs." },
        { fig: "m8", secs: 90, sides: true, name: "Leg swings", how: "One hand on the wall. Swing one leg front to back 10 times, then side to side 10 times. Switch. Start small and let the range grow." },
        { fig: "m9", secs: 60, sides: true, name: "Wall calf stretch", how: "Hands on wall, one leg back with the heel down, 30 seconds each side. Bend the back knee for the last 10 seconds to reach the lower calf." },
        { fig: "m10", secs: 60, sides: true, name: "Supported lunge for hip flexors", how: "Hold the counter, step one foot far back, tuck your tailbone under and sink slightly. 30 seconds each side." },
        { fig: "m11", secs: 75, name: "March and arm circles", how: "March in place with high knees while making big arm circles, forward then back. Speed up for the last 30 seconds." }
      ]
    },
    {
      id: "anytime",
      name: "Anytime",
      icon: "💻",
      minutes: 5,
      moves: [
        { fig: "a1", secs: 30, name: "Ankle pumps and circles", how: "Seated, legs out on your heels. Point and flex 15 times, then circle each way." },
        { fig: "a2", secs: 30, sides: true, name: "Seated twist", how: "Sit tall, hold the chair back or armrest and rotate. 15 seconds each side." },
        { fig: "a3", secs: 40, sides: true, name: "Seated figure-4", how: "Ankle on the opposite knee, lean forward with a flat back. 20 seconds each side." },
        { fig: "a4", secs: 40, sides: true, name: "Seated hamstring hinge", how: "Scoot to the chair edge, one leg straight on its heel. Hinge forward from the hips with a flat back. 20 seconds each side." },
        { fig: "a5", secs: 40, name: "Chair squats", how: "Stand up and sit down without using your hands, barely touching the seat. 10 to 12 reps." },
        { fig: "a6", secs: 30, name: "Desk push-ups", how: "Hands on the desk edge (make sure it is stable), body straight. 10 reps." },
        { fig: "a7", secs: 30, name: "Calf raises", how: "Hold the desk, 15 slow reps. Pause at the top." },
        { fig: "a8", secs: 30, sides: true, name: "Standing hip flexor stretch", how: "Staggered stance, tuck your tailbone and squeeze the back glute. 15 seconds each side." },
        { fig: "a9", secs: 30, name: "Chest opener", how: "Clasp hands behind your back, lift your chest and squeeze your shoulder blades. Finish with 2 slow neck tilts each side." }
      ]
    },
    {
      id: "prerun",
      name: "Pre-run",
      icon: "🏃",
      minutes: 7,
      moves: [
        { fig: "p1", secs: 60, name: "March into jog in place", how: "30 seconds brisk marching, 30 seconds light jogging." },
        { fig: "p2", secs: 60, sides: true, name: "Leg swings", how: "Hand on a wall or post. 10 front to back, 10 side to side, each leg." },
        { fig: "p3", secs: 30, name: "Jumping jacks", how: "Steady pace, land softly." },
        { fig: "p4", secs: 45, name: "Reverse lunge with twist", how: "Step back into a lunge, rotate your chest over the front leg. 5 each side." },
        { fig: "p5", secs: 30, name: "High knees", how: "In place, quick light feet." },
        { fig: "p6", secs: 60, name: "Inchworm with calf pedal", how: "Hinge down, walk hands out to a plank, pedal your heels to the ground 5 times, walk back. 4 reps. Bend your knees as much as you need." },
        { fig: "p7", secs: 30, name: "Butt kicks", how: "In place, heels toward glutes." },
        { fig: "p8", secs: 60, sides: true, name: "World’s greatest stretch", how: "Lunge forward, same-side hand on the floor, other elbow drops toward the instep, then rotate that arm to the sky. 3 each side." },
        { fig: "p9", secs: 30, name: "Pogo hops", how: "Small, quick, springy hops on the balls of your feet. Wakes up the calves and Achilles." },
        { fig: "p10", secs: 30, sides: true, name: "Hip openers", how: "Standing, lift a knee and circle it out to the side (open the gate), then in (close the gate). 5 each way per leg." }
      ]
    },
    {
      id: "bed",
      name: "Before bed",
      icon: "🌙",
      minutes: 15,
      moves: [
        { fig: "b1", secs: 60, name: "Settling breath", how: "Sit or lie comfortably. Inhale through your nose for 4, exhale slowly for 6. A long exhale tells your nervous system it is time to wind down.", breath: [["Breathe in", 4], ["Breathe out", 6]] },
        { fig: "b2", secs: 60, name: "Child’s pose", how: "Knees wide, arms forward, forehead down. Breathe into your lower back." },
        { fig: "b3", secs: 30, name: "Tension check", how: "Stay in child’s pose. Unclench your jaw, drop your shoulders, soften your hands." },
        { fig: "b4", secs: 120, sides: true, name: "Lying hamstring stretch", how: "On your back, loop a towel around one foot and raise the straight leg until you feel a gentle pull. 1 minute each leg. Let it relax a little further on every exhale." },
        { fig: "b5", secs: 75, name: "4-7-8 breathing", how: "Inhale for 4, hold for 7, exhale through your mouth for 8. 4 rounds.", breath: [["Breathe in", 4], ["Hold", 7], ["Breathe out", 8]] },
        { fig: "b6", secs: 120, sides: true, name: "Lying figure-4", how: "Ankle on the opposite knee, pull the bottom thigh toward you. 1 minute each side for glutes and outer hip." },
        { fig: "b7", secs: 30, name: "Stillness", how: "Lie flat, arms by your sides, palms up. Just notice your breathing." },
        { fig: "b8", secs: 90, name: "Reclined butterfly", how: "Soles of the feet together, knees falling open, one hand on your belly. Breathe into the hand." },
        { fig: "b9", secs: 90, sides: true, name: "Lying spinal twist", how: "Knees to one side, look the other way. 45 seconds each side." },
        { fig: "b10", secs: 180, name: "Legs up the wall", how: "Hips close to a wall or headboard, legs resting up it. Slow 4 in, 6 out breathing. Eases tired running legs.", breath: [["Breathe in", 4], ["Breathe out", 6]] },
        { fig: "b11", secs: 60, name: "Body scan", how: "Lie flat. Move your attention slowly from your toes to the top of your head, letting each area feel heavy. Go straight to sleep if you can." }
      ]
    }
  ]
};
