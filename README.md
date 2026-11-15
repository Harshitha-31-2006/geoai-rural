# GeoAI Rural Governance Intelligence Platform

An Andhra Pradesh-focused digital governance web application that combines:
- **GIS / Interactive Maps**: Real-time Leaflet mapping across all 26 AP districts with automatic background geocoding.
- **Citizen Complaint Management**: Transparent reporting without requiring citizens to enter GPS coordinates.
- **Government Officer Monitoring**: Administrative command center for triage, field team dispatch, and status updates.
- **AI-Powered Decision Support**: Automated root-cause detection, inspection steps, and departmental routing.
- **Government Scheme Monitoring**: AP welfare repository with automated citizen eligibility evaluator.
- **Rural Governance Analytics**: Live category breakdowns, district distributions, and trend analysis directly from MongoDB.

---

## Technology Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Lucide React, Leaflet, React Leaflet, Recharts, React Router v6, Axios
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT Authentication, bcryptjs, Nominatim OpenStreetMap Geocoding
- **AI Integration**: Google Gemini API / Modular AI service layer with smart rule-based fallback
- **Visual Design**: Professional Rural Governance Tech styling — white, soft muted greens (`#f0faf0`, `#4caf50`, `#2d7d2d`, `#1a5c1a`), minimal shadows, responsive across desktop, tablet, and mobile.

---

## Step-by-Step Guide: Running the Project

Follow these exact steps to run and verify the complete application:

### Step 1: Install Backend Dependencies
Open a terminal in the project root:
```bash
cd backend
npm install
```

### Step 2: Install Frontend Dependencies
Open a second terminal:
```bash
cd frontend
npm install
```

### Step 3: Ensure MongoDB is Running
Make sure your MongoDB server is active locally (default `mongodb://localhost:27017`):
```bash
# Example with mongod service
mongod
```

### Step 4: Configure Environment Variables
- In `backend/`: A default `.env` is provided. If needed, configure `PORT=5000`, `MONGO_URI`, `JWT_SECRET`, and optionally `AI_API_KEY` (Gemini API key).
- In `frontend/`: A default `.env` is configured with `VITE_API_URL=http://localhost:5000/api`.

*(Optional: Populate initial AP welfare schemes and field teams clearly labelled as demo data)*
```bash
cd backend
npm run seed
```

### Step 5: Start Backend Server
In the `backend` directory:
```bash
npm start
# or npm run dev
```
*The backend will run on `http://localhost:5000`.*

### Step 6: Start Frontend Development Server
In the `frontend` directory:
```bash
npm run dev
```
*Vite will start the client on `http://localhost:5173`.*

### Step 7: Open Browser
Navigate to:
```
http://localhost:5173
```
You will see the Home page with the Andhra Pradesh rural governance hero illustration, live platform metrics (initialized to 0 from MongoDB), and core governance modules.

---

## End-to-End Verification Walkthrough

### Step 8: Register a Citizen
1. Click **Register** in the top navigation bar.
2. Select the **Citizen Registration** tab.
3. Enter Full Name (e.g. `K. Ramesh Naidu`), Email or Mobile Number (`ramesh@example.com`), and Password (`password123`).
4. Click **Complete Registration**.

### Step 9: Register a Government User
1. Click **Register** again.
2. Select the **Government Registration** tab.
3. Enter Official Name (`Dr. S. Lakshmi Prasad`), Department (`Water Resources Department`), Official Email (`officer@ap.gov.in`), and Password (`admin123`).
4. Click **Complete Registration**.

### Step 10: Login as Citizen
1. Click **Login** in the navbar.
2. Under **Citizen Login**, enter `ramesh@example.com` and `password123`.
3. Click **Sign In**.
4. You are directed to the **Citizen Dashboard** showing 0 total complaints.

### Step 11: Submit a Complaint
1. In the Citizen sidebar, click **Submit Complaint**.
2. Select a category: **Water Supply**.
3. Enter Problem Description (min 20 characters):
   `Main drinking water pipeline near Panchayat office burst 2 days ago. Water is overflowing into the street and around 80 households have zero drinking water supply.`
4. Select District: **Krishna** (or any of the 26 AP districts).
5. Select Mandal: **Machilipatnam**.
6. Enter Village / Area: **Chinna Bazar**.
7. Note: *No manual GPS coordinates are requested from the citizen.*
8. Click **Submit Complaint**.
9. A confirmation modal will appear with your unique auto-generated Complaint ID (e.g., `CMP-LXYZ-01`).
10. The backend triggers background geocoding via OpenStreetMap.

### Step 12: Login as Government Officer
1. Log out or open an incognito browser window.
2. Navigate to `http://localhost:5173/login`.
3. Select the **Government Login** tab.
4. Enter `officer@ap.gov.in` and `admin123`.
5. Click **Sign In**.

### Step 13: Verify Complaint Appears
1. You are directed to the **Government Dashboard**.
2. Notice the statistic cards have automatically updated from MongoDB:
   - **Total Complaints**: 1
   - **Pending Complaints**: 1
   - **Resolved Complaints**: 0
