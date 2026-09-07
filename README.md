# EmergencyConnect — Greater Noida

A fully animated, 100% interactive real-time emergency healthcare resource coordination platform for Greater Noida.

---

## Key Features & Highlights

### 1. ⚡ 1-Tap Emergency SOS Mode
- Dedicated high-urgency overlay with direct-dial links for **112** (National Emergency), **108** (Ambulance), and **102** (Maternity).
- Quick dispatch shortcuts for nearest ICU hospital bed, live ambulance dispatch, emergency blood, and symptom triage.
- Floating SOS emergency button accessible anywhere on mobile and desktop.

### 2. 🛏️ Live Hospital Directory & Bed Coordination
- Real-time tracking of general beds, ICU beds (ventilator ready), and emergency/trauma capacities.
- Filters: **All**, **24×7 Emergency**, **ICU Available**, **Government (GIMS)**, **Private Speciality**.
- Full request coordination flow with pre-selected hospital options, priority levels, and bed types.
- Google Maps navigation link integration for direct routing.

### 3. 👨‍⚕️ Specialist Doctor Directory & Booking
- Specialists across Greater Noida: General Physicians, Cardiologists, Pediatricians, Orthopedic Surgeons, Gynecologists, and Neurologists.
- Instant consultation booking with date picker, clinic visit vs. video consultation options, and confirmed digital appointment pass.
- Symptom checker and triage tool that matches conditions to the right specialist.

### 4. 🩸 Blood Network & Interactive Compatibility Matcher
- Live unit counts from Greater Noida Blood Centre, GIMS District Blood Bank, RedDrop, and Rotary Blood Bank.
- **Interactive Blood Compatibility Tool**: Click any blood group (A+, A-, B+, B-, O+, O-, AB+, AB-) to visually see all groups you can donate to and receive from in real-time.
- Direct blood reservation request form.

### 5. 🚑 Live Ambulance Fleet & Animated GPS Dispatch Simulator
- Live animated simulation of ambulance GPS dispatch (**AMB-204**) showing vehicle progression, checkpoint status (*Dispatched → En Route → Near Pickup → Arrived*), real-time ETA countdown, and vehicle speed.
- Direct contact with drivers on call (ALS, BLS, Neonatal).

### 6. 🔍 Universal Instant Search & Keyboard Navigation
- Instant filter-as-you-type search bar across all categories with search term highlighting (`<mark>`).
- Popular quick-search pills (*ICU Beds, Cardiologist, O+ Blood, Emergency, Ambulance, Pediatrician*).
- Keyboard shortcuts:
  - Press `/` anywhere to focus search.
  - Press `Enter` to search and jump to the relevant section.
  - Press `Escape` to clear search or close any open modal.

### 7. 📋 Request Tracker Drawer & LocalStorage Persistence
- All bed requests, ambulance dispatches, and appointments generate unique tracking IDs (e.g., `BED-14920`, `AMB-88301`).
- Active requests tracker drawer with animated progress bars and cancellation support.
- User profile & login simulation with mobile number and OTP.

### 8. 🔊 Web Audio API Sound Feedback
- Subtle synthesized sound effects for clicks, success notifications, and emergency alerts.
- Toggleable sound icon in the header (🔊 / 🔇) with persistent settings.

---

## How to Run

No build tools, npm installs, or compilers are needed:

1. Double-click `index.html` to open directly in any modern web browser (Chrome, Edge, Firefox, Safari).
2. Alternatively, run using **Python** or **Gunicorn**:
   ```bash
   # Quick local Python server
   python -m http.server 8000

   # Or using Gunicorn with 4 workers:
   pip install -r requirements.txt
   gunicorn -w 4 app:app
   ```
   Then visit `http://localhost:8000`.

3. Or run using **Docker**:
   ```bash
   # Build Docker image
   docker build -t emergency-connect .

   # Run container on port 8080
   docker run -d -p 8080:80 --name emergency-app emergency-connect
   ```
   Then visit `http://localhost:8080`.

   Or with **Docker Compose**:
   ```bash
   docker compose up -d
   ```

---

## Project Structure

```
EmergencyConnect_GreaterNoida/
├── Dockerfile         # Production-ready Nginx Alpine container image
├── .dockerignore      # Docker build exclusions
├── docker-compose.yml # 1-command Docker Compose orchestration
├── index.html         # Semantic HTML5 markup with SVG icons, telemetry, and modals
├── styles.css         # Responsive CSS3 styling, glassmorphism, radar pulse & route animations
├── app.js             # 100% working ES6+ interactive engine, audio synth, and state management
└── README.md          # Documentation and user guide
```
