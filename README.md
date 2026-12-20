# Rash-Drive-Monitor

Passenger-side driver safety monitor for families and children travelling with a driver. Single-page web app: iPhone, Android (installable from Chrome, vibration alerts) or MacBook (GPS-only). No app store, no backend, no cost.

- **Live score**: overall plus speed, braking, cornering and ride/kid comfort, normalised by distance
- **Early warnings (voice)**: overspeed, school zone, aggressive pattern, nearing limit, fast turns, fatigue / late night, jerky ride for kids
- **Auto speed limits & school zones** from OpenStreetMap (Overpass API)
- **Orientation-free IMU**: phone can be held or mounted any way; auto-calibrates against GPS and ignores hand movement
- **Driver profiles**: Adult (max 80 km/h) and Child (max 60 km/h, stricter), every threshold editable in Settings
- **Detailed evaluation**: overspeed time and excess, harsh braking/acceleration, sharp turns, lane changes / lane hopping / weaving / drifting, uneven speed, speed breakers and signal junctions crossed too fast (OpenStreetMap + bump sensor), passenger flags (red light, phone, tailgating, lane drift)
- **Per-driver history** with average rating
- **Driver registration**: register once per device; one driver is auto-selected, several → pick at app open
- **Drowsiness detection**: speed sag without braking, steering jerk after a calm spell, lane drift (with late-night / 2 h+ context)
- **Monthly salary & safety evaluation**: base salary is never cut; penalties reduce only the ₹1,000 safety incentive, and only if the driver fails to improve (first bad month = warning; +5 points = cut waived)
- **Change-of-driver advice** after repeated life-threatening driving (3 critical trips in 30 days, or score < 55 two months running)
- **🛡️ Always-On Monitoring**: one tap asks all permissions, keeps the screen awake until Stop, dark battery-saving Pocket screen; any unmonitored time (screen locked) is logged in the trip report. iOS pauses all web apps when locked — don't press the side button
- **⟳ Update** button + automatic update check, so the installed app stays in sync (trips & drivers are kept)
- Map: free OpenStreetMap tiles (no API key)
- Trip report card with suggestions, share, JSON/CSV export, local history, offline shell

**Run:** open https://drajays.github.io/Rash-Drive-Monitor/ — **Android:** Chrome → 📲 Install. **iPhone:** Safari → Share → Add to Home Screen. Then tap 🛡️ Always-On Monitoring and allow Location + Motion. Use **Demo** to try it without driving.