3. Check the **Recent Complaints** table: the complaint filed by Ramesh Naidu appears with status **Pending**.

### Step 14: Verify Map Marker
1. Click **Village Map** in the government sidebar (or click the Krishna district on the donut chart).
2. The interactive Leaflet GIS map centers on Andhra Pradesh.
3. Notice the amber pin placed on the geocoded location in Krishna district.
4. Click the pin to open popup details:
   - Shows Complaint ID, Category, Village, Mandal, and District.
   - Click **Get Directions** to test opening turn-by-turn routing in Google Maps.

### Step 15: Verify AI Insight
1. Click **Inspect** on the complaint from the dashboard or map popup.
2. Inside the audit modal, click **Generate AI Advice**.
3. The AI service layer will evaluate the complaint text and return:
   - **Problem Summary**
   - **Possible Causes** (pipeline leakage, pump fault, supply scheduling)
   - **Recommended Action** for field officers
   - **Responsible Department** (`Water Resources Department / APSPDCL`)
   - **Step-by-Step Resolution Plan**
   - Advisory disclaimer clearly indicating suggestions are for officer guidance.

### Step 16: Verify Resolution Lifecycle & Updated Statistics
1. In the officer audit modal, change status to **In Progress** or **Resolved**.
2. Enter Officer Notes: `Dispatched field inspection team. Repaired pipe joint. Water pressure restored.`
3. Click **Save & Update Complaint**.
4. Return to the Home page or Citizen Dashboard:
   - Status badge now updates to **Resolved** (green).
   - The Home page "Platform Impact" counts reflect the real-time changes directly from MongoDB.
5. In the Citizen portal under **Scheme Monitoring**, test the eligibility form (Age: 40, Occupation: Farmer) to discover matching AP schemes like **YSR Rythu Bharosa**.

---

## Andhra Pradesh Reorganized Districts Supported (All 26)

Srikakulam, Vizianagaram, Visakhapatnam, Alluri Sitharama Raju, Anakapalli, Kakinada, Konaseema Dr. B.R. Ambedkar, East Godavari, Eluru, West Godavari, NTR District, Krishna, Guntur, Bapatla, Palnadu, Sri Potti Sriramulu Nellore, Prakasam, Kurnool, Nandyal, Sri Sathya Sai, Anantapur, YSR Kadapa, Chittoor, Tirupati, Annamayya, Parvathipuram Manyam.

---

## Licensing & Compliance
- Maps use open, legally compliant tiles from OpenStreetMap.
- Geocoding complies with Nominatim usage guidelines.
- Aadhaar data is masked in the UI and never permanently recorded.

---

## Deployment Guide: GitHub & Vercel

### 1. Push to GitHub

1. Initialize git (if not already initialized) and add all files:
   ```bash
   git add .
   git commit -m "feat: complete GeoAI Rural Governance platform with multilingual and Vercel support"
   ```
2. Create a new repository on [GitHub](https://github.com/new) (e.g., `geoai-rural`).
3. Set your branch to `main` and link your remote repository:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/geoai-rural.git
   git push -u origin main
   ```

---

### 2. Deploy on Vercel

You will create two projects on Vercel from the same GitHub repository: one for the **Frontend** and one for the **Backend**.

#### A. Deploy the Backend Project (API)
1. In your [Vercel Dashboard](https://vercel.com/new), click **Add New...** -> **Project**.
2. Select your `geoai-rural` GitHub repository.
3. Under **Project Name**, enter e.g. `geoai-rural-api`.
4. Click **Edit** next to **Root Directory**, select `backend`, and click **Continue**.
5. Expand **Environment Variables** and add:
   - `MONGO_URI`: Your MongoDB Atlas connection string (e.g., `mongodb+srv://user:pass@cluster.mongodb.net/geoai_rural?retryWrites=true&w=majority`)
   - `JWT_SECRET`: A secure random secret key
   - `JWT_EXPIRE`: `7d`
   - `AI_API_KEY`: Your Google Gemini API key (optional, rule-based engine acts as fallback)
   - `CORS_ORIGIN`: Your Frontend URL (e.g., `https://geoai-rural.vercel.app`, or `*` during initial setup)
6. Click **Deploy**.
7. Note down your deployed Backend URL (e.g., `https://geoai-rural-api.vercel.app`). Verify by visiting `https://geoai-rural-api.vercel.app/` — you should receive `{ status: "ok" }`.

#### B. Deploy the Frontend Project (Vite + React)
1. In your Vercel Dashboard, click **Add New...** -> **Project** again.
2. Select the same `geoai-rural` GitHub repository.
3. Under **Project Name**, enter e.g. `geoai-rural`.
4. Click **Edit** next to **Root Directory**, select `frontend`, and click **Continue**.
5. Framework preset will automatically be detected as **Vite**.
6. Expand **Environment Variables** and add:
   - `VITE_API_URL`: Your deployed backend URL with `/api` path:
     `https://geoai-rural-api.vercel.app/api`
7. Click **Deploy**.
8. Done! Your site is live with full multilingual support, client-side routing, and MongoDB connectivity.

