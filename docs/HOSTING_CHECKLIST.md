# Hosting checklist

Where each part of the site lives. Fill in the blanks as you find them.

| Part | Where it runs | Status |
|---|---|---|
| Website (this repo) | Vercel project `surajkumar-space`, domain `surajkumar.space` | Known, working |
| Country Capital backend | ??? (address stored in Vercel env var `NEXT_PUBLIC_API_BASE_URL`) | To find out |
| Movie app backend | ??? (address stored in Vercel env var `NEXT_PUBLIC_MOVIE_API_URL`) | To find out |
| Hate Speech Detector | `hate-speech-detector.vercel.app` (not in this Vercel account) | To verify it opens |
| Mood Movie Agent | `mood-movie-agent.vercel.app` (not in this Vercel account) | To verify it opens |
| Contact form email | Resend (env var `RESEND_API_KEY`), sends to surajkr.iimv@gmail.com | Verify a test message arrives |

## How to find the unknown ones
1. Vercel dashboard -> project -> Settings -> Environment Variables -> reveal the two `NEXT_PUBLIC_*` addresses.
2. Search your email for "Render", "Railway", "Hugging Face", "Fly.io".
3. Check github.com/suraj-iimv for the project repositories.
4. Open each live link and test it.

Anything that no longer works should be hidden from the site (not deleted).
