# Hosting checklist

Where each part of the site lives. Found by reading GitHub and the live site's code.

| Part | Code (GitHub, all under suraj-iimv) | Runs on | Status |
|---|---|---|---|
| Website | `surajkumar.space` | Vercel project `surajkumar-space`, domain `surajkumar.space` | Live, healthy |
| Country Capital backend | `country-capital-api` (FastAPI) | Render: `country-capital-api.onrender.com` | Address confirmed from live site code; **not tested** |
| Movie app backend | `movie-app-api` (FastAPI) | Render: `movie-app-api-erdu.onrender.com` | Address confirmed from live site code; **not tested** |
| Hate Speech Detector | `hate-speech-agent` (Streamlit + transformers/torch), probably | Site links to `hate-speech-detector.vercel.app`, which is NOT in your Vercel account | **Unknown / unverified** |
| Mood Movie Agent | No repository found | Site links to `mood-movie-agent.vercel.app`, NOT in your Vercel account | **Unknown / unverified** |
| Daily Casebook | Claude artifact (not on GitHub) | Showcase page only; add `liveUrl` in `src/content/projects/daily-casebook/index.mdx` once the artifact is shared publicly | Link pending |
| Old prototype | `country-capital` (Streamlit) | Not used by the website | Can be ignored |
| Contact form email | (inside the website) | Resend (env var `RESEND_API_KEY`) to surajkr.iimv@gmail.com | Send a test message |

Also in your GitHub: `gform_extension` and a private `IIMV` repo. They are not used by this website.

## Things to do
1. Log in to Render (render.com) and check that both services exist, are running, and have `OPENROUTER_API_KEY` set. Free Render services go to sleep and can take about a minute to wake up, so the first search may be slow or fail.
2. Open the two `.vercel.app` project links in a browser. If they do not open, hide those two projects from the site.
3. Try the Country Capital and Movie pages on the live site.
4. Both backends call OpenRouter (openrouter.ai). Check that account still has credit.

The two `NEXT_PUBLIC_*` values in Vercel are stored as "sensitive", so they cannot be read back from the Vercel dashboard. The addresses above came from the website's published code.
