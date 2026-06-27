import type { Course, Lesson, Project } from "../domain/schemas";

export const lessons: Lesson[] = [
  {
    id: "ai-history-wave",
    courseId: "ai-foundations",
    title: "AI history and why this wave matters",
    durationMinutes: 28,
    level: "beginner",
    concepts: ["Turing test", "Dartmouth", "AI winters", "deep learning wave"],
    workplaceExercise:
      "Map one current AI promise in your workplace to a concrete workflow outcome and a risk that could create over-hype.",
    content: [
      "AI did not appear overnight. The modern wave sits on decades of symbolic AI, connectionism, expert systems, machine learning, deep learning, and large-scale compute.",
      "The first practical operator lesson from AI history is humility: AI winters happened when demos were sold as dependable systems before the data, compute, and process were ready.",
      "The current wave matters because foundation models can work across language, code, images, documents, and tool calls. That creates a new workforce layer: people who can translate messy work into reliable AI-assisted workflows.",
    ],
  },
  {
    id: "ai-ml-dl-llm-map",
    courseId: "ai-foundations",
    title: "AI, ML, deep learning, neural networks, and LLMs",
    durationMinutes: 34,
    level: "beginner",
    concepts: ["AI", "machine learning", "deep learning", "neural networks", "LLMs"],
    workplaceExercise:
      "Classify five tasks from your week by whether they need rules, prediction, generation, retrieval, or human judgment.",
    content: [
      "AI is the broad goal of building systems that perform tasks associated with intelligence. Machine learning is a subset that learns patterns from data instead of relying only on hand-written rules.",
      "Deep learning uses multi-layer neural networks to learn representations. LLMs are deep learning systems trained on massive text and code corpora to predict and generate token sequences.",
      "Operators do not need to derive every equation. They do need to know which tasks fit each paradigm, where models fail, and how to validate output before work leaves their desk.",
    ],
  },
  {
    id: "ml-workflow-evaluation",
    courseId: "ai-foundations",
    title: "Machine learning workflow and model evaluation",
    durationMinutes: 40,
    level: "comfortable",
    concepts: ["data preparation", "features", "training", "evaluation", "limitations"],
    workplaceExercise:
      "Choose a business metric and define what data, label, evaluation check, and human review would be required before using AI for it.",
    content: [
      "A machine learning system is not just an algorithm. It is a pipeline: data collection, cleaning, feature design, training, evaluation, deployment, monitoring, and feedback.",
      "Evaluation is the operator's shield. Accuracy, precision, recall, latency, cost, and human acceptability all matter depending on the job.",
      "AI is strong at pattern extraction and weak at unsupported causal claims, ethics, private facts, and ambiguous responsibility. Good operators design around those boundaries.",
    ],
  },
  {
    id: "tokens-transformers",
    courseId: "llm-operator",
    title: "Tokens, transformers, and how LLMs work",
    durationMinutes: 45,
    level: "comfortable",
    concepts: ["tokens", "self-attention", "transformer", "context window", "inference"],
    workplaceExercise:
      "Rewrite a vague prompt into a context packet with role, data, constraints, output format, and verification criteria.",
    content: [
      "LLMs convert text into tokens, then use transformer attention to model relationships among tokens in context. This lets them generalize across writing, analysis, code, and reasoning patterns.",
      "The model is not looking up truth by default. It predicts useful continuations from patterns. Your job is to provide the right context, constraints, source material, and checks.",
      "Context windows are working memory, not permanent knowledge. Reliable workflows bring the right data into context and then verify the result against source-of-truth material.",
    ],
  },
  {
    id: "prompting-operator",
    courseId: "llm-operator",
    title: "Prompting fundamentals for real work",
    durationMinutes: 36,
    level: "beginner",
    concepts: ["task framing", "examples", "rubrics", "iteration", "output contracts"],
    workplaceExercise:
      "Create a reusable prompt template for a recurring work task and test it on two different inputs.",
    content: [
      "Good prompting is work design. Define the job, context, audience, constraints, sources, examples, output format, and pass/fail criteria.",
      "One-shot prompting is often enough for drafting. High-value work needs iteration: ask for assumptions, alternatives, risks, verification steps, and a final deliverable.",
      "Reusable prompts become operating assets when they include intake fields, quality bars, and examples of acceptable output.",
    ],
  },
  {
    id: "rag-source-grounding",
    courseId: "workflow-automation",
    title: "Retrieval-augmented generation and source grounding",
    durationMinutes: 42,
    level: "comfortable",
    concepts: ["RAG", "embeddings", "source of truth", "citations", "knowledge base"],
    workplaceExercise:
      "Design a small knowledge base for one process: source documents, update owner, retrieval rules, and answer policy.",
    content: [
      "RAG connects a model to a controlled body of knowledge. Instead of asking the model to remember, the workflow retrieves relevant source material and asks the model to answer from it.",
      "The operator questions are practical: What sources are authoritative? How fresh are they? What should the assistant do when evidence is missing?",
      "Source-grounded workflows are the bridge from course exercises to business-grade assistants.",
    ],
  },
  {
    id: "agents-automation",
    courseId: "workflow-automation",
    title: "AI agents and workflow automation",
    durationMinutes: 48,
    level: "comfortable",
    concepts: ["agents", "tools", "plans", "guardrails", "human-in-the-loop"],
    workplaceExercise:
      "Break a repetitive workflow into trigger, inputs, tool calls, review gate, output, and success metric.",
    content: [
      "An AI agent is a model wrapped in a loop that can plan, call tools, observe results, and continue toward a goal.",
      "Agents create leverage when the workflow is bounded: clear inputs, allowed actions, review gates, logs, and recovery paths.",
      "The safest first automation is not full autonomy. It is a human-in-the-loop workflow that saves time while keeping accountability clear.",
    ],
  },
  {
    id: "hallucination-safety",
    courseId: "workflow-automation",
    title: "AI safety, hallucination checks, and evaluation",
    durationMinutes: 38,
    level: "beginner",
    concepts: ["hallucination", "verification", "privacy", "risk", "governance"],
    workplaceExercise:
      "Write a verification checklist for one AI-assisted deliverable before it is sent to a customer, boss, or public channel.",
    content: [
      "Hallucinations are not weird edge cases. They are a normal failure mode of generative systems used without enough grounding or checks.",
      "Operators build verification into the workflow: source checks, calculations, stakeholder review, red-team prompts, and clear rules for uncertainty.",
      "Safety also includes privacy, security, bias, compliance, and not uploading sensitive data to tools without permission.",
    ],
  },
  {
    id: "ai-business-value",
    courseId: "ai-business-implementation",
    title: "Using AI to produce real economic value",
    durationMinutes: 44,
    level: "comfortable",
    concepts: ["ROI", "time savings", "quality", "throughput", "adoption"],
    workplaceExercise:
      "Estimate the value of one AI workflow using baseline time, frequency, quality impact, and implementation cost.",
    content: [
      "AI value usually appears through faster throughput, better quality, lower cost, new revenue, or risk reduction.",
      "The operator mindset is measurable: define the old workflow, the new workflow, the artifact produced, the time saved, the quality bar, and the adoption plan.",
      "Education alone is not the product. Education plus implementation plus evidence of output is the wedge.",
    ],
  },
  {
    id: "ai-infrastructure",
    courseId: "ai-business-implementation",
    title: "Compute, cloud, MaaS, and digital infrastructure",
    durationMinutes: 32,
    level: "beginner",
    concepts: ["compute", "cloud", "data center", "MaaS", "platform selection"],
    workplaceExercise:
      "Compare three AI tool options for a team: data sensitivity, cost, integration, reliability, and support burden.",
    content: [
      "Behind every AI workflow is infrastructure: chips, data centers, cloud platforms, networking, storage, APIs, and model-as-a-service layers.",
      "Nontechnical operators do not need to design chips, but they do need to understand why latency, cost, privacy, and vendor choice affect day-to-day adoption.",
      "For companies, the winning platform is the one employees can actually use inside approved workflows.",
    ],
  },
];

