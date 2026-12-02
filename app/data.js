export const SITE = {
  name: 'Parijat Biswas',
  url: 'https://parijatbiswas.vercel.app',
  email: 'parijatb32@gmail.com',
  github: 'https://github.com/parijat1222q',
  linkedin: 'https://www.linkedin.com/in/parijat-biswas1/',
  role: 'Backend engineer',
  tagline:
    'Founding Engineer at Inferred, building a digital twin platform for healthcare operations. I also fix real bugs in open source projects.',
};

export const stats = [
  { value: '36', label: 'pull requests merged', note: 'across 25 open source projects' },
  { value: '1st', label: 'IdeaJam 2026', note: 'JIS Group startup competition, with Inferred' },
  { value: '10+', label: 'certifications', note: 'cloud, AI/ML, data, Docker and Kubernetes' },
];

export const experience = [
  {
    role: 'Founding Engineer',
    org: 'Inferred',
    period: 'Feb 2026 to now',
    text: 'Part of the founding team building a sovereign digital twin platform for critical healthcare operations. The team won IdeaJam 2026 and is now looking for hospital pilots and mentors.',
  },
  {
    role: 'Organiser',
    org: 'GDG on Campus, SurTech',
    period: 'Oct 2026 to now',
    text: 'One of three organisers for 2026-27. Ran Orientation 2026 with a core team of leads and volunteers.',
  },
  {
    role: 'AI-ML Virtual Intern',
    org: 'Google Developers Group, AICTE',
    period: 'Jul to Sep 2025',
    text: 'Ten weeks on computer vision with TensorFlow: object detection, image classification and image product search.',
  },
];

export const openSource = [
  { repo: 'redis/redis-py', title: 'Record stream lag for unified XREAD responses', pr: 4504, href: 'https://github.com/redis/redis-py/pull/4504', note: 'Stream lag metrics were dropped for unified XREAD and XREADGROUP responses.' },
  { repo: 'scipy/scipy', title: 'Divide by the TRSYL scale factor in the Sylvester and Lyapunov solvers', pr: 26805, href: 'https://github.com/scipy/scipy/pull/26805', note: 'Fixes the scale factor used by the Sylvester and Lyapunov solvers.' },
  { repo: 'mozilla/rhino', title: 'Preserve valid noncharacters when decoding URIs', pr: 2581, href: 'https://github.com/mozilla/rhino/pull/2581', note: 'decodeURI replaced valid U+FFFE and U+FFFF code points.' },
  { repo: 'apache/commons-math', title: 'Order enumerated real masses when computing quantiles', pr: 353, href: 'https://github.com/apache/commons-math/pull/353', note: 'Quantiles were wrong for unsorted values with duplicate masses.' },
  { repo: 'jgrapht/jgrapht', title: 'Preserve edge-distinct paths in bounded-pruned Yen', pr: 1419, href: 'https://github.com/jgrapht/jgrapht/pull/1419', note: 'The Yen k-shortest-paths search now keeps edge-distinct paths when it prunes.' },
  { repo: 'gorakhargosh/watchdog', title: 'Fix duplicate polling events when renaming a hard link', pr: 1426, href: 'https://github.com/gorakhargosh/watchdog/pull/1426', note: 'A rename reported both a move and a delete event.' },
];

export const MERGED_PRS_URL =
  'https://github.com/search?q=is%3Apr+author%3Aparijat1222q+is%3Amerged+is%3Apublic+-user%3Aparijat1222q&type=pullrequests';

export const projects = [
  {
    title: 'ossforge',
    kind: 'CLI, Python',
    text: 'Scouts, vets, verifies and submits open source contributions, with a daily cap and a safety layer so it stays useful to maintainers.',
    href: 'https://github.com/parijat1222q/ossforge',
  },
  {
    title: 'ASCII Portrait Live',
    kind: 'Browser app, JavaScript',
    text: 'Turns a photo into a living portrait made of ASCII characters. Runs fully in the browser with face detection, colour modes and PNG or video export. Nothing is uploaded.',
    href: 'https://github.com/parijat1222q/ascii-portrait-live',
  },
  {
    title: 'Agentic Verification Pipeline',
    kind: 'RAG, Python',
    text: 'Built for KDSH 2026, Track A. Checks character backstories against long novels with Pathway ingestion, local embeddings and an extract, retrieve, verify agent loop that returns scored evidence.',
    href: 'https://github.com/parijat1222q/Agentic-Verification-Pipeline',
  },
  {
    title: 'Emotional Support Agent',
    kind: 'Conversational AI, Python',
    text: 'A conversational agent with a temporal knowledge graph, hybrid retrieval and agentic reasoning.',
    href: 'https://github.com/parijat1222q/Hyper-Personalized-Emotional-Support-Agent',
  },
  {
    title: 'interviewAI',
    kind: 'Web app, TypeScript',
    text: 'Mock interviews driven by AI, with performance analytics, resume tools and a job tracker in one place.',
    href: 'https://github.com/parijat1222q/interviewAI',
  },
  {
    title: 'MEDORA',
    kind: 'Backend, TypeScript',
    text: 'Backend for booking a doctor through an AI phone call.',
    href: 'https://github.com/parijat1222q/MEDORA-backend-',
  },
];

