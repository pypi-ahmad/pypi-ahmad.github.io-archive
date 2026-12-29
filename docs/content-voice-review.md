# Content and voice review

Scope: the words on the site, not the visual design. Read from `modernized/whole/src/data/` (homePage, greeting, contact, experience, caseStudies, skills, fde, projects, studyResources) plus `PRODUCT.md`, `routes.js` and two JSX files to see what is visible. I did not view rendered pages. Every fact, metric and disclosure is treated as fixed; the rewrites below change wording only.

## 1. Verdict

The content is good: plain, specific, honestly qualified, with no hype words and sentences that average 11.5 words (longest 28). It needs a short polish pass, not a rewrite. The worthwhile fixes are the weak "I worked on" verb on the five home metric cards, feature-list project descriptions, and a handful of undefined abbreviations. A few other findings from the earlier review are weaker than first thought (section 3, items 4 to 6).

## 2. What works

- **Short, plain sentences.** My count over 619 sentences in nine data files: mean 11.5 words, max 28, none over 30; three are over 25. GOV.UK says to check sentences over 25 words ([GOV.UK style guide](https://www.gov.uk/guidance/style-guide/a-to-z)). Digital.gov asks for shorter words and active voice ([Writing for understanding](https://digital.gov/guides/plain-language/writing)).
- **Objective tone.** A word search found none of: utilize, leverage, passionate, cutting-edge, world-class, seamless, robust, powerful, innovative. NN/G found boastful "marketese" disliked, and an objective rewrite scored 27% higher in measured usability. Caveat: that was a 1997 test with 51 users on a tourism site ([Nielsen, How Users Read on the Web](https://www.nngroup.com/articles/how-users-read-on-the-web/); [Morkes and Nielsen](https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/)). NN/G's 2020 eyetracking review says scanning behavior has not changed ([Moran](https://www.nngroup.com/articles/how-people-read-online/)).
- **Honest qualification builds trust.** Nielsen: "credibility suffers when users clearly see that the site exaggerates." NN/G also says clear writing is perceived as more transparent and credible ([Loranger, plain language](https://www.nngroup.com/articles/plain-language-experts/)).
- **Case-study shape matches hiring-manager asks.** NN/G surveyed 204 UX hiring managers (an adjacent field, not AI): show the messy process, and say whether the work achieved a result and by how much ([Krause, UX portfolios](https://www.nngroup.com/articles/ux-design-portfolios/)). `experience.js` has problem, finding, decisions, lesson and outcomes.
- **Scannable structure.** Short items, labelled metric callouts, one idea per entry (Nielsen's list of scannable text).

## 3. What to change, ranked

### 1. The five home metric cards all say "I worked on" (confirmed)

- Evidence: `homePage.js`, `outcomes[0..4].contribution`, e.g. "I worked on Milvus retrieval, reranking, and failure-aware routing."
- Guidance: "Use the strongest, most direct form of the verb possible" ([Digital.gov](https://digital.gov/guides/plain-language/writing)). "Worked on" does not say what the person did, which is the question a hiring manager asks of a team result.
- The site already has stronger verbs for the same facts: `experience.js` says "Contributed Milvus retrieval...", "Built a Playwright MCP tool...", "Iterated prompts, implemented canonical comparison...".
- Rewrite:
  - Card 1: "I contributed Milvus retrieval, reranking, and failure-aware routing."
  - Card 2: "I built a Playwright MCP tool that uses accessibility-tree snapshots and compressed observations."
  - Card 4: "I iterated prompts, implemented canonical comparison, and expanded evaluation."
  - Cards 3 and 5: `experience.js` says "Designed confidence-aware four-pass extraction, retries, and validation", so "I designed ..." is likely for card 3. Card 5 has no matching verb in the data. Owner must confirm both (section 5).
- Keep "contributed" wherever the result is a team result; do not upgrade it to "led".

### 2. Project cards list features and tools, not purpose (confirmed, narrowed)

- Evidence: `projects.js`, e.g. "Local-first CrewAI and LangGraph coding crew with planning, parallel specialists, review, testing, debugging, documentation, and quality gates." All 12 descriptions start with what the thing is and then stack nouns. They are not bare tool lists, and the case studies in `caseStudies.js` do give problem, decisions, evidence and limitations. Personal projects have no production metrics, so the missing "outcome" can only be what a user can do.
- Guidance: lead with the result for the reader. NN/G: "Show me how you started with an opportunity and produced real value" is a quoted hiring manager ([Krause](https://www.nngroup.com/articles/ux-design-portfolios/)). Concise, scannable text beat the control by 58% and 47% ([Morkes and Nielsen](https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/)).
- Rewrite (same facts, verb first, tools last):
  - Before: "Local-first CrewAI and LangGraph coding crew with planning, parallel specialists, review, testing, debugging, documentation, and quality gates."
  - After: "A coding crew that runs locally. It plans a task, splits the work across parallel specialists, then reviews, tests, debugs, and documents the result, with quality gates. Built with CrewAI and LangGraph."
  - Before: "GraphRAG document Q&A agent using LangGraph and ArcadeDB for extraction, community detection, hybrid retrieval, verification, and cross-document comparison."
  - After: "Ask questions across a set of documents. The agent extracts a knowledge graph, detects communities, retrieves with hybrid search, verifies results, and compares documents. Built with LangGraph and ArcadeDB."

### 3. Undefined shorthand (confirmed; wider than listed)

- Evidence: never expanded anywhere in the data: CU (`experience.js` "use CU for Markdown generation"; `skills.js` "over CU Markdown"), CLU and LUIS (`experience.js` careerStages "migrating LUIS to Azure CLU"), RPA ("Produce RPA-ready CSV/JSON"), NPI/EIN ("NPI/EIN identifier validation"), FMCG (3 uses in `experience.js`), PHI. "Failure-aware routing" is a coined phrase used 4 times (`homePage.js`, `experience.js`, `fde.js`) and is never explained.
- Guidance: it depends on the reader. NN/G says jargon is relative; if all readers know a term, use it plain, and over-explaining can make experts feel the page is not for them ([Moran, jargon](https://www.nngroup.com/articles/technical-jargon/)). Your readers are mixed (recruiters and hiring managers), so the same article's rule applies: write "full phrase (acronym)" at first use. GOV.UK says the same: explain in full on first use per page ([style guide](https://www.gov.uk/guidance/style-guide/a-to-z)). NN/G also warns that invented or branded terms take time to be understood ([Loranger](https://www.nngroup.com/articles/plain-language-experts/)).
- Rewrite, first use only:
  - "We changed the approach to use CU for Markdown generation" becomes "...to use it for Markdown generation" (Azure Content Understanding is named one sentence earlier).
  - "Produce RPA-ready CSV/JSON" becomes "Produce CSV/JSON ready for robotic process automation (RPA)".
  - "migrating LUIS to Azure CLU" becomes "migrating from LUIS (Language Understanding Intelligent Service) to Azure Conversational Language Understanding (CLU)". This also lengthens a 28-word sentence, so split it after "NLP processing".
  - "NPI/EIN identifier validation" becomes "National Provider Identifier (NPI) and Employer Identification Number (EIN) validation". Owner to confirm these are the identifiers meant.
  - FMCG: "fast-moving consumer goods (FMCG)" at first use per page.

### 4. Home qualifier wording repeats and duplicates the number (refined)

- Evidence: `homePage.js` card 3 context: "Deloitte: improved extraction accuracy from 80–81% to 92%+ in internal evaluation." repeats the metric printed above it. Cards 1 and 3 start "Deloitte:"; cards 2, 4, 5 do not. "Internal evaluation/benchmark/employer" appears 13 times across home, experience and skills.
- Guidance: the repetition of qualifiers is not itself a fault. `PRODUCT.md` principle 1 requires a label by each number, and NN/G ties exaggeration to lost credibility. The cost is length: concise text scored 58% higher. The earlier "repeated too many times" claim is only partly supported; I found no primary source that says disclosures are too frequent.
- Rewrite: keep the label, drop the restated number and make all five parallel. Card 3 context: "Deloitte, internal evaluation. Tested in recurring 100-file runs." (the 100-file fact is in `experience.js`). Cards 2, 4, 5: "Deloitte, internal evaluation." plus their existing sample detail.

### 5. Projects intro is mildly promotional (refined, low priority)

- Evidence: `projects.js` `projectsHeader.description`: "Explore the AI tools... You’ll also find source code, diagrams, and implementation notes..." The sentences are 11, 14 and 20 words and not boastful, so this is not marketese in NN/G's sense. The real issue: "each case study explains ... the results" promises results, while `caseStudies.js` limitations often say a project has no benchmark result.
- Rewrite: "Public AI projects I built, each with source code. Case studies cover the problem, my approach, what the evidence shows, and what I learned, with diagrams and implementation notes." "What the evidence shows" is my wording; the owner should confirm it fits.

### 6. Full name is not in the home page text (partly refuted)

- Evidence: the name is visible on `/study-resources` ("Created by Ahmad Mujtaba", `StudyResourcesPage.jsx`), in every tab title (`routes.js`) and in JSON-LD (`seo.js`). Header shows "ahmad.m()"; the footer shows "by Ahmad" (`greeting.js` `title2`, used only in `Footer.jsx`).
- Guidance: Nielsen: credibility matters "since it is unclear who is behind information on the Web." That argues for a visible full name, not a logo alone.
- Rewrite: set `title2` to "Ahmad Mujtaba" (one string, one consumer).

### 7. Smaller items

- Abstract headings: `experience.js` title "LLM architectures and event-driven cloud systems." NN/G wants meaningful, not clever, headings. Option: "Production AI work at Deloitte and Cognizant."
- Mixed stance: `homePage.js` closing says "I’m selective about new roles"; `contact.js` says "I’m open to remote-first production AI ... roles". Both may be true, but the pair reads as mixed signals. Owner choice.
- `homePage.js` `featuredProfessionalProjects[1].summary` and `[2].summary` start with imperatives ("Combine...", "Improve...") while the first is a noun phrase. Make them parallel.

## 4. Leave alone

- The disclosures and limitation paragraphs (`disclosureNote`, `limitations`, exam-prep notice). They are why the site is credible; do not compress them.
- "Not production expertise" on skills and FDE: two different pages, two different wordings.
- Sentence length and plain punctuation; both already meet GOV.UK and Digital.gov.
- Third person in `fde.description` and `studyResources.description` (finding 6 in my earlier list, refuted as a reader problem): `routes.js` uses them only as page meta descriptions, and the visible body is first person. This does break the `PRODUCT.md` first-person rule on paper, and a snippet in the third person is normal. Optional only.
- Curly apostrophes ("I’m"): `HomePageData.test.js` bans only em/en dashes and curly double quotes.

## 5. Open questions for the owner

1. Cards 3 and 5: which verb is accurate ("designed", "built", "contributed")?
2. What does "failure-aware routing" mean in one plain clause? I will not guess.
3. Are NPI and EIN the National Provider Identifier and Employer Identification Number?
4. Is the home closing "selective" or "open"? Pick one stance.
5. Which metric set renders on home (`outcomes` or `homeMetrics`)? I did not check.
6. Who is the main reader to optimize for: recruiter or hiring engineer? That decides how much to expand abbreviations.

## 6. Sources

Fetched 2026-12-29 (text read directly).

- NN/G, How Users Read on the Web (Nielsen, 1997-09-30): https://www.nngroup.com/articles/how-users-read-on-the-web/
- NN/G, Concise, SCANNABLE, and Objective (Morkes and Nielsen, 1997-01-01): https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/
- NN/G, How People Read Online: New and Old Findings (Moran, 2020-04-05): https://www.nngroup.com/articles/how-people-read-online/
- NN/G, Plain Language Is for Everyone, Even Experts (Loranger, 2017-10-08): https://www.nngroup.com/articles/plain-language-experts/
- NN/G, Dealing with Technical or Professional Jargon (Moran, 2023-03-19): https://www.nngroup.com/articles/technical-jargon/
- NN/G, 5 Steps to Creating a UX-Design Portfolio (Krause, 2019-08-04): https://www.nngroup.com/articles/ux-design-portfolios/
- Digital.gov, Writing for understanding: https://digital.gov/guides/plain-language/writing
- GOV.UK, Style guide A to Z: https://www.gov.uk/guidance/style-guide/a-to-z

Not verified: the Ladders eye-tracking resume study (recruiters spend about 7.4 seconds on a first screen). The original PDF returned 403/404 from every copy I tried, and a search summary notes a critique that the sample is not described. Secondary, unverified; I did not rely on it. NN/G's 1997 studies are old and small; the 2020 review supports the scanning finding only.
