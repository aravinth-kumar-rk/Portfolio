/*
 * Portfolio content source.
 * Update the [TODO] entries only with verified information.
 * Project concepts are intentionally labelled Planned until they are built.
 */
window.PORTFOLIO_DATA = {
  ui: {
    menu: "Menu",
    navigation: "Navigation",
    navigationRange: "01 — 06",
    emailMe: "Email me",
    portfolio: "PORTFOLIO",
    illustration: "Illustration",
    concept: "CONCEPT",
    terminalStatus: "PYTHON 3 · LIVE PREVIEW",
    plannedBuild: "PLANNED BUILD",
    inProgress: "IN PROGRESS / ALWAYS",
    skip: "Skip to content"
  },

  profile: {
    name: "Aravinth Kumar R",
    firstName: "Aravinth",
    role: "Aspiring AI Engineer",
    headline: "Aspiring AI Engineer building solutions to real-world problems.",
    availability: "Open to internships",
    bio: "I'm a second-year BE CSE student and coding club leader. I work in Python and I'm currently learning machine learning.",
    email: "aravinth.r80222@gmail.com",
    github: "https://github.com/aravinth-kumar-rk",
    linkedin: "https://www.linkedin.com/in/aravinthkumar-ai",
    photo: "assets/hero.png"
  },

  navigation: [
    { id: "home", number: "01", label: "Home" },
    { id: "about", number: "02", label: "About" },
    { id: "projects", number: "03", label: "Projects" },
    { id: "skills", number: "04", label: "Skills" },
    { id: "journey", number: "05", label: "Journey" },
    { id: "contact", number: "06", label: "Contact" }
  ],

  home: {
    eyebrow: "Aspiring AI Engineer · BE CSE · 2nd Year",
    title: ["Aravinth", "Kumar R"],
    headline: "Building solutions to real-world problems.",
    primaryAction: "View projects",
    secondaryAction: "Copy email",
    marquee: "PYTHON · MACHINE LEARNING · BE CSE · 2ND YEAR · CODING CLUB LEADER · OPEN TO INTERNSHIPS · BUILDING IN PUBLIC",
    quickFacts: [
      { label: "Degree", value: "BE CSE", detail: "2nd Year" },
      { label: "Leadership", value: "Coding Club", detail: "Leader" },
      { label: "Core language", value: "Python", detail: "Intermediate" },
      { label: "Current focus", value: "Machine Learning", detail: "Learning" }
    ],
    focusHeading: "Curious by default.\nPractical by design.",
    focusBody: "I'm building my foundations in Python and machine learning, with a focus on understanding how useful software is designed, built, and improved. I want to turn what I learn into projects that solve practical problems.",
    focusTags: ["Python", "Machine Learning", "Problem solving", "Learning in public"],
    terminalTitle: "aravinth_ai.py",
    terminalLines: [
      "student_profile = {",
      '    "name": "Aravinth Kumar R",',
      '    "role": "Aspiring AI Engineer",',
      '    "degree": "BE CSE · 2nd Year",',
      '    "working_with": ["Python"],',
      '    "currently_learning": "Machine Learning",',
      '    "status": "building step by step"',
      "}"
    ],
    terminalOutput: "# Keep learning. Keep building."
  },

  about: {
    eyebrow: "02 / A little about me",
    title: "A learner who likes to build.",
    introLabel: "The short version",
    bio: "I'm a second-year BE CSE student and coding club leader. I work in Python and I'm currently learning machine learning.",
    focusLabel: "What I'm focused on",
    focus: "Right now, I'm strengthening my programming fundamentals and learning how machine learning workflows fit together — from data preparation to training and evaluating a model.",
    note: "I believe good engineering starts with a clear problem, a working baseline, and the patience to improve it.",
    workHeading: "How I work",
    workIntro: "A simple process I want to bring to every project.",
    workPrinciples: [
      { number: "01", title: "Start with a real problem", body: "Understand who has the problem, what makes it difficult, and what a useful outcome would look like." },
      { number: "02", title: "Build a working baseline", body: "Start with the simplest useful version, test the fundamentals, and improve it in small steps." },
      { number: "03", title: "Document everything clearly", body: "Explain the decisions, tools, limitations, and next steps so the work can be understood and improved." }
    ]
  },

  projects: {
    eyebrow: "03 / Selected concepts",
    title: "Ideas worth building.",
    intro: "These are planned learning projects, not completed products. Each brief outlines a practical direction I want to explore as my skills develop.",
    viewBrief: "View brief",
    closeBrief: "Close brief",
    showIdeas: "Show more ideas",
    hideIdeas: "Hide extra ideas",
    planned: "Planned",
    problemLabel: "Problem",
    approachLabel: "Approach",
    toolsLabel: "Tools",
    stepsLabel: "Build sequence",
    projects: [
      {
        id: "marks",
        title: "Student Marks Predictor",
        summary: "Explore how study patterns and historical results could help estimate academic performance.",
        tools: ["Python", "scikit-learn", "pandas", "NumPy"],
        problem: "Students and educators may benefit from understanding how different study and attendance patterns relate to academic results. Any prediction should be treated as an estimate, not a guarantee.",
        approach: "Begin with a small, clearly documented dataset; inspect and clean the data; establish a baseline regression model; then compare results using an appropriate evaluation method.",
        steps: [
          "Find or create an ethically usable sample dataset and document its source.",
          "Explore missing values, feature relationships, and data quality.",
          "Train a simple baseline model and evaluate it on held-out data.",
          "Explain limitations and present predictions with clear context."
        ],
        animation: "slide"
      },
      {
        id: "spam",
        title: "Spam Message Classifier",
        summary: "A small text-classification experiment that separates likely spam from normal messages.",
        tools: ["Python", "scikit-learn", "TF-IDF", "NLP"],
        problem: "Unwanted messages can make it harder to find useful communication. A text classifier can help explore patterns that distinguish spam-like content from ordinary messages.",
        approach: "Prepare a labelled text dataset, convert messages into TF-IDF features, train a baseline classifier, and inspect both correct and incorrect predictions.",
        steps: [
          "Choose a labelled dataset and review its categories and limitations.",
          "Clean the text and split examples into training and test sets.",
          "Create TF-IDF features and train a baseline classifier.",
          "Review false positives and false negatives before improving the model."
        ],
        animation: "split"
      },
      {
        id: "notes",
        title: "Study Notes Q&A Assistant",
        summary: "Explore a question-and-answer workflow grounded in a student's own notes.",
        tools: ["Python", "LLM API", "Embeddings", "RAG"],
        problem: "Students often have notes spread across files and pages. Finding a specific explanation can take time, especially when the question is phrased differently from the source material.",
        approach: "Prepare and split notes into searchable chunks, retrieve relevant passages for a question, and use an LLM API to draft an answer grounded in those passages.",
        steps: [
          "Select a small set of notes and extract their text responsibly.",
          "Split the material into useful chunks and create embeddings.",
          "Retrieve relevant chunks for a question and pass them as context.",
          "Show source context and identify questions the notes cannot answer."
        ],
        animation: "fold"
      }
    ],
    extraIdeas: [
      { title: "Smart Attendance Tracker", summary: "Explore a simple attendance record and reporting workflow." },
      { title: "Handwritten Digit Reader", summary: "Learn image classification using a handwritten-digit dataset." },
      { title: "Resume Keyword Checker", summary: "Compare a resume with a role description and highlight relevant terms." }
    ]
  },

  skills: {
    eyebrow: "04 / Tools & foundations",
    title: "Skills in progress.",
    intro: "A transparent snapshot of what I'm working with now and what I plan to learn next.",
    currentTitle: "Working with now",
    nextTitle: "Learning next",
    current: ["Python (Intermediate)", "Machine Learning (Learning)", "Git & GitHub", "Problem Solving"],
    next: ["NumPy", "pandas", "scikit-learn", "Deep Learning", "LLM APIs", "FastAPI", "Model Deployment"],
    pipelineTitle: "A machine learning workflow",
    pipelineIntro: "The four stages I'm learning to connect.",
    pipeline: [
      { number: "01", title: "Data", detail: "Collect and understand" },
      { number: "02", title: "Features", detail: "Prepare useful inputs" },
      { number: "03", title: "Model", detail: "Train and evaluate" },
      { number: "04", title: "Ship", detail: "Share and improve" }
    ]
  },

  journey: {
    eyebrow: "05 / The journey so far",
    title: "Still early. Moving forward.",
    intro: "I'm at the foundation-building stage: learning core concepts, taking responsibility in my college community, and turning that learning into practical work.",
    education: {
      label: "Education",
      title: "BE in Computer Science & Engineering",
      detail: "2nd Year",
      todo: "[TODO: College Name, Graduation Year]"
    },
    leadership: {
      label: "Leadership",
      title: "Coding Club Leader",
      detail: "[TODO: 1–2 real coding club events/workshops]"
    },
    courses: {
      label: "Completed courses",
      title: "Completed courses",
      detail: "[TODO: Completed course names & providers]"
    },
    footerNote: "More milestones will be added as they happen."
  },

  contact: {
    eyebrow: "06 / Start a conversation",
    title: "Let's build something useful.",
    intro: "I'm open to internship opportunities, learning with others, and conversations about practical technology projects.",
    emailLabel: "Write to me",
    primaryAction: "Copy email",
    mailAction: "Open mail app",
    githubAction: "GitHub",
    linkedinAction: "LinkedIn",
    closing: "Have an opportunity or an idea? My inbox is open."
  },

  footer: {
    copyright: "Aravinth Kumar R",
    note: "Aspiring AI Engineer · Learning in public",
    backToTop: "Back to top ↑"
  }
};