export const courses: Course[] = [
  {
    id: "ai-foundations",
    title: "Serious AI Foundations",
    trackIds: ["beginners", "students", "office-workers", "job-seekers"],
    description:
      "A practical, historically grounded foundation for people who need to understand AI well enough to use it responsibly at work.",
    outcomes: [
      "Explain the difference between AI, ML, deep learning, neural networks, and LLMs",
      "Know why this AI wave is different without believing hype blindly",
      "Evaluate where AI is strong, weak, and unsafe",
    ],
    lessonIds: ["ai-history-wave", "ai-ml-dl-llm-map", "ml-workflow-evaluation"],
  },
  {
    id: "llm-operator",
    title: "LLM Operator Skills",
    trackIds: ["beginners", "marketers", "researchers", "engineers", "founders"],
    description:
      "Turn ChatGPT-style tools into reliable work systems with context packets, output contracts, and reusable prompting assets.",
    outcomes: [
      "Build prompts that include constraints, examples, and evaluation criteria",
      "Understand tokens, context windows, transformers, and source grounding",
      "Create reusable AI work templates",
    ],
    lessonIds: ["tokens-transformers", "prompting-operator"],
  },
  {
    id: "workflow-automation",
    title: "AI Workflow Automation Lab",
    trackIds: ["small-business", "office-workers", "marketers", "founders", "engineers"],
    description:
      "Design AI assistants, RAG workflows, automations, and human review systems that produce measurable work output.",
    outcomes: [
      "Design source-grounded assistants",
      "Automate bounded workflows with human review",
      "Evaluate AI outputs before they become business outputs",
    ],
    lessonIds: ["rag-source-grounding", "agents-automation", "hallucination-safety"],
  },
  {
    id: "ai-business-implementation",
    title: "AI Business Implementation",
    trackIds: ["small-business", "office-workers", "founders"],
    description:
      "Move from tool experiments to adoption plans, team analytics, ROI measurement, and durable AI operating assets.",
    outcomes: [
      "Estimate AI workflow ROI",
      "Choose tools based on risk, cost, integration, and adoption",
      "Build the first version of a team AI operating system",
    ],
    lessonIds: ["ai-business-value", "ai-infrastructure"],
  },
];

