# Rash-Drive-Monitor

Passenger-side driver safety monitor for families and children travelling with a driver. Single-page web app: iPhone (GPS + motion sensors) or MacBook (GPS-only). No app store, no backend, no cost.

- **Live score**: overall plus speed, braking, cornering and ride/kid comfort, normalised by distance
- **Early warnings (voice)**: overspeed, school zone, aggressive pattern, nearing limit, fast turns, fatigue / late night, jerky ride for kids
- **Auto speed limits & school zones** from OpenStreetMap (Overpass API)
- **Orientation-free IMU**: phone can be held or mounted any way; auto-calibrates against GPS and ignores hand movement
- **Child on board mode**: limit −10%, thresholds −20%
- Trip report card with suggestions, share, JSON/CSV export, local history, offline shell

**Run:** open the GitHub Pages URL in Safari → Share → Add to Home Screen → Start Live Sensors → Allow Location + Motion. Use **Demo** to try it without driving.
