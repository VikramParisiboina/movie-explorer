# ReelTime — Movie Explorer

A responsive React + Vite movie discovery app powered by The Movie Database (TMDB).

## 1. Add your TMDB API key

1. Create or sign in to your account at https://www.themoviedb.org/.
2. Open https://www.themoviedb.org/settings/api.
3. Request an API key (choose the Developer option if asked) and complete the form.
4. Accept the terms. Copy the **API Key (v3 auth)**.
5. In this project folder, make a copy of `.env.example` and name the copy `.env`.
6. Open `.env` and replace the placeholder:

   `VITE_TMDB_API_KEY=YOUR_TMDB_API_KEY_HERE`

   with your real key. Do not add quotes or spaces around `=`.
7. Save the file and restart the development server if it is already running.

Keep `.env` private. It is ignored by Git. Do not upload it to a public repository or share screenshots containing your key.

## 2. Run the project

Install Node.js (LTS) from https://nodejs.org/ if it is not installed.

Open a terminal inside this folder and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## 3. Pages and features

- Popular movies (home)
- Top-rated movies
- Upcoming movies
- Movie details with cast
- Global search
- Pagination
- Responsive layout

## 4. Deploy / submit with CodeSandbox

1. Go to https://codesandbox.io/ and sign in.
2. Choose **Create Sandbox** / **Import Project** and upload this project folder (or import it from a GitHub repository).
3. In the sandbox's environment variables/secrets settings, add `VITE_TMDB_API_KEY` with your TMDB key. If the sandbox uses a terminal instead, create a `.env` file there.
4. Restart the dev server if needed and verify all pages.
5. Submit the public CodeSandbox URL.

Never commit or publish your real `.env` file. For Vite, client-side environment variables are included in the browser bundle, so treat this key as visible to users and follow TMDB's API usage rules.