export const projects: Project[] = [
  {
    id: "research-assistant",
    title: "Build an AI research assistant",
    trackIds: ["students", "researchers", "office-workers", "founders"],
    difficulty: "comfortable",
    estimatedHours: 4,
    businessValue: "Cuts research synthesis time while improving source discipline.",
    instructions: [
      "Pick a domain question with at least five trusted sources.",
      "Create an intake prompt that asks for scope, audience, source list, and output format.",
      "Build a verification checklist for claims, dates, numbers, and missing evidence.",
      "Submit the assistant prompt, one sample run, and the final research brief.",
    ],
    starterTemplate:
      "Role: You are a source-grounded research assistant.\nQuestion:\nAudience:\nTrusted sources:\nOutput format:\nVerification checklist:\nUncertainty policy:",
    assistantGuidance: [
      "Ask the learner to separate facts from interpretation.",
      "Require citations or source names for factual claims.",
      "Push for a final artifact a user could reuse tomorrow.",
    ],
    rubric: [
      {
        criterion: "Source grounding",
        weight: 25,
        description: "Uses credible sources and clearly flags unsupported claims.",
      },
      {
        criterion: "Workflow design",
        weight: 25,
        description: "Includes intake, context, output format, and verification steps.",
      },
      {
        criterion: "Business usefulness",
        weight: 25,
        description: "Produces a research brief that saves real time for a real role.",
      },
      {
        criterion: "Safety and uncertainty",
        weight: 25,
        description: "Defines what the assistant should do when evidence is weak.",
      },
    ],
    portfolioArtifact: "Reusable research assistant prompt and verified research brief",
  },
  {
    id: "resume-job-workflow",
    title: "Create a resume and job application workflow",
    trackIds: ["job-seekers", "students", "beginners"],
    difficulty: "beginner",
    estimatedHours: 3,
    businessValue: "Turns scattered job materials into a repeatable application system.",
    instructions: [
      "Choose one target job family and paste a representative job description.",
      "Create a resume tailoring prompt that preserves truthfulness.",
      "Create a cover letter and outreach workflow with quality checks.",
      "Submit before/after materials and the workflow template.",
    ],
    starterTemplate:
      "Target role:\nJob description:\nEvidence from my experience:\nMust not exaggerate:\nResume bullets:\nOutreach message:\nReview checklist:",
    assistantGuidance: [
      "Warn against fabricated credentials.",
      "Ask for measurable evidence from the learner's background.",
      "Encourage a reusable application tracker.",
    ],
    rubric: [
      {
        criterion: "Truthfulness",
        weight: 30,
        description: "Improves positioning without inventing experience.",
      },
      {
        criterion: "Role fit",
        weight: 25,
        description: "Maps job requirements to credible evidence.",
      },
      {
        criterion: "Reusable workflow",
        weight: 25,
        description: "Can be repeated for multiple applications.",
      },
      {
        criterion: "Professional quality",
        weight: 20,
        description: "Clear, concise, and ready to send after review.",
      },
    ],
    portfolioArtifact: "AI-assisted job application operating system",
  },
  {
    id: "customer-support-automation",
    title: "Automate customer support responses",
    trackIds: ["small-business", "office-workers", "founders"],
    difficulty: "comfortable",
    estimatedHours: 5,
    businessValue: "Reduces repetitive support work while keeping escalation safe.",
    instructions: [
      "Collect ten common support questions.",
      "Create a response assistant with tone rules, knowledge boundaries, and escalation triggers.",
      "Draft a small FAQ knowledge base.",
      "Submit sample responses and an escalation policy.",
    ],
    starterTemplate:
      "Company tone:\nFAQ source:\nAllowed promises:\nNever say:\nEscalate when:\nDraft answer:\nConfidence check:",
    assistantGuidance: [
      "Ask for source-of-truth support policies.",
      "Check that refund, legal, and medical promises are escalated.",
      "Require before/after time savings.",
    ],
    rubric: [
      {
        criterion: "Policy alignment",
        weight: 30,
        description: "Answers stay inside documented company policy.",
      },
      {
        criterion: "Escalation design",
        weight: 25,
        description: "Handles sensitive or uncertain cases safely.",
      },
      {
        criterion: "Customer experience",
        weight: 25,
        description: "Responses are useful, concise, and brand-appropriate.",
      },
      {
        criterion: "Operational value",
        weight: 20,
        description: "Includes estimated time savings and rollout steps.",
      },
    ],
    portfolioArtifact: "Customer support AI response system",
  },
  {
    id: "sales-email-generator",
    title: "Build a sales email generator",
    trackIds: ["marketers", "small-business", "founders"],
    difficulty: "beginner",
    estimatedHours: 3,
    businessValue: "Creates personalized outreach without losing positioning discipline.",
    instructions: [
      "Define one customer segment and one offer.",
      "Create an ICP, pain-point, proof, and call-to-action prompt.",
      "Generate three email variants and a quality checklist.",
      "Submit the generator and the best scored sequence.",
    ],
    starterTemplate:
      "ICP:\nPain:\nOffer:\nProof:\nTone:\nPersonalization fields:\nCTA:\nDo-not-say list:",
    assistantGuidance: [
      "Push for specific segments, not generic audiences.",
      "Check for exaggerated claims.",
      "Ask for A/B test hypotheses.",
    ],
    rubric: [
      {
        criterion: "Audience specificity",
        weight: 25,
        description: "Targets a clear buyer and pain point.",
      },
      {
        criterion: "Offer clarity",
        weight: 25,
        description: "Explains the value proposition simply.",
      },
      {
        criterion: "Personalization system",
        weight: 25,
        description: "Uses structured inputs rather than generic spam.",
      },
      {
        criterion: "Testing plan",
        weight: 25,
        description: "Defines how performance will be evaluated.",
      },
    ],
    portfolioArtifact: "AI-powered outbound email generator",
  },
  {
    id: "study-system",
    title: "Create a study system",
    trackIds: ["students", "beginners"],
    difficulty: "beginner",
    estimatedHours: 3,
    businessValue: "Turns course materials into active recall, practice, and review cycles.",
    instructions: [
      "Choose one subject and upload or summarize core material.",
      "Create a study assistant prompt for explanations, quizzes, flashcards, and weak-area review.",
      "Define a weekly study loop.",
      "Submit generated study assets and a review schedule.",
    ],
    starterTemplate:
      "Subject:\nExam goal:\nSource material:\nWeak areas:\nQuiz rules:\nFlashcard format:\nWeekly schedule:",
    assistantGuidance: [
      "Ask for retrieval practice, not passive summaries.",
      "Require source-grounded explanations.",
      "Include spaced repetition and self-grading.",
    ],
    rubric: [
      {
        criterion: "Learning design",
        weight: 30,
        description: "Uses active recall, examples, and practice.",
      },
      {
        criterion: "Source alignment",
        weight: 25,
        description: "Stays close to the course material.",
      },
      {
        criterion: "Repeatable schedule",
        weight: 20,
        description: "Defines a realistic weekly loop.",
      },
      {
        criterion: "Feedback loop",
        weight: 25,
        description: "Identifies weak areas and next actions.",
      },
    ],
    portfolioArtifact: "AI study operating system",
  },
  {
    id: "business-ops-assistant",
    title: "Create a business operations assistant",
    trackIds: ["small-business", "founders", "office-workers"],
    difficulty: "comfortable",
    estimatedHours: 6,
    businessValue: "Converts recurring operational questions into a reusable assistant.",
    instructions: [
      "Select one operational process: scheduling, inventory, invoicing, onboarding, or reporting.",
      "Document source policies and required inputs.",
      "Create the assistant prompt and review gates.",
      "Submit the workflow, sample outputs, and rollout plan.",
    ],
    starterTemplate:
      "Process:\nInputs:\nSource policies:\nAllowed actions:\nHuman review required:\nOutput artifact:\nSuccess metric:",
    assistantGuidance: [
      "Require process documentation before automation.",
      "Ask for clear human ownership.",
      "Tie the assistant to one operational metric.",
    ],
    rubric: [
      {
        criterion: "Process clarity",
        weight: 25,
        description: "Documents inputs, decisions, outputs, and owner.",
      },
      {
        criterion: "Assistant boundaries",
        weight: 25,
        description: "Defines allowed actions and review gates.",
      },
      {
        criterion: "Measurement",
        weight: 25,
        description: "Includes a credible adoption or ROI metric.",
      },
      {
        criterion: "Usability",
        weight: 25,
        description: "Can be used by a normal team member without extra explanation.",
      },
    ],
    portfolioArtifact: "Business operations AI assistant",
  },
  {
    id: "content-calendar",
    title: "Create a content calendar generator",
    trackIds: ["marketers", "small-business", "founders"],
    difficulty: "beginner",
    estimatedHours: 3,
    businessValue: "Builds a repeatable content planning workflow from strategy to posts.",
    instructions: [
      "Define brand voice, audience, channels, and business goal.",
      "Create a generator for themes, post ideas, briefs, and repurposing.",
      "Add quality checks for relevance and repetition.",
      "Submit a 30-day calendar and generator template.",
    ],
    starterTemplate:
      "Audience:\nBusiness goal:\nChannels:\nBrand voice:\nContent pillars:\nCalendar cadence:\nQuality checklist:",
    assistantGuidance: [
      "Ask for content pillars before post ideas.",
      "Check that each post links to a business goal.",
      "Avoid generic content with no customer insight.",
    ],
    rubric: [
      {
        criterion: "Strategy fit",
        weight: 30,
        description: "Content maps to audience, channel, and business goal.",
      },
      {
        criterion: "Calendar completeness",
        weight: 20,
        description: "Includes cadence, topics, formats, and CTAs.",
      },
      {
        criterion: "Generator quality",
        weight: 25,
        description: "Reusable for future months.",
      },
      {
        criterion: "Originality",
        weight: 25,
        description: "Avoids generic filler and repeats.",
      },
    ],
    portfolioArtifact: "AI content calendar generator",
  },
  {
    id: "dataset-analysis",
    title: "Analyze a dataset with AI",
    trackIds: ["researchers", "engineers", "students", "office-workers"],
    difficulty: "advanced",
    estimatedHours: 6,
    businessValue: "Turns raw data into a decision memo with assumptions and caveats.",
    instructions: [
      "Choose a small dataset and define the business question.",
      "Use AI to propose cleaning, exploratory analysis, charts, and interpretation.",
      "Verify calculations manually or with code.",
      "Submit the analysis memo, charts, and caveat list.",
    ],
    starterTemplate:
      "Dataset:\nQuestion:\nColumns:\nCleaning assumptions:\nAnalysis plan:\nCharts:\nVerification checks:\nDecision memo:",
    assistantGuidance: [
      "Ask for data dictionary and missing-value policy.",
      "Require explicit calculation checks.",
      "Separate correlation from causation.",
    ],
    rubric: [
      {
        criterion: "Question framing",
        weight: 20,
        description: "Analysis answers a meaningful decision question.",
      },
      {
        criterion: "Data discipline",
        weight: 25,
        description: "Handles cleaning, missing data, and assumptions.",
      },
      {
        criterion: "Verification",
        weight: 30,
        description: "Checks AI-generated calculations and claims.",
      },
      {
        criterion: "Decision usefulness",
        weight: 25,
        description: "Ends with clear insight, caveats, and next steps.",
      },
    ],
    portfolioArtifact: "AI-assisted data analysis memo",
  },
  {
    id: "no-code-chatbot",
    title: "Build a no-code AI chatbot for a business",
    trackIds: ["small-business", "founders", "office-workers"],
    difficulty: "comfortable",
    estimatedHours: 7,
    businessValue: "Creates a first customer-facing assistant with source rules and escalation.",
    instructions: [
      "Pick a business use case and chatbot boundary.",
      "Define knowledge base sources, prohibited answers, and escalation.",
      "Prototype the conversation flow in a no-code tool or prompt simulator.",
      "Submit test transcripts and launch checklist.",
    ],
    starterTemplate:
      "Bot purpose:\nKnowledge sources:\nAllowed answers:\nNever answer:\nEscalation:\nTest cases:\nLaunch checklist:",
    assistantGuidance: [
      "Keep the first bot narrow.",
      "Require test cases for unhappy paths.",
      "Add clear ownership for content updates.",
    ],
    rubric: [
      {
        criterion: "Use case focus",
        weight: 20,
        description: "Solves one clear customer or internal problem.",
      },
      {
        criterion: "Knowledge governance",
        weight: 30,
        description: "Sources, update owner, and boundaries are defined.",
      },
      {
        criterion: "Testing",
        weight: 25,
        description: "Includes realistic transcripts and failure cases.",
      },
      {
        criterion: "Launch readiness",
        weight: 25,
        description: "Has rollout, monitoring, and escalation plan.",
      },
    ],
    portfolioArtifact: "No-code business AI chatbot blueprint",
  },
  {
    id: "company-sops",
    title: "Create SOPs for a small company",
    trackIds: ["small-business", "office-workers", "founders"],
    difficulty: "comfortable",
    estimatedHours: 5,
    businessValue: "Turns tribal knowledge into clear, trainable operating procedures.",
    instructions: [
      "Choose one repeatable company process.",
      "Interview the process owner or reconstruct the steps.",
      "Use AI to draft SOP, checklist, exceptions, and training guide.",
      "Submit SOP package and maintenance owner.",
    ],
    starterTemplate:
      "Process name:\nOwner:\nTrigger:\nSteps:\nExceptions:\nQuality checks:\nTraining notes:\nUpdate cadence:",
    assistantGuidance: [
      "Ask for real process exceptions.",
      "Require owner and update cadence.",
      "Turn the SOP into a checklist, not just prose.",
    ],
    rubric: [
      {
        criterion: "Completeness",
        weight: 25,
        description: "Covers trigger, steps, exceptions, and outputs.",
      },
      {
        criterion: "Operational clarity",
        weight: 25,
        description: "A new team member could follow it.",
      },
      {
        criterion: "Quality controls",
        weight: 25,
        description: "Defines checks, failure points, and escalation.",
      },
      {
        criterion: "Maintainability",
        weight: 25,
        description: "Names owner and update cadence.",
      },
    ],
    portfolioArtifact: "AI-generated SOP operating pack",
  },
  {
    id: "personal-productivity",
    title: "Build an AI-powered personal productivity system",
    trackIds: ["beginners", "office-workers", "students", "job-seekers"],
    difficulty: "beginner",
    estimatedHours: 3,
    businessValue: "Creates a weekly planning, prioritization, and review workflow.",
    instructions: [
      "List recurring commitments and information sources.",
      "Create prompts for weekly planning, daily triage, meeting prep, and review.",
      "Define privacy boundaries and what not to upload.",
      "Submit the system template and one completed week.",
    ],
    starterTemplate:
      "Roles:\nGoals:\nWeekly inputs:\nDaily triage prompt:\nMeeting prep prompt:\nReview prompt:\nPrivacy rules:",
    assistantGuidance: [
      "Keep the system simple enough to use weekly.",
      "Ask for privacy boundaries.",
      "Tie tasks to goals, not just calendar slots.",
    ],
    rubric: [
      {
        criterion: "Workflow fit",
        weight: 30,
        description: "Matches the learner's real schedule and responsibilities.",
      },
      {
        criterion: "Repeatability",
        weight: 25,
        description: "Can be run every week without rebuilding.",
      },
      {
        criterion: "Priority discipline",
        weight: 20,
        description: "Helps distinguish important work from noise.",
      },
      {
        criterion: "Privacy awareness",
        weight: 25,
        description: "Defines what data should not enter AI tools.",
      },
    ],
    portfolioArtifact: "Personal AI productivity operating system",
  },
];
