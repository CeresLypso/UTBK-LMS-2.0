# Original User Request

## 2026-10-05T08:54:04Z

Build a complete, responsive, and functional SNBT UTBK learning platform with Next.js 14 (App Router), Tailwind CSS, Lucide icons, KaTeX math rendering, and Supabase. The platform must feature top Indonesian university visuals on the dashboard, comprehensive coverage of all 7 SNBT subtests, a question bank with detailed explanations, a realistic timed tryout simulation engine with scoring, and an interactive "AI Instinct" study assistant.

Working directory: C:\Users\Rahman\.gemini\antigravity\scratch\snbt-platform
Integrity mode: development

## Requirements

### R1. Project Initialization & Clean GitHub-Ready Architecture
- Scaffold a clean Next.js 14 project in `C:\Users\Rahman\.gemini\antigravity\scratch\snbt-platform`.
- Configure TypeScript, Tailwind CSS, Lucide icons, and KaTeX math styling.
- Provide a robust `.gitignore` (ignoring `node_modules`, `.next`, `.env*`) so the folder can be effortlessly dragged into GitHub Web or pushed via Git without size errors.
- Include a complete `README.md` with setup and drag-to-GitHub instructions.

### R2. Top Universities Dashboard & Goal Tracker
- Dashboard displaying high-quality visuals and cards for top Indonesian universities (UI, ITB, UGM, Unair, ITS, IPB, Undip).
- Personal target tracker (Target PTN, Target Major, Target UTBK Score vs Current Average Score).
- Study streak counter, countdown timer to UTBK SNBT, and smart recommendation cards.

### R3. Comprehensive 7 Subtest Materials (Materi Lengkap)
- Full study modules covering all 7 official SNBT subtests:
  1. TPS - Penalaran Umum (PU)
  2. TPS - Pemahaman Bacaan dan Menulis (PBM)
  3. TPS - Pengetahuan dan Pemahaman Umum (PPU)
  4. TPS - Pengetahuan Kuantitatif (PK)
  5. Literasi dalam Bahasa Indonesia
  6. Literasi dalam Bahasa Inggris
  7. Penalaran Matematika (PM)
- Markdown/HTML material viewer with clear typography and KaTeX support for math formulas.

### R4. Question Bank (Bank Soal UTBK) with Curated Content
- Curated realistic UTBK HOTS questions across all 7 subtests sourced/structured cleanly.
- Each question must include options (A–E), correct key, difficulty tag (Easy/Medium/HOTS), subtest tag, and detailed step-by-step explanations (pembahasan).
- Interactive practice mode allowing instant answer checking and explanation toggle.

### R5. Realistic Try Out Simulation Engine
- Authentic timed exam room simulating real UTBK test conditions.
- Strict subtest timer mechanism with automatic progress locking.
- Question navigation grid showing answered, flagged (ragu-ragu), and unanswered questions.
- Score calculation engine (UTBK scale 200–1000) and comprehensive result page with subtest radar analysis and answer review.

### R6. "AI Instinct" Study Assistant & Socratic Tutor
- Integrated AI study assistant accessible as a floating drawer and inline helper.
- Specialized Socratic guidance mode: guides reasoning and hints without prematurely revealing the answer letter.
- Quick breakdown modes: Concept refresher, fast-trick ("Trik Cepat"), and literacy passage summarizer.
- Next.js API route (`/api/ai-instinct`) supporting LLM streaming or robust fallback response engine.

## Acceptance Criteria

### Verification & Quality Guardrails
- [ ] Directory `C:\Users\Rahman\.gemini\antigravity\scratch\snbt-platform` exists with valid `package.json`, `tsconfig.json`, `tailwind.config.ts`, and `.gitignore`.
- [ ] All 7 official SNBT subtests have structured materials and questions.
- [ ] Mathematical formulas in PK and PM subtests render cleanly without raw LaTeX errors.
- [ ] Dashboard displays university cards and target tracker without broken image links.
- [ ] Tryout room allows timer countdown, answer selection, flagging, subtest submission, and calculates an accurate result summary.
- [ ] AI Instinct widget opens, responds to user questions, and provides hints.
- [ ] Project builds cleanly (`npm run build` succeeds or code passes typecheck/lint check).
