# 🚀 Global Edge Deployment (Zero Cost)

This repository has been configured with strict Infrastructure-as-Code (IaC) blueprints to allow for a free, "Google-level" global deployment using Vercel (Frontend Global CDN) and Render (Auto-scaling Native Python Backend).

## 1. Deploy the Native Backend (Render)
1. Go to [Render.com](https://render.com) and sign in with GitHub.
2. Click **New +** -> **Blueprint**.
3. Connect this `WLAC` GitHub repository.
4. Render will automatically detect the `render.yaml` file in the root directory and build the Python FastAPI engine for free.

*When it finishes deploying, copy the secure URL (e.g., `https://wlac-native-api.onrender.com`).*

---

## 2. Deploy the Frontend (Vercel)
1. Go to [Vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New Project** and select this `WLAC` repository.
3. Change the **Root Directory** to `frontend`.
4. The **Framework Preset** should automatically detect as `Vite`.
5. Expand the **Environment Variables** section and add:
   - **Name:** `VITE_API_URL`
   - **Value:** `[Your Render URL from Step 1]`
6. Click **Deploy**.

✅ Because we configured `vercel.json` in the frontend root, Vercel will automatically handle all React Router redirects natively at the Edge, ensuring users never see a 404 page when refreshing.