export const certifications = [
  { name: 'Neo4j Certified Professional', by: 'Neo4j', when: 'Jun 2025', href: 'https://graphacademy.neo4j.com/c/7c0ec9ae-5d42-4e54-8ce5-e6b6a0d411c5/' },
  { name: 'Google AI-ML Virtual Internship', by: 'AICTE and Google for Developers', when: 'Jul 2025', href: 'https://aictecert.eduskillsfoundation.org/pages/home/verify.php?cert=f2d7584c7634bbe249202cce39f08b60' },
  { name: 'Fundamentals of Docker and Kubernetes', by: 'Scaler', when: 'Jan 2026', href: 'https://moonshot.scaler.com/s/sl/Vs_Rf-5YtA' },
  { name: 'Data Analytics Job Simulation', by: 'Deloitte Australia, Forage', when: 'Nov 2025', href: 'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_69158495c54ec440e174926a_1763019487158_completion_certificate.pdf' },
  { name: 'Python 3.4.3 Training', by: 'Spoken Tutorial, IIT Bombay', when: 'Nov 2025', href: 'https://www.linkedin.com/in/parijat-biswas1/overlay/Certifications/1511773520/treasury/' },
  { name: 'PromptGen 2025 Workshop', by: 'MLSA SurTech', when: 'Sep 2025', href: 'https://www.linkedin.com/in/parijat-biswas1/overlay/Certifications/275560941/treasury/' },
  { name: 'Android App Development', by: 'Ardent Computech', when: 'Apr 2026', href: 'https://certificate.ardentsoftware.co.in/generate/192987' },
  { name: 'Web Dev with AngularJS and Node.js', by: 'Ardent Computech', when: '2026', href: 'https://www.linkedin.com/in/parijat-biswas1/overlay/Certifications/282140719/treasury/' },
  { name: 'Google Cloud Skills Boost, Arcade', by: 'Google Cloud', when: 'Aug to Dec 2024', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7316534426786545664/' },
  { name: 'IdeaJam 2026 Winner', by: 'JIS Group', when: 'Apr 2026', href: 'https://www.linkedin.com/in/parijat-biswas1/overlay/Certifications/727690399/treasury/' },
];

export const writing = [
  {
    title: 'Is the AI Infrastructure Bubble Showing Its First Major Crack?',
    text: 'What Oracle invoking a force majeure clause with a data center financing partner says about AI infrastructure spending.',
    tag: 'LinkedIn article',
    href: 'https://www.linkedin.com/pulse/ai-infrastructure-bubble-showing-its-first-major-crack-parijat-biswas-mk5tf/',
  },
  {
    title: 'Accuracy Alone Isn\u2019t Enough: Rethinking Digital Twins for Real-World Decisions',
    text: 'Why a digital twin has to support decisions, not just mirror reality with dashboards and forecasts.',
    tag: 'LinkedIn article',
    href: 'https://www.linkedin.com/pulse/accuracy-alone-isnt-enough-rethinking-digital-twins-decisions-biswas-j2u8c/',
  },
  {
    title: 'How Systems Talk: The Different API Styles',
    text: 'REST and the other API paradigms, explained with one picture: asking a huge library for data.',
    tag: 'LinkedIn article',
    href: 'https://www.linkedin.com/pulse/how-systems-talk-different-api-styles-parijat-biswas-wf3me/',
  },
  {
    title: 'Microservices Architecture: The Hidden Engine Behind Spotify Wrapped',
    text: 'How Spotify designs, scales and delivers millions of personalized reports with distributed systems.',
    tag: 'Medium',
    href: 'https://medium.com/@parijatb32/microservices-architecture-the-hidden-engine-behind-spotify-wrapped-7b65ebea2419',
  },
  {
    title: 'DevFest Kolkata 2026: what the speakers taught me',
    text: 'Takeaways from nine talks on AI agents, on-device AI with Gemma, and Google ADK.',
    tag: 'LinkedIn post',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7530968696723435520/',
  },
  {
    title: 'Merged open source pull requests, one line each',
    text: 'A small, focused fix for a real bug beats a big change. Fixes in redis-py, rhino, commons-math and more.',
    tag: 'LinkedIn post',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7527476776563007488/',
  },
  {
    title: 'Inferred wins IdeaJam 2026',
    text: 'How we pitched a sovereign digital twin platform for healthcare and what the jury said.',
    tag: 'LinkedIn post',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7462457078817652737/',
  },
];

export const skills = {
  Languages: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C', 'C++'],
  Backend: ['Node.js', 'Flask', 'FastAPI', 'Express', 'REST APIs'],
  Data: ['PostgreSQL', 'MongoDB', 'MySQL', 'Neo4j', 'Redis'],
  Cloud: ['Docker', 'Kubernetes', 'Google Cloud'],
  AI: ['TensorFlow', 'RAG', 'Computer vision'],
};
