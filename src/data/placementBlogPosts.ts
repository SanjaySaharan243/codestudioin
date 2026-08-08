import type { BlogPost, BlogCategory } from "./blogPosts";

// Full markdown bodies for the 9 placement-focused blog posts.
// Each entry includes metaDescription, readNext (sibling slug) and content
// preserved verbatim from the source — do not summarize.

export const placementBlogPosts: BlogPost[] = [
  {
    id: "p1",
    slug: "90-day-placement-roadmap",
    title: "A Realistic 90-Day Placement Roadmap for BTech Students (2026)",
    excerpt:
      "No fluff, no 500-question lists. A day-by-day 90-day placement prep roadmap covering DSA, CS core, aptitude and mock interviews — built for students who are starting from scratch.",
    metaDescription:
      "No fluff, no 500-question lists. A day-by-day 90-day placement prep roadmap covering DSA, CS core, aptitude and mock interviews — built for students who are starting from scratch.",
    author: { name: "CodeStudio Team" },
    category: "Interview Prep",
    tags: ["Placements", "Roadmap", "Interview Prep", "B.Tech"],
    publishedAt: "2026-07-20",
    readTime: "8 min read",
    featured: true,
    readNextSlug: "dsa-patterns-you-actually-need",
    content: `If you've opened five different YouTube playlists, bookmarked three GitHub repos, and still don't know what to study today — you're not alone. Most placement prep advice is either "solve 450 LeetCode problems" or "just be confident in interviews," and neither actually tells you what to do on a Tuesday afternoon in week 3.

So here's a roadmap that does. Ninety days, broken into three phases, with a realistic daily load — because you probably also have classes, assignments, and a life.

## Days 1–30: Foundation, not speed

The biggest mistake students make is jumping straight into random LeetCode problems. In month one, the goal isn't to solve the hardest question — it's to actually understand the four or five patterns that show up again and again: two pointers, sliding window, binary search, basic recursion, and array/string manipulation.

Spend your mornings (even 45 minutes before class works) on one pattern at a time. Solve 3–4 problems in that pattern before moving to the next. In parallel, start one CS core subject — Operating Systems is a good first pick because it comes up in almost every interview.

By day 30 you should have: a working grip on 5 core DSA patterns, OS fundamentals (processes, threads, memory, scheduling), and a habit of studying daily, even if it's short.

## Days 31–60: Depth and CS core rotation

This is where you build real depth. Rotate through DBMS, Computer Networks, and OOP concepts — one every 10 days is enough if you're consistent. On the DSA side, move into trees, graphs, and dynamic programming basics. You don't need to master DP in this phase; you need to stop being scared of it.

This is also the right time to start one small project you can actually explain in an interview. Not a tutorial clone — something with at least one decision you made yourself (a database schema choice, an API design tradeoff, anything).

## Days 61–90: Interview simulation mode

The last month is about pressure, not new content. Start doing timed mock interviews — even with a friend reading questions off a sheet counts. Revisit your weakest DSA pattern. Polish your resume so every bullet point has a number in it (users, time saved, percentage improved — anything measurable).

This is also when aptitude and HR prep should get 15–20 minutes daily. Not because it's hard, but because it's the thing people skip and then fumble in the actual round.

## Why most people don't finish this on their own

The honest reason 90-day roadmaps fail isn't lack of information — it's lack of structure. Nobody tells you what to do today, so day 4 becomes "watch one video," and by day 20 the plan is dead.

That's exactly why we built a daily 3-month placement roadmap delivered straight to WhatsApp — a structured to-do doc every morning, so you're never stuck deciding what today's session should be. If you'd rather follow a plan than build one from scratch, that's what it's there for.`,
  },
  {
    id: "p2",
    slug: "dsa-patterns-you-actually-need",
    title: "DSA Patterns You Actually Need to Know (Not All 500 LeetCode Problems)",
    excerpt:
      "You don't need to solve 500 problems to crack DSA rounds. Here are the core patterns that show up again and again in real placement interviews.",
    metaDescription:
      "You don't need to solve 500 problems to crack DSA rounds. Here are the core patterns that show up again and again in real placement interviews.",
    author: { name: "CodeStudio Team" },
    category: "DSA",
    tags: ["DSA", "Patterns", "LeetCode", "Interview Prep"],
    publishedAt: "2026-07-14",
    readTime: "7 min read",
    featured: true,
    readNextSlug: "why-students-fail-technical-interviews",
    content: `There's a very specific kind of panic that hits when you open a "450 DSA Questions" sheet for the first time. It looks like a to-do list designed by someone who doesn't want you to finish it.

Here's the thing nobody says out loud: interviewers aren't testing whether you've memorized 450 solutions. They're testing whether you recognize patterns. Once you see that "find the longest substring without repeating characters" and "find the maximum sum subarray of size k" are the same idea wearing different clothes, the whole subject gets smaller.

## The patterns that actually repeat

**Two Pointers** — Used for sorted array problems, pair-sum questions, and removing duplicates in place. If a question mentions a sorted array and asks for a pair or triplet, your brain should go here first.

**Sliding Window** — Anything about a "substring," "subarray," or "contiguous" with a size constraint. This single pattern covers a huge chunk of string and array questions asked in interviews.

**Fast & Slow Pointers** — Mostly linked lists: cycle detection, finding the middle, checking palindromes. Once you've drawn it out on paper twice, it stops being confusing.

**Binary Search (and its variants)** — Not just "find x in sorted array." Learn binary search on answer — used in problems like "minimum days to make bouquets" or "capacity to ship packages." This variant alone is asked far more than people expect.

**BFS/DFS on Trees and Graphs** — Level order traversal, connected components, shortest path in unweighted graphs. Most "medium" tree and graph questions are one of these two traversals with a small twist.

**Dynamic Programming — the starter set** — You don't need to solve every DP problem that exists. Master the 0/1 knapsack pattern, the longest common subsequence pattern, and the basic "climbing stairs" style recurrence. Almost every DP question in a placement interview traces back to one of these three shapes.

## How to actually practice this

Pick one pattern. Solve 4–5 problems only from that pattern, back to back. Notice what's identical between them before moving on. This is slower at first and much faster by week three, because you stop re-learning the same idea from scratch every time.

Resist the urge to jump to a new pattern just because you got bored. Recognition comes from repetition within a pattern, not variety across patterns.

## If you want this structured for you

Figuring out which pattern to study on which day, and getting problems that are actually ordered instead of random, is the part most students struggle with — not the coding itself. Our daily WhatsApp roadmap sends pattern-wise DSA problems in order, so you're not guessing what to solve next.`,
  },
  {
    id: "p3",
    slug: "ats-resume-mistakes",
    title: "ATS Resume Mistakes That Are Silently Getting You Rejected",
    excerpt:
      "Your resume might be getting filtered out before a human ever sees it. Here are the ATS mistakes engineering students make most often, and how to fix them.",
    metaDescription:
      "Your resume might be getting filtered out before a human ever sees it. Here are the ATS mistakes engineering students make most often, and how to fix them.",
    author: { name: "CodeStudio Team" },
    category: "Career",
    tags: ["Resume", "ATS", "Career", "Placements"],
    publishedAt: "2026-07-07",
    readTime: "7 min read",
    featured: false,
    readNextSlug: "off-campus-placements-guide",
    content: `Here's an uncomfortable fact: a good number of resumes never get read by a human. They get parsed by an Applicant Tracking System (ATS) first, and if the formatting confuses it, your resume gets filtered out — regardless of how good you actually are.

Most students blame their skills or their college tier when they don't hear back. Often, it's something much more fixable.

## Mistake 1: Tables, columns, and graphics

That two-column resume template with a skill bar chart looks great to your eyes. To an ATS parser, it can scramble the reading order completely, mixing your "Education" section into the middle of your "Projects" section. Stick to a single-column, plain layout. It's less exciting, but it actually gets read correctly.

## Mistake 2: Vague bullet points

"Worked on a web application using React" tells a recruiter nothing. Compare that to: "Built a React dashboard handling 200+ daily active users, reducing manual reporting time by 3 hours a week." The second version has a number, a scope, and an outcome — three things ATS keyword-matching and human reviewers both respond to.

## Mistake 3: Missing keywords from the job description

ATS systems often rank resumes by keyword overlap with the job posting. If the internship listing says "REST APIs" and your resume says "backend services," you might be losing points on a technicality. This doesn't mean stuffing keywords everywhere — it means mirroring the exact terms the company used, where it's honestly true.

## Mistake 4: Saving as an image or unusual file type

A resume exported as an image, or from an unusual design tool, may not parse at all. A clean PDF exported from a text-based document remains the safest choice.

## Mistake 5: One resume for every application

Using the exact same resume for a backend role and a data analyst role is one of the most common reasons qualified students get filtered out. You don't need ten versions — two or three tailored versions covering your main target roles is usually enough.

## The fix that actually works

Run your resume against the job description manually: highlight the top 8–10 skill words in the posting, then check how many appear in your resume, in the same phrasing. If it's under half, revise before you apply — not after you've been rejected five times.

If you want a resume template that's already ATS-safe and a real checklist to audit yours against, our placement prep community includes ATS-friendly resume templates alongside the daily prep roadmap.`,
  },
  {
    id: "p4",
    slug: "tell-me-about-yourself-without-sounding-rehearsed",
    title: 'How to Answer "Tell Me About Yourself" Without Sounding Rehearsed',
    excerpt:
      "The most asked interview question is also the most poorly answered. Here's a simple structure to sound natural, confident, and specific — not scripted.",
    metaDescription:
      "The most asked interview question is also the most poorly answered. Here's a simple structure to sound natural, confident, and specific — not scripted.",
    author: { name: "CodeStudio Team" },
    category: "Interview Prep",
    tags: ["HR Interview", "Behavioral", "Interview Prep"],
    publishedAt: "2026-06-30",
    readTime: "6 min read",
    featured: false,
    readNextSlug: "why-students-fail-technical-interviews",
    content: `It's the first question in almost every interview, and somehow still the one people mess up the most. Not because it's hard — because most answers fall into one of two traps: reading straight off the resume ("I am currently pursuing B.Tech in Computer Science from..."), or going so vague the interviewer learns nothing ("I'm a hardworking and dedicated individual").

Both versions waste the easiest 90 seconds you'll get in the entire interview.

## The structure that actually works

Think of your answer in three parts: **present, past, future** — in that order, not chronological.

**Present** — Start with what you're doing right now that's relevant. "I'm a final-year CSE student who's spent the last year focused on backend development and DSA." One sentence, no fluff.

**Past** — Pick one or two specific things that back that up. Not a list of every project you've done — the one or two that are most relevant to the role you're interviewing for. "I built a REST API for a food delivery clone that handles real-time order tracking, and I've solved around 300 DSA problems focused on graphs and DP."

**Future** — Connect it to why you're here. "I'm looking for a role where I can work on backend systems at scale, which is why this position caught my attention."

That's it. Thirty seconds, maybe forty-five. Not three minutes of your life story.

## Why "rehearsed" sounds bad even when the content is good

Rehearsed answers usually fail because of delivery, not content. If you've memorized a script word-for-word, your brain is busy recalling the exact next sentence instead of actually communicating — and interviewers can hear that hesitation and flatness.

Instead, memorize the structure (present, past, future) and the two or three specific facts you want to mention. Let the exact sentences vary each time you say it out loud. It'll sound more natural because it genuinely is more natural — you're speaking from a framework, not reciting lines.

## Practice it differently than you think

Don't practice in front of a mirror repeating the same words. Instead, say your answer out loud to three different people (or record yourself three times) and let the phrasing change slightly each time. By the third version, it stops feeling like a performance.

## One thing to avoid completely

Don't apologize for your background — "I know my college isn't that great, but..." or "I don't have great CGPA, but..." Nobody asked. Lead with what you can do, not what you're worried about.

If you want more HR and behavioral question breakdowns like this — plus the exact answer formulas for "Why should we hire you?" and STAR-method behavioral questions — they're part of the daily prep material in our WhatsApp placement community.`,
  },
  {
    id: "p5",
    slug: "system-design-for-freshers",
    title: "System Design for Freshers: What Interviewers Actually Test",
    excerpt:
      "System design rounds for freshers aren't about designing Netflix. Here's what's actually being evaluated, and how to prepare without a senior engineer's experience.",
    metaDescription:
      "System design rounds for freshers aren't about designing Netflix. Here's what's actually being evaluated, and how to prepare without a senior engineer's experience.",
    author: { name: "CodeStudio Team" },
    category: "System Design",
    tags: ["System Design", "Interview Prep", "Freshers"],
    publishedAt: "2026-06-23",
    readTime: "7 min read",
    featured: false,
    readNextSlug: "dsa-patterns-you-actually-need",
    content: `The phrase "system design round" makes most freshers panic, mostly because of YouTube videos titled "Design Netflix in 45 minutes" featuring load balancers, CDNs, and sharding strategies that took the presenter a decade of experience to actually understand.

Here's the relief: freshers are almost never expected to design Netflix. What's actually being tested in an entry-level system design round is much narrower — and much more learnable.

## What's really being evaluated

**Can you break a vague problem into pieces?** Interviewers give a deliberately underspecified prompt — "design a URL shortener" — specifically to see if you ask clarifying questions before diving in. Do you ask about expected scale? Read vs write ratio? That instinct matters more than the final diagram.

**Do you understand basic building blocks?** Not distributed systems theory — just the fundamentals: what a database index does, why you'd cache something, the difference between a relational and NoSQL store, what an API layer is for. If you can explain these clearly, you're already ahead of most fresher candidates.

**Can you reason about tradeoffs out loud?** "I'd use a relational database here because we need strong consistency for payments" is a complete, confident answer. You don't need the most optimal design — you need a defensible one, explained clearly.

## A simple prep plan that actually fits fresher-level rounds

Start with four classic beginner problems: a URL shortener, a rate limiter, a basic chat application, and a simple e-commerce cart system. For each one, practice the same four steps out loud: clarify requirements, define the core entities, sketch a basic API, then talk through storage choices.

You don't need architecture diagrams with fifteen boxes. A whiteboard sketch with a client, an API server, a database, and maybe a cache is a completely acceptable fresher-level answer if you can explain why each piece is there.

## The one habit that separates good answers from great ones

Say your assumptions out loud, always. "I'm assuming we need this to handle around 10,000 users a day, so I won't worry about horizontal scaling yet" shows the interviewer you understand that design decisions depend on scale — which is the entire point of the exercise.

If you're preparing for interviews at product-based companies and want structured system design material scoped specifically for freshers (not senior-engineer-level complexity), it's part of the interview kit inside our placement prep community.`,
  },
  {
    id: "p6",
    slug: "aptitude-prep-in-30-days",
    title: "Aptitude Prep in Under 30 Days: A No-Fluff Study Plan",
    excerpt:
      "Aptitude rounds eliminate more candidates than people admit. Here's a realistic 30-day plan to get through quant, logical reasoning and verbal without wasting weeks on it.",
    metaDescription:
      "Aptitude rounds eliminate more candidates than people admit. Here's a realistic 30-day plan to get through quant, logical reasoning and verbal without wasting weeks on it.",
    author: { name: "CodeStudio Team" },
    category: "Interview Prep",
    tags: ["Aptitude", "Placements", "Study Plan"],
    publishedAt: "2026-06-16",
    readTime: "7 min read",
    featured: false,
    readNextSlug: "90-day-placement-roadmap",
    content: `Aptitude is the round nobody wants to talk about because it feels beneath a "real" engineer's skill set. Then it quietly eliminates a huge chunk of the candidate pool in the very first stage of a hiring drive — TCS NQT, Infosys, Wipro, and most mass-recruiter tests lead with aptitude, not coding.

The good news: aptitude is the most learnable round in the entire process. Unlike DSA, it's not really about problem-solving intuition — it's about knowing a fixed set of formulas and question types cold.

## Week 1: Quant fundamentals

Focus on the topics that appear in almost every test: percentages, profit & loss, time-speed-distance, time & work, and simple/compound interest. These five topics alone cover a huge share of quant sections. Don't touch permutations/combinations or probability yet — they're lower frequency and higher effort per question.

## Week 2: Logical reasoning

This is pure pattern recognition: series completion, blood relations, coding-decoding, syllogisms, and seating arrangements. The skill here isn't intelligence, it's exposure — the more variations of "circular seating arrangement" you've seen, the faster you spot the trick in a new one. Do 10–15 questions a day from just two topics at a time.

## Week 3: Verbal and data interpretation

Verbal ability for most tech company tests is not literature-level English — it's error spotting, sentence correction, and reading comprehension under time pressure. Practice reading a passage in under 90 seconds before answering. For data interpretation, practice reading bar graphs, pie charts, and tables quickly — the math is usually simple, the bottleneck is reading speed.

## Week 4: Full mock tests, timed

This is the week most students skip, and it's the most important one. Aptitude tests are as much about speed under pressure as they are about knowing the method. Take at least 5 full-length timed mocks in this final week, and review every wrong answer the same day — not "later."

## The mistake that wastes the most time

Studying topics in isolation without timing yourself. You can know how to solve a time-and-work problem perfectly and still fail the section if it takes you four minutes instead of ninety seconds. Time yourself from day one, even during topic-wise practice.

If you'd rather follow a structured day-by-day aptitude plan instead of building one yourself, it's included as part of the 90-day roadmap inside our WhatsApp placement community.`,
  },
  {
    id: "p7",
    slug: "zero-dsa-to-placement-ready",
    title: "From Zero DSA to Placement-Ready: A Beginner's Roadmap",
    excerpt:
      "Never solved a DSA problem before? Here's a realistic starting point that doesn't assume you already know what a two-pointer is.",
    metaDescription:
      "Never solved a DSA problem before? Here's a realistic starting point that doesn't assume you already know what a two-pointer is.",
    author: { name: "CodeStudio Team" },
    category: "DSA",
    tags: ["DSA", "Beginners", "Roadmap"],
    publishedAt: "2026-06-09",
    readTime: "8 min read",
    featured: true,
    readNextSlug: "dsa-patterns-you-actually-need",
    content: `There's a specific kind of dread that comes from opening a DSA roadmap that assumes you already know what recursion is, what Big-O means, and why arrays and linked lists are different. If you're starting from genuinely zero, most "beginner" guides still skip several steps ahead of you.

This one doesn't.

## Step 1: Learn to read code before you write algorithms

Before pattern-matching or problem-solving, make sure you're actually comfortable with your chosen language — loops, conditionals, functions, and basic data structures (arrays, strings, dictionaries/maps). If you're still translating syntax in your head while trying to think about logic, you're doing two hard things at once. Fix the easier one first.

## Step 2: Understand time complexity like a rule of thumb, not a math proof

You don't need a formal proof of Big-O notation on day one. You need the practical version: a loop through n elements is O(n). A loop inside a loop is usually O(n²). This is enough to get through the first month of practice — the deeper understanding builds naturally as you solve more problems.

## Step 3: Arrays and strings first, always

Almost every beginner roadmap should start here, because these are the data structures every other topic builds on. Practice basic traversal, searching, and simple manipulation problems before touching linked lists or trees. Give this stage two to three weeks, not two days.

## Step 4: Linked lists, stacks, and queues

These introduce the idea of structures that aren't just "a list of things" — they have rules about how you access them. Spend time drawing these out on paper. Genuinely — most beginners who struggle here haven't visualized what a pointer actually does.

## Step 5: Recursion, before trees

Recursion trips up almost everyone the first time, and trying to learn trees before you're comfortable with recursion makes both harder simultaneously. Practice simple recursive problems (factorial, Fibonacci, sum of digits) until the "function calling itself" idea stops feeling like magic.

## Step 6: Only now — trees, graphs, and DP

By the time you reach this stage, you should already recognize patterns from arrays and strings. Trees and graphs are just "arrays with more complicated connections," and dynamic programming is often "recursion with memory." Neither is as scary once steps 1–5 are solid.

## The real timeline

Most students trying to rush this compress six to eight weeks of foundational work into one panicked week before placements start — and it shows. If you genuinely start from zero, give yourself 8–10 weeks for this foundation before expecting to solve medium-level interview questions comfortably.

If you want this same progression delivered as a structured daily plan instead of figuring out the order yourself, that's exactly what our WhatsApp placement roadmap is built around.`,
  },
  {
    id: "p8",
    slug: "why-students-fail-technical-interviews",
    title: "Why Most Students Fail Technical Interviews (And How to Fix It)",
    excerpt:
      "It's rarely about not knowing enough DSA. Here are the real, fixable reasons students fail technical interviews after months of preparation.",
    metaDescription:
      "It's rarely about not knowing enough DSA. Here are the real, fixable reasons students fail technical interviews after months of preparation.",
    author: { name: "CodeStudio Team" },
    category: "Interview Prep",
    tags: ["Interview Prep", "Technical Interview", "Placements"],
    publishedAt: "2026-06-02",
    readTime: "7 min read",
    featured: false,
    readNextSlug: "dsa-patterns-you-actually-need",
    content: `It's one of the most confusing experiences in placement season: a student solves 300+ DSA problems, knows their CS core subjects cold, and still walks out of a technical interview feeling like it went badly. The problem usually isn't preparation volume — it's a handful of specific, fixable habits.

## They solve problems, but never explain them out loud

Solving a problem silently on LeetCode and solving a problem while narrating your thought process to another human are two different skills. Interviewers are grading your communication as much as your final answer. If you've never practiced talking through your approach before writing code, the interview is the first time you're doing it — under pressure, in front of a stranger.

**Fix:** Practice at least one problem a day out loud, even alone. Explain your approach before you type a single line.

## They jump straight to code

A huge chunk of interview failures happen in the first two minutes — a candidate hears the problem and immediately starts writing code, without clarifying constraints or discussing an approach. Interviewers often can't tell if you got lucky or actually understood the problem when this happens.

**Fix:** Always restate the problem in your own words, ask about edge cases and constraints, and mention your intended approach before coding.

## They don't test their own code

Writing a solution and immediately saying "I think this works" is a red flag. Strong candidates trace through their code with a sample input, out loud, catching their own bugs before the interviewer has to point them out.

**Fix:** Build the habit of dry-running your solution with one normal case and one edge case, every single time — even in practice.

## They freeze on unfamiliar problems

If your entire prep was memorizing solutions to specific LeetCode problems rather than understanding patterns, an unfamiliar variation can feel like starting from zero — because in a sense, it is. This is the most common failure mode for students who "prepared a lot" but still struggled.

**Fix:** When practicing, spend less time on the tenth problem of a pattern you already know, and more time attempting genuinely unfamiliar problems under time pressure.

## They treat CS core as separate from coding

Interviewers often blend the two — asking how a hash map is implemented internally, or what happens at the OS level when your recursive function runs out of stack space. Treating DSA and CS fundamentals as unrelated subjects leaves gaps exactly where interviewers like to probe.

## The underlying fix

Almost all of these come down to one thing: practicing in conditions that don't resemble the real interview. Silent practice, unlimited time, and only familiar problems build false confidence. Timed, spoken, unfamiliar practice is uncomfortable — which is exactly why it works.

If you want structured mock-interview practice and pattern-based problems (not just a random list), that's built into the daily plan inside our placement prep community.`,
  },
  {
    id: "p9",
    slug: "off-campus-placements-guide",
    title: "Off-Campus Placements: How to Get Noticed Without a College Tag",
    excerpt:
      "If your college doesn't get top recruiters on campus, here's a practical, non-generic guide to landing off-campus offers.",
    metaDescription:
      "If your college doesn't get top recruiters on campus, here's a practical, non-generic guide to landing off-campus offers.",
    author: { name: "CodeStudio Team" },
    category: "Career",
    tags: ["Off-Campus", "Placements", "Career", "LinkedIn"],
    publishedAt: "2026-05-26",
    readTime: "7 min read",
    featured: false,
    readNextSlug: "ats-resume-mistakes",
    content: `If your college isn't on the shortlist for the recruiters you actually want to work for, the usual advice — "just apply on the careers page" — isn't advice at all. Off-campus hiring is a genuinely different game, with different rules for getting noticed. Here's what actually moves the needle.

## Referrals beat applications, every time

A cold application on a careers portal competes with thousands of others and is often filtered by an ATS before a human sees it. A referral skips most of that. You don't need to know someone personally — a short, specific, respectful message to an employee at your target company on LinkedIn asking about a referral has a far higher response rate than people expect, especially if you mention something specific about their work.

What actually works: mention a specific project or post of theirs, keep the message under 4 lines, and ask a clear, low-effort question (not "please refer me").

## Off-campus drives and hiring pages are worth checking daily, not weekly

Off-campus openings, especially at mid-size product companies and startups, often fill quickly and don't stay listed long. A once-a-week check means you're seeing postings after the best window to apply has passed. A short daily habit — even 10 minutes scanning a few hiring alert channels — matters more than one long session.

## Your GitHub and LinkedIn matter more than in on-campus hiring

When there's no campus reputation or placement cell vouching for you, recruiters lean more heavily on your public profile. A GitHub with real, working projects (not just forked tutorials) and a LinkedIn that's actually filled out — headline, experience, projects — does real work here. Spend an afternoon making both look like they belong to someone who's serious, not someone who signed up and never returned.

## Contests and open-source count more than people think

Participating in coding contests (even mid-tier performance) or contributing to a real open-source project gives you something concrete to talk about and, often, a visible public trail recruiters can check. This isn't necessary for everyone, but it's one of the highest-leverage things you can do if you have a few extra hours a week.

## Rejections are volume, not judgment

Off-campus hiring involves far more rejection per offer than on-campus placement, simply because you're competing in an open pool instead of a filtered one. Ten silent applications isn't a signal that you're not good enough — it's the normal shape of this process. Most successful off-campus candidates apply to far more roles than their on-campus peers.

If you want a running feed of off-campus and internship openings, filtered instead of spammy, that's part of the hiring alerts inside our placement prep community.`,
  },
  {
    id: "p10",
    slug: "best-dsa-sheets-for-placement-preparation-2026",
    title: "Best DSA Sheets for Placement Preparation in 2026 (Complete Guide)",
    excerpt:
      "Striver A2Z, Love Babbar 450, NeetCode 150, Blind 75, Apna College and LeetCode Top Interview 150 — compared by problem count, difficulty and time to finish, so you can pick one sheet and actually complete it.",
    metaDescription:
      "Compare the best DSA sheets for placements in 2026 — Striver A2Z, Love Babbar 450, NeetCode 150, Blind 75, Apna College and LeetCode Top Interview 150 — with a level-wise pick guide.",
    author: { name: "CodeStudio Team" },
    category: "DSA",
    tags: ["DSA", "Sheets", "Placements", "Striver", "Blind 75", "NeetCode"],
    publishedAt: "2026-08-03",
    readTime: "10 min read",
    featured: true,
    readNextSlug: "how-to-prepare-for-placement-in-3-months",
    faqs: [
      {
        q: "Which DSA sheet is best for placement preparation in 2026?",
        a: "For most BTech students, Striver's A2Z DSA Sheet is the best all-round choice if you have 4+ months. If you're short on time, NeetCode 150 or Blind 75 are faster, high-signal alternatives. The best sheet is the one that matches your timeline and current level.",
      },
      {
        q: "Should I do Striver's sheet or Love Babbar's sheet?",
        a: "Both cover similar ground at around 450 problems. Striver A2Z has better video explanations and a more structured learning path, making it the stronger choice for 2026. Love Babbar 450 is still solid, especially for service companies or if you already have a routine built around it.",
      },
      {
        q: "Is Blind 75 enough for placements?",
        a: "For most Indian campus placements, yes — if you have genuinely understood every problem rather than memorised solutions. For FAANG or top product companies it is a starting point, not the finish line; pair it with NeetCode 150 for complete coverage.",
      },
      {
        q: "How long does it take to complete NeetCode 150?",
        a: "At 2-3 problems per day, 8-10 weeks is realistic. At 4-5 problems per day with revision you can finish in 5-6 weeks. Depth matters more than speed.",
      },
      {
        q: "Can I do multiple DSA sheets at the same time?",
        a: "No. Finish one, then move on. Running two sheets in parallel means covering topics twice at the cost of depth and revision. The only exception is using Blind 75 as a revision tool after finishing a larger sheet like NeetCode 150.",
      },
      {
        q: "What's the difference between Striver's SDE Sheet and A2Z Sheet?",
        a: "The SDE Sheet (~180 problems) is interview-focused and assumes you already know DSA basics. The A2Z Sheet (~474 problems) is a full learning path from basics to advanced. Start from scratch with A2Z; if placements are 2-3 months away and you have a base, the SDE Sheet is faster.",
      },
    ],
    content: `**TL;DR — In Summary**

- **Beginners with 4-6 months:** Striver's A2Z DSA Sheet is the gold standard. It builds everything from scratch.
- **Intermediate students (3-4 months):** Love Babbar 450 or NeetCode 150 give solid, structured coverage without overwhelming you.
- **FAANG / product company targets:** NeetCode 150 first, then layer in Blind 75 for rapid revision.
- **Under 3 months to placement?** Blind 75 or LeetCode Top Interview 150 — pick one and finish it. Don't jump between sheets.

Every placement season, the same debate erupts in college groups: *Striver or Love Babbar? Blind 75 or NeetCode 150?*

The honest answer is that no single DSA sheet is universally best — the right one depends entirely on how much time you have, where you are right now, and which companies you're targeting. This guide cuts through the noise and tells you exactly what each sheet is, who it's for, and what to pick for your situation.

## What is a DSA sheet and why does it matter for placements?

A DSA sheet is a curated list of coding problems, organised by topic or difficulty, designed to prepare you for technical interviews. Instead of randomly grinding thousands of LeetCode problems, you follow a structured set that covers the patterns companies actually test.

Why does it matter? Because placement interviews — whether it's TCS, Infosys, or a product startup — almost always include a data structures and algorithms round. Companies don't test everything; they test the same 15-20 patterns repeatedly. A good DSA sheet maps those patterns for you.

The difference between a student who clears the coding round and one who doesn't usually isn't raw intelligence. It's structured preparation.

## Top DSA sheets compared (2026)

| Sheet Name | Problems | Best For | Difficulty | Time to Complete |
| --- | --- | --- | --- | --- |
| Striver's A2Z DSA Sheet | ~474 | Beginners to advanced | Easy → Hard | 3-6 months |
| Love Babbar DSA Sheet | 450 | Intermediate students | Easy → Hard | 2-4 months |
| NeetCode 150 | 150 | FAANG-focused prep | Medium → Hard | 8-12 weeks |
| Blind 75 | 75 | Fast revision / short timeline | Medium → Hard | 4-6 weeks |
| Apna College DSA Sheet | ~375 | Hindi-medium learners, beginners | Easy → Medium | 2-3 months |
| FAANG DSA Sheet | ~150 | Product company targeting | Medium → Hard | 6-10 weeks |
| Top Interview 150 (LeetCode) | 150 | Broad interview coverage | Easy → Hard | 10-12 weeks |

## Striver's A2Z DSA Sheet

**Creator:** Raj Vikramaditya (Striver) · **Platform:** takeuforward.org

Striver's A2Z is the most comprehensive free DSA resource in the Indian placement ecosystem right now. It covers ~474 problems across 19 chapters, starting from absolute basics (time complexity, arrays) and going all the way to advanced graphs and DP. Every problem comes with a video explanation.

**Pro:** Zero-to-hero structure — you genuinely don't need any other resource if you follow it consistently.

**Con:** It's long. At 2 hours a day, expect 3-4 months minimum. If placements are six weeks away, this isn't your sheet.

## Love Babbar DSA Sheet (450 questions)

**Creator:** Love Babbar · **Platform:** GeeksforGeeks

One of the first widely-adopted placement sheets in India, and it still holds up. It covers 15 topics — arrays, strings, linked lists, DP, graphs, trees and more — with a logical difficulty ramp within each topic.

**Pro:** Topic-wise grouping makes it easy to track progress and go deep on weak areas.

**Con:** Some problems are older and don't reflect current interview patterns at product companies. Good for service companies (TCS, Wipro, Cognizant) and mid-tier product firms.

## NeetCode 150

**Creator:** NeetCode · **Platform:** neetcode.io

NeetCode 150 is a strict superset of Blind 75 — every Blind 75 problem is in here, plus 75 more covering backtracking, tries, greedy and advanced DP. The platform itself is excellent: pattern-organised, with written and video solutions for every problem.

**Pro:** Best balance of depth and speed for FAANG-style interviews. The pattern-first approach trains you to recognise problem types fast.

**Con:** Skips fundamentals entirely. If you're still shaky on recursion or basic sorting, do a beginner sheet first.

## Blind 75

**Creator:** Yangshun Tay · **Platform:** neetcode.io/practice/blind75, techinterviewhandbook.org

75 problems. That's it. Blind 75 is the fastest credible path to interview-ready DSA. It covers all the core patterns — arrays, two pointers, sliding window, trees, graphs, DP — in a minimal, high-signal set.

**Pro:** Completable in 4-6 weeks. Perfect for final-month revision or if you already have a solid base.

**Con:** Narrow coverage. Companies that go deep on graphs, backtracking or system design will expose gaps quickly. Don't treat it as a complete prep plan.

## Apna College DSA Sheet

**Creators:** Shradha Khapra & Aman Dhattarwal · **Platform:** apnacollege.in

Around 375 problems, tightly integrated with their free YouTube DSA course. If you learn better in Hindi and want video explanations alongside every problem, this is the most beginner-friendly option available.

**Pro:** Excellent for students who find English-only resources intimidating. Day-wise structure keeps you accountable.

**Con:** Lighter on advanced topics like segment trees, advanced graphs and complex DP compared to Striver A2Z.

## FAANG DSA Sheet

The "FAANG DSA sheet" isn't one official sheet — it's a label used for ~150-problem curated lists targeting Google, Meta, Amazon and similar companies. These typically focus on medium-hard problems across arrays, graphs, DP, trees and system design patterns.

**Pro:** Highly targeted. If you know your target companies, a FAANG-focused sheet cuts prep time by removing irrelevant problems.

**Con:** No single authoritative source, and quality varies. Stick to NeetCode 150 or LeetCode Top Interview 150 as your FAANG-ready sheet.

## Top Interview 150 (LeetCode)

**Platform:** leetcode.com/studyplan/top-interview-150

LeetCode's own curated list of 150 original and classic problems, covering every major topic from arrays and hashing to tries and 2D DP, with official editorials and a 10-12 week prep window.

**Pro:** Backed by LeetCode's own data on what gets asked. High-quality editorials for every problem.

**Con:** Less pattern-focused than NeetCode 150 — you'll need to identify patterns yourself.

## How to choose the right DSA sheet for your level

### If you're a beginner (0-50 problems solved)

You need structure and explanations more than a large problem count.

- **Pick:** Striver's A2Z DSA Sheet or Apna College DSA Sheet
- Start with arrays and strings. Don't skip the basics.
- Aim for 3-5 problems per day consistently — that beats 20 problems in a weekend followed by a dead week.
- Don't touch Blind 75 yet. Without pattern recognition you'll memorise solutions without understanding them.

### If you're intermediate (50-200 problems solved)

You know the basics but need to level up on medium problems and build speed.

- **Pick:** Love Babbar 450 or NeetCode 150
- Targeting service companies (TCS, Infosys, Wipro, Accenture)? Love Babbar 450 is more than enough.
- Targeting product startups or mid-tier product companies? Go with NeetCode 150.
- Attack your weakest topics first, not the ones you already know.

### If you're targeting FAANG / product companies

- **Pick:** NeetCode 150 as your primary sheet
- After finishing it, use Blind 75 as a rapid revision checklist before interviews
- Add LeetCode company-tagged problems for your target companies in the final 2-3 weeks
- Mock interviews matter more than new problems at this stage — at least two timed mocks per week

### If you have less than 3 months

- **Pick:** Blind 75 (if basics are fine) or LeetCode Top Interview 150 (for broader coverage)
- Do not start Striver A2Z now — you won't finish it and you'll panic
- Spend the last two weeks on revision and mock tests, not new problems
- One sheet done properly beats three sheets half-done

## How to use a DSA sheet effectively (mistakes to avoid)

**Mistake 1: Jumping between sheets.** The single biggest trap. Pick one sheet and finish it. The best sheet is the one you actually complete.

**Mistake 2: Reading solutions without attempting.** Give every problem 20-30 minutes of genuine effort first. Reading first trains your memory, not your problem-solving.

**Mistake 3: Skipping revision.** Revisit problems you struggled with every 7-10 days. Spaced repetition converts "I've seen this" into "I can solve this cold."

**Mistake 4: Ignoring time complexity.** Practise stating time and space complexity out loud as you code — interviewers always ask.

**Mistake 5: Treating the sheet as a checklist.** After every problem ask: what pattern does this use? After 100 problems you should categorise a new problem within 30 seconds.

**Mistake 6: No mock interviews.** Do at least one timed mock per week from month two onwards — contest mode, a mock platform, or a friend on a call all work.

## Frequently asked questions

**Which DSA sheet is best for placement preparation in 2026?** Striver's A2Z if you have 4+ months; NeetCode 150 or Blind 75 if you're short on time. The best sheet matches your timeline and level.

**Should I do Striver's sheet or Love Babbar's sheet?** Both are ~450 problems. Striver A2Z has better explanations and a more structured path, so it's the stronger 2026 choice.

**Is Blind 75 enough for placements?** For most Indian campus placements, yes — if you understood every problem. For FAANG, pair it with NeetCode 150.

**How long does NeetCode 150 take?** 8-10 weeks at 2-3 problems a day; 5-6 weeks at a faster pace with revision.

**Can I do multiple sheets at once?** No. Finish one, then use Blind 75 as revision afterwards.

**SDE Sheet vs A2Z Sheet?** SDE (~180 problems) assumes basics and is interview-focused; A2Z (~474) is a full learning path from scratch.

## Useful sources

- Striver's A2Z DSA Sheet — takeuforward.org
- Striver's SDE Sheet — takeuforward.org
- Love Babbar DSA Sheet — geeksforgeeks.org
- NeetCode 150 and Blind 75 — neetcode.io
- Blind 75 / Grind 75 — techinterviewhandbook.org
- Apna College DSA Practice — apnacollege.in
- LeetCode Top Interview 150 — leetcode.com`,
  },
  {
    id: "p11",
    slug: "how-to-prepare-for-placement-in-3-months",
    title: "How to Prepare for Placement in 3 Months — Week-by-Week Roadmap",
    excerpt:
      "A 12-week placement preparation roadmap with exact weekly topics, daily targets and a daily schedule template — built for BTech CSE students in India.",
    metaDescription:
      "A week-by-week 3-month placement preparation roadmap: DSA foundations, advanced DSA plus CS core, mock interviews and company prep, with daily targets.",
    author: { name: "CodeStudio Team" },
    category: "Interview Prep",
    tags: ["Placements", "Roadmap", "DSA", "Interview Prep", "Aptitude"],
    publishedAt: "2026-08-03",
    readTime: "12 min read",
    featured: true,
    readNextSlug: "best-dsa-sheets-for-placement-preparation-2026",
    faqs: [
      {
        q: "Can I crack placements in 3 months with no DSA background?",
        a: "Yes, for service companies and many mid-tier product companies. Starting from zero, spend the first two weeks on absolute basics — arrays, time complexity and basic problem-solving patterns — before jumping into the full plan. Three months from zero won't get you to FAANG, but it can get you a solid SDE role.",
      },
      {
        q: "Which DSA sheet should I follow for a 3-month plan?",
        a: "Striver's A2Z DSA Sheet is the most comprehensive and structured option for campus placements. If you're short on time, NeetCode 150 is a tighter 150-problem list covering the essential patterns. Pick one and finish it — don't run both.",
      },
      {
        q: "How many problems should I solve per day?",
        a: "2-3 problems per day is the right target. Understanding the pattern, edge cases and complexity of 3 problems beats rushing through 10 with solutions open. Over three months, aim for 100-130 well-understood problems.",
      },
      {
        q: "Should I focus on one language or multiple?",
        a: "One language all the way through. C++ is fastest for competitive-style problems, Python is the most concise, Java is fine if you know it well. Interviewers care about your problem-solving approach, not your language choice.",
      },
      {
        q: "What if my college placements are earlier than 3 months away?",
        a: "Compress the plan. With 6 weeks, do Month 1 in 3 weeks covering only the highest-frequency topics (arrays, strings, trees, graphs) and spend the last 3 weeks on CS fundamentals plus mock interviews. Deprioritise DP.",
      },
      {
        q: "Is aptitude really that important?",
        a: "More than most students think. At TCS, Infosys, Wipro and Cognizant the aptitude round is the first filter and eliminates a large share of candidates before any coding. 30 minutes a day from Week 1 puts you comfortably ahead.",
      },
    ],
    content: `**In Summary (TL;DR)**

- **Month 1 (Weeks 1-4):** DSA foundations — arrays, strings, linked lists, stacks, queues, trees, sorting, hashing
- **Month 2 (Weeks 5-8):** Advanced DSA (graphs, DP) + CS core subjects (OS, DBMS, CN, OOP) + aptitude
- **Month 3 (Weeks 9-12):** Mock interviews, resume finalisation, company-specific prep and final revision
- **Daily target:** 2 DSA problems + 30 min aptitude + 1 CS topic + 30 min revision
- **Bottom line:** 3 months is enough to crack most Indian campus placements if you follow a structured plan and don't waste time switching resources

Three months. That's roughly 90 days. It feels tight — and honestly, it is. But it's also more than enough to go from "I haven't touched DSA since second year" to cracking a solid SDE role at a product or service company.

This guide is built specifically for BTech CSE students in India, especially at Tier 2 and Tier 3 colleges where placement season hits fast and prep support is thin. No vague advice like "practice consistently" — a week-by-week plan with exact topics, daily targets and the resources that actually work.

## Is 3 months enough for placement preparation?

Short answer: yes, for most companies. Tight but doable for product-based companies. Not enough for FAANG without prior prep.

- **Service companies (TCS, Infosys, Wipro, Cognizant):** More than enough. Their tests lean on aptitude and basic DSA — crackable in 6-8 weeks of focused prep.
- **Mid-tier product companies (Zoho, Freshworks, Paytm, Razorpay, Juspay):** Doable in 3 months if you're disciplined. They test medium DSA and CS fundamentals.
- **Top product companies (Google, Microsoft, Amazon, Flipkart, Atlassian):** Tight. You can get interview-ready, but you'll need to be efficient — no wasted days.

Set the expectation clearly: you're not going to master every DSA topic. You're going to get *interview-ready* — able to solve easy-to-medium problems under time pressure, explain your thought process, and hold a technical conversation on OS/DBMS/CN.

## What you need to cover (the placement syllabus)

Campus placement rounds typically have 3-4 stages: an online test (aptitude + coding), a technical interview, sometimes a system design round, and an HR interview.

### DSA (Data Structures & Algorithms)

The biggest chunk — plan to spend 60-65% of your total prep time here.

- **Arrays and Strings** — two pointers, sliding window, prefix sums
- **Linked Lists** — reversal, cycle detection, merge
- **Stacks and Queues** — monotonic stack, BFS patterns
- **Trees and BST** — traversals, LCA, height problems
- **Recursion and Backtracking** — subsets, permutations
- **Sorting and Searching** — binary search variants, merge sort internals
- **Hashing** — frequency maps, two-sum patterns
- **Graphs** — BFS, DFS, shortest path (Dijkstra), cycle detection
- **Dynamic Programming** — 1D DP, knapsack, LCS, LIS

You do not need Tries, segment trees or advanced graph algorithms for most campus placements. Save those for FAANG-specific prep.

### Core CS subjects (OS, DBMS, CN, OOP)

Technical interviews at almost every company ask 3-5 questions from these subjects. Don't skip them.

- **OS:** processes vs threads, scheduling algorithms, deadlocks (Banker's algorithm), memory management, paging, virtual memory
- **DBMS:** normalisation (1NF-BCNF), SQL queries (joins, subqueries, aggregates), transactions, ACID properties, indexing
- **CN:** OSI vs TCP/IP, TCP vs UDP, HTTP/HTTPS, DNS, subnetting basics, routing protocols
- **OOP:** four pillars (encapsulation, inheritance, polymorphism, abstraction), SOLID principles, design patterns (Singleton, Factory), virtual functions

### Aptitude & reasoning

Most online tests have a 20-30 minute aptitude section, and students who skip it lose easy marks. Focus on percentages, profit/loss, time-speed-distance, time and work, number series, logical reasoning, syllogisms and data interpretation.

### System design (for SDE roles)

Basic awareness helps even in fresher interviews. You don't need to design Netflix — know load balancers, SQL vs NoSQL, caching (Redis), REST APIs and scalability basics. For most campus placements this is a bonus, not a requirement.

### Resume + communication

Start your resume in Week 1, not Week 11. Keep it to one page, ATS-friendly, with quantified project descriptions. Practise your self-introduction out loud — interviewers notice.

## Month 1 — DSA foundations (Weeks 1-4)

The goal is a solid base in core DSA so Month 2's advanced topics don't feel like a wall.

| Week | Topics | Daily Target | Resources |
| --- | --- | --- | --- |
| Week 1 | Arrays, strings, time & space complexity | 2-3 problems/day + 1 complexity concept | Striver's A2Z (Arrays), NeetCode 150 (Arrays & Hashing) |
| Week 2 | Linked lists, stacks, queues | 2 problems/day + 1 concept | Striver's A2Z (Linked List, Stack & Queue) |
| Week 3 | Trees, BST, recursion | 2 problems/day, focus on traversals | Striver's A2Z (Binary Trees, BST), GFG tree articles |
| Week 4 | Sorting, binary search, hashing | 3 problems/day, mix easy and medium | Striver's A2Z (Sorting, Binary Search), NeetCode (Binary Search) |

Week 1 is the hardest week psychologically. You'll feel slow — that's normal. The speed comes in Week 3. By the end of Month 1 you should have solved 50-60 problems.

## Month 2 — Advanced DSA + CS core (Weeks 5-8)

This is where most students fall behind. The fix: time-box each subject strictly. Don't let DBMS eat your entire day.

| Week | Topics | Daily Target | Resources |
| --- | --- | --- | --- |
| Week 5 | Graphs — BFS, DFS, cycle detection, shortest path | 2 graph problems/day + concept video | Striver's A2Z (Graphs), NeetCode (Graphs) |
| Week 6 | DP — 1D DP, knapsack, LCS, LIS | 1-2 DP problems/day (quality > quantity) | Striver's DP playlist, NeetCode (1-D, 2-D DP) |
| Week 7 | OS + DBMS fundamentals | 1 OS topic + 1 DBMS topic/day, 5 aptitude questions | GFG GATE CS notes, InterviewBit CS topics |
| Week 8 | CN + OOP + aptitude sprint | 1 CN topic + 1 OOP concept/day, 10 aptitude questions | GFG GATE CS notes, IndiaBix aptitude sets |

DP breaks most people. Don't try 10 DP problems a day — solve 1-2, understand the recurrence completely, then revisit after two days. That spaced repetition is what makes DP stick.

By the end of Month 2 you should have solved 100-120 total problems and have revision notes for all four CS subjects.

## Month 3 — Mock interviews + company prep (Weeks 9-12)

Month 3 is not about learning new things. It's about converting preparation into performance under pressure — exactly where most students underinvest.

| Week | Focus | Daily Target | Resources |
| --- | --- | --- | --- |
| Week 9 | Mock coding tests + resume finalisation | 1 timed mock test/day (45-60 min) | LeetCode contests, InterviewBit mocks, senior resume review |
| Week 10 | Mock technical interviews + HR prep | 1 mock interview/day, prepare 5 HR answers | Peer or AI mocks, GFG interview experiences |
| Week 11 | Company-specific practice | 10 company-specific questions/day | GFG company-wise questions, LeetCode company tags |
| Week 12 | Final revision + mindset | Quick revision, 1 mock test, rest and sleep | Your own notes from Months 1-2 |

Week 12 is not a cram week. Learning new topics now means walking into interviews exhausted and second-guessing yourself. Revise, rest, and show up sharp.

## Daily schedule template

Assumes roughly 4-5 focused hours per day alongside college.

| Time Block | Activity | Duration |
| --- | --- | --- |
| Morning (7-9 AM) | DSA problem solving — 2 problems, no hints for the first 20 minutes | 2 hours |
| Afternoon (2-3 PM) | CS subject study — 1 topic from OS/DBMS/CN/OOP with notes | 1 hour |
| Evening (6-7 PM) | Aptitude practice — 10-15 questions | 30-45 min |
| Night (9-10 PM) | Revision — re-read today's notes, review yesterday's solutions | 30-45 min |
| Weekend mornings | Full-length timed mock test | 60-90 min |
| Weekend evenings | Weak topic revisit + resume/project work | 60 min |

What makes this schedule actually work:

- **No phones during the morning DSA block.** Two hours of deep focus beats five hours of distracted grinding.
- **Keep a mistakes log.** Every problem you got wrong or needed a hint for — write down the pattern. Review the log every Sunday.
- **Don't skip weekends.** One full mock test per weekend is non-negotiable in Month 3.

## Common mistakes that kill placement prep

- **Doing too many DSA sheets simultaneously.** Pick one — Striver's A2Z or NeetCode 150 — and finish it. Depth beats breadth.
- **Not revising solved problems.** Re-solve problems from two weeks ago every Sunday. Spaced repetition converts "I've seen this" into "I can solve this."
- **Skipping mock interviews.** Reading about interviews and doing them are different skills. Do at least 5-6 mocks in Month 3 so you've practised thinking out loud.
- **Ignoring aptitude until the last week.** Aptitude rounds eliminate a huge chunk of candidates. 30 minutes daily from Week 1 beats a 3-day binge.
- **Not building the resume until placement season starts.** Start in Week 1, get it reviewed, quantify projects ("built a REST API handling 500 requests/second" beats "built a backend project").
- **Switching languages mid-prep.** Pick one language and stick with it. Switching in Week 7 costs more time than it saves.

## Frequently asked questions

**Can I crack placements in 3 months with no DSA background?** Yes for service companies and many mid-tier product companies. Spend the first two weeks on absolute basics before starting the full plan.

**Which DSA sheet should I follow?** Striver's A2Z for full coverage, NeetCode 150 if you're short on time. Don't run both.

**How many problems per day?** 2-3, understood deeply. Target 100-130 well-understood problems over three months.

**One language or multiple?** One, all the way through.

**What if placements are earlier?** Compress: highest-frequency topics in 3 weeks, then CS fundamentals plus mocks.

**Is aptitude really that important?** Yes — it's the first filter at most service companies.

## Useful sources

- Striver's A2Z DSA Sheet — takeuforward.org
- NeetCode 150 practice problems — neetcode.io
- GeeksforGeeks GATE CS notes (OS, DBMS, CN, OOP) — geeksforgeeks.org
- IndiaBix aptitude questions & answers — indiabix.com
- GeeksforGeeks complete placement preparation guide`,
  },
];

