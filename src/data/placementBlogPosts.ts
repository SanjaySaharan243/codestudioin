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
    title: "Best DSA Sheets for Placement Preparation in 2026: Complete Guide",
    excerpt:
      "Striver A2Z, Love Babbar 450, NeetCode 150, Blind 75 and Apna College — compared honestly, so you can pick one sheet and actually finish it.",
    metaDescription:
      "Striver A2Z, Love Babbar 450, NeetCode 150, Blind 75 compared. Pick the right DSA sheet for your timeline and level.",
    author: { name: "CodeStudio Team" },
    category: "DSA",
    tags: ["DSA", "Sheets", "Placements", "Striver", "Blind 75"],
    publishedAt: "2026-07-08",
    readTime: "10 min read",
    featured: true,
    readNextSlug: "how-to-prepare-for-placement-in-3-months",
    content: `Every placement season the same question comes back: which DSA sheet should I follow? The honest answer is that almost any well-known sheet works — what fails is switching between four of them in two months. This guide compares the popular ones so you can pick one based on your timeline and level, and then stop shopping.

## Striver A2Z DSA Sheet (~450 problems)

**Best for:** students starting from near-zero who have 3–6 months.

Striver's A2Z sheet is the most structured option available. It goes step by step from basics (patterns, arrays, sorting) through recursion, binary search, trees, graphs and DP, and it explicitly orders topics so you never hit a problem that needs a concept you haven't learned yet. Every step has video explanations attached.

The tradeoff is volume. Finishing A2Z honestly takes months of steady work. If your placement drive is six weeks away, this is not the sheet to start.

## Love Babbar 450 DSA Sheet

**Best for:** students who want breadth and topic-wise coverage for service and mid-tier product companies.

The 450 sheet is organised strictly by topic — arrays, matrices, strings, searching and sorting, linked lists, trees, graphs, DP, and so on. It's excellent as a topic-wise revision bank: if your interview is on trees, you have thirty tree questions in one place.

The weakness is ordering. It doesn't teach patterns progressively, so beginners can feel dropped in the deep end. It works best when you already know the basics and want systematic coverage.

## Blind 75

**Best for:** students with 4–8 weeks who need maximum output per hour.

Blind 75 is the classic short list: seventy-five problems chosen because they represent the patterns that repeat most often in real interviews. If you can only solve one sheet before your interviews, this is the highest signal-to-effort choice available.

It's deliberately not comprehensive. It assumes you can already code comfortably and just need to see the important patterns.

## NeetCode 150

**Best for:** students who liked Blind 75 but want a bit more depth and better explanations.

NeetCode 150 is essentially Blind 75 expanded and grouped by pattern (sliding window, two pointers, intervals, graphs, DP subsets), with clean video walkthroughs for every problem. It's currently the best middle ground: big enough to cover the important patterns properly, small enough to finish in 6–10 weeks.

## Apna College Sheet

**Best for:** absolute beginners who are still getting comfortable with a language.

The Apna College sheet is gentler than the others and pairs closely with beginner course content. It's a good on-ramp, but treat it as step zero — you'll want to move to NeetCode 150 or A2Z after it.

## How to choose in one minute

- **6+ months, starting from scratch:** Striver A2Z.
- **3 months, basics already fine:** NeetCode 150.
- **4–6 weeks, interviews close:** Blind 75.
- **Topic-wise revision before a specific round:** Love Babbar 450.
- **Still learning the language:** Apna College, then move up.

## The part that actually decides your outcome

Sheet choice matters far less than three habits: solving daily instead of in weekend bursts, re-solving problems you got wrong after a week, and writing your own short note on each pattern rather than only watching a solution.

Whatever you pick, commit to it for at least a month before judging it. Every sheet on this list has put people into good companies. None of them work half-finished.`,
  },
  {
    id: "p11",
    slug: "how-to-prepare-for-placement-in-3-months",
    title: "How to Prepare for Placement in 3 Months: Week-by-Week Roadmap",
    excerpt:
      "A week-by-week 3-month plan split into foundation, core CS and mock-interview phases — with daily targets you can actually hit alongside college.",
    metaDescription:
      "A week-by-week 3-month placement preparation roadmap with daily targets for DSA, CS core, aptitude and mock interviews.",
    author: { name: "CodeStudio Team" },
    category: "Interview Prep",
    tags: ["Placements", "Roadmap", "DSA", "Interview Prep"],
    publishedAt: "2026-07-08",
    readTime: "11 min read",
    featured: true,
    readNextSlug: "best-dsa-sheets-for-placement-preparation-2026",
    content: `Three months is enough time to go from shaky to interview-ready — but only with a fixed weekly structure. This is that structure: twelve weeks, three phases, with what to do each week and roughly how long it should take per day (2–4 hours, adjustable around classes).

## Month 1 — Foundation (Weeks 1–4)

The goal this month is patterns and fluency, not hard problems.

**Week 1 — Language + complexity.** Get fully comfortable in one language (C++, Java or Python). Time and space complexity, arrays, strings, basic sorting. Target: 3 easy problems a day.

**Week 2 — Two pointers, sliding window, prefix sums.** These three patterns cover a surprising share of screening rounds. Solve 3–4 problems per pattern before moving on.

**Week 3 — Binary search + recursion.** Binary search on answers is worth extra attention; it shows up constantly and most candidates only know the textbook version. Start recursion with subsets and permutations.

**Week 4 — Hashing, stacks, queues + first revision.** End the week by re-solving five problems from weeks 1–3 without looking at solutions. Whatever you fail here is your real weak spot.

Start 20 minutes of aptitude (percentages, ratios, time-and-work) three times a week from week 2 onwards. It compounds quietly.

## Month 2 — Depth and CS core (Weeks 5–8)

Now you add the topics that interviews actually dig into, plus core CS in parallel.

**Week 5 — Linked lists + trees basics.** Traversals, height, diameter, BST operations.

**Week 6 — Trees advanced + heaps.** Lowest common ancestor, views, top-K problems with heaps.

**Week 7 — Graphs.** BFS, DFS, cycle detection, topological sort, shortest paths. Do not skip this — graph questions separate candidates more than DP does.

**Week 8 — Dynamic programming basics.** Knapsack, LIS, subsequence problems. Aim for understanding recurrence-to-tabulation, not memorising solutions.

Run core CS alongside, roughly 45 minutes a day: **OS** in weeks 5–6 (processes, threads, deadlock, memory, scheduling), **DBMS** in week 7 (normalisation, joins, indexing, transactions, ACID), **Computer Networks + OOP** in week 8 (OSI/TCP-IP, HTTP, and the four OOP pillars with real code examples).

Also this month: build or finish one project you can explain end to end, and write the first draft of your resume.

## Month 3 — Mocks and company prep (Weeks 9–12)

No new topics after week 9. This month is pressure and polish.

**Week 9 — Timed practice.** Two 45-minute timed sessions per day, mixed topics, no hints. Log every problem you couldn't finish.

**Week 10 — Weak-area repair + SQL.** Attack the list from week 9. Add SQL queries (joins, group by, window functions) — a lot of companies test this separately.

**Week 11 — Mock interviews + HR.** At least four full mock interviews (AI or peer), each with feedback. Prepare your stories: introduction, projects, strengths and weaknesses, why this company. Say them out loud; reading them silently doesn't build fluency.

**Week 12 — Company-specific revision.** Practise the company-wise question sets for the firms visiting your campus, revisit your own pattern notes, finalise your ATS-friendly resume, and reduce load in the last two days so you're not exhausted on drive day.

## Daily template that keeps this sustainable

- 60–90 min DSA (new pattern or timed set)
- 45 min core CS
- 20 min aptitude or SQL
- 15 min revision of yesterday's notes

## The two rules that decide whether this works

Consistency beats intensity: 2 hours every day for twelve weeks beats a heroic fourteen-hour weekend followed by five idle days. And revision is not optional — a problem you solved once and never revisited is a problem you cannot solve in an interview.

Follow the weeks in order, keep the log of what you get wrong, and by week 12 you'll walk into interviews with evidence instead of hope.`,
  },
];

