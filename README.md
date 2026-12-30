# CloudWise – Smart Cloud Service & Cost Advisor
**Student:** Avni Kansal  
**Roll number:** 2500320100358  
**Problem chosen:** 2 – CloudWise  
**Summary:** Recommends cloud models, compares simulated costs and demonstrates elastic scaling.

## System parameters
- Target utilisation: 70% per instance
- Minimum instances: 1 at every hour
- Scale-up delay: 1 hour
- Set in the calculation logic in `index.html` and `api/estimate.js`.

## Technical architecture
Browser UI: HTML/CSS/JavaScript, hosted on Vercel (static frontend). Backend: Vercel serverless Node.js functions in `api/`. `/api/estimate` accepts JSON and returns recommendations and cost breakdown. `/health` is rewritten to `/api/health`. The current demo stores saved scenarios in browser localStorage; this is a prototype limitation and is not a cloud database.

## ABES Cloud rate card
IaaS Small ₹4/hour (100 req/s), Medium ₹8/hour (200 req/s), Large ₹16/hour (400 req/s); reserved IaaS 40% discount for 720 hours; PaaS ₹6/hour (150 req/s); SaaS ₹150/user/month; on-premise ₹2,40,000/36 + ₹3,000/month; storage ₹2/GB-month; data transfer ₹5/GB.

## Proof of zero cost
Use Vercel Hobby and GitHub free services only. No card was entered and no paid plan was started. (Confirm this statement is true before submission.)

## Scaling to 800 users
The browser and serverless API can serve concurrent requests within free-tier quotas. The first limits are function concurrency/usage and database availability if a database is added. Stateless serverless functions can scale horizontally; monitor free-tier limits and optimise requests.

## Setup and API
No build step is required for the static page. Deploy the repository to Vercel. `GET /health` returns status JSON. `POST /api/estimate` accepts JSON fields: `users`, `storage`, `data`, `rps`, `peak`, `os`, `campus`.

## Important links
- Live demo: add your Vercel URL after deployment
- Health: `<your-vercel-url>/health`
- GitHub: add your public repository URL
- Demo video: add your unlisted video URL

## Declaration
This is an individual project. AI assistance was used for code drafting and explanations. Review, test and understand all code before submission.
