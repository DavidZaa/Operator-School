import { z } from "zod";

export const ModuleQuizQuestionSchema = z.object({
  prompt: z.string(),
  options: z.array(z.string()).min(2),
  answer: z.string(),
});

export const PracticeSchema = z.object({
  title: z.string(),
  prompt: z.string(),
  deliverable: z.string(),
  checklist: z.array(z.string()),
});

export const LearningModuleSchema = z.object({
  id: z.string(),
  title: z.string(),
  minutes: z.number().int().positive(),
  summary: z.string(),
  objectives: z.array(z.string()),
  lesson: z.array(z.string()),
  practice: PracticeSchema,
  quiz: z.array(ModuleQuizQuestionSchema),
});

export const LearningCourseSchema = z.object({
  id: z.string(),
  title: z.string(),
  subtitle: z.string(),
  level: z.enum(["beginner", "intermediate", "advanced"]),
  outcome: z.string(),
  modules: z.array(LearningModuleSchema).min(1),
  capstone: PracticeSchema,
});

export type LearningCourse = z.infer<typeof LearningCourseSchema>;
export type LearningModule = z.infer<typeof LearningModuleSchema>;
export type Practice = z.infer<typeof PracticeSchema>;

export const learningCourses: LearningCourse[] = [
  {
    id: "ai-foundations",
    title: "AI Foundations for Real Work",
    subtitle: "Understand what AI is, why this wave matters, and where it breaks.",
    level: "beginner",
    outcome: "Explain modern AI clearly and choose safe, useful work tasks for it.",
    modules: [
      {
        id: "history-and-waves",
        title: "AI history and the current wave",
        minutes: 22,
        summary: "From Turing and Dartmouth to AI winters, deep learning, transformers, and workplace adoption.",
        objectives: [
          "Explain why AI did not appear overnight",
          "Name the pattern behind AI winters",
          "Describe why this wave changes normal knowledge work",
        ],
        lesson: [
          "AI has moved through symbolic rules, expert systems, machine learning, deep learning, and now foundation models. Each wave created useful systems, but each also exposed limits.",
          "The operator lesson from AI history is not hype. AI winters happened when demos were treated as dependable systems before the process, data, compute, and evaluation were ready.",
          "This wave matters because one model interface can draft, classify, summarize, code, reason over documents, and call tools. The valuable skill is learning how to turn that raw capability into reliable workflows.",
        ],
        practice: {
          title: "AI opportunity map",
          prompt: "List five tasks from your week. For each task, decide whether AI should draft, analyze, retrieve, automate, or stay out of it.",
          deliverable: "A one-page AI opportunity map with task, AI role, risk, and verification method.",
          checklist: [
            "At least five real tasks from your work or school life",
            "Each task has one clear AI role",
            "Each task has a risk or reason not to automate",
            "Each task has a verification method",
          ],
        },
        quiz: [
          {
            prompt: "What caused earlier AI winters?",
            options: ["Too many useful workflows", "Over-promising beyond technical readiness", "A lack of interest in automation"],
            answer: "Over-promising beyond technical readiness",
          },
          {
            prompt: "What is the operator skill this course emphasizes?",
            options: ["Memorizing model names", "Turning AI capability into reliable work output", "Replacing all human review"],
            answer: "Turning AI capability into reliable work output",
          },
        ],
      },
      {
        id: "ai-ml-dl-llm",
        title: "AI, ML, deep learning, and LLMs",
        minutes: 28,
        summary: "A practical map of the terms people mix up when they talk about AI.",
        objectives: [
          "Separate AI, ML, deep learning, neural networks, and LLMs",
          "Match work tasks to the right AI capability",
          "Recognize when a rules-based process is enough",
        ],
        lesson: [
          "AI is the broad goal: machines doing tasks associated with intelligence. Machine learning is a subset: systems learn patterns from data instead of only following hand-coded rules.",
          "Deep learning uses multi-layer neural networks to learn representations. LLMs are deep learning systems trained to predict and generate token sequences across language and code.",
          "For daily work, the distinction matters because not every problem needs generative AI. Some tasks need rules, some need prediction, some need search, and some need human judgment.",
        ],
        practice: {
          title: "Capability classifier",
          prompt: "Classify ten tasks as rules, prediction, generation, retrieval, automation, or human judgment.",
          deliverable: "A classified task table with a sentence explaining why each category fits.",
          checklist: [
            "Ten concrete tasks",
            "No vague labels like 'AI can help'",
            "Each classification includes the expected output",
            "Human judgment is used where stakes or ambiguity are high",
          ],
        },
        quiz: [
          {
            prompt: "Machine learning mainly differs from traditional programming because it...",
            options: ["Learns patterns from data", "Requires no data", "Can never be evaluated"],
            answer: "Learns patterns from data",
          },
          {
            prompt: "An LLM is best understood as...",
            options: ["A database of guaranteed facts", "A deep learning model that generates token sequences", "A spreadsheet macro"],
            answer: "A deep learning model that generates token sequences",
          },
        ],
      },
      {
        id: "evaluation-basics",
        title: "Evaluation and hallucination checks",
        minutes: 32,
        summary: "Learn how to test AI output before it becomes your work output.",
        objectives: [
          "Build a verification checklist",
          "Spot unsupported claims",
          "Define acceptable quality for an AI-assisted deliverable",
        ],
        lesson: [
          "A model output is a draft until it passes a check. Evaluation is the operator's shield against confident wrong answers, outdated facts, privacy mistakes, and weak reasoning.",
          "Strong AI workflows include sources, constraints, examples, acceptance criteria, and a human review point. If the model cannot show evidence, the workflow should say so.",
          "The right evaluation depends on the task. A sales email needs relevance and tone. A research brief needs source grounding. A data analysis needs calculation checks and caveats.",
        ],
        practice: {
          title: "Verification checklist",
          prompt: "Choose one deliverable you send to another person and design a pre-send AI verification checklist.",
          deliverable: "A checklist with source, factual, tone, privacy, and final approval checks.",
          checklist: [
            "Names the deliverable",
            "Includes source checks",
            "Includes privacy or sensitive data check",
            "Includes a clear pass/fail decision",
          ],
        },
        quiz: [
          {
            prompt: "What should happen when evidence is missing?",
            options: ["The assistant should guess", "The workflow should flag uncertainty", "The output should be sent faster"],
            answer: "The workflow should flag uncertainty",
          },
        ],
      },
    ],
    capstone: {
      title: "Foundation capstone",
      prompt: "Create a personal AI use policy for your work or school context.",
      deliverable: "A one-page policy covering useful tasks, banned tasks, sensitive data, verification, and escalation.",
      checklist: [
        "Defines where AI is useful",
        "Defines where AI should not be used",
        "Names sensitive data boundaries",
        "Includes a verification workflow",
      ],
    },
  },
  {
    id: "prompting-and-llms",
    title: "Prompting and LLM Operator Skills",
    subtitle: "Use language models with context, structure, examples, and quality bars.",
    level: "beginner",
    outcome: "Create reusable prompts and AI work templates that produce consistent output.",
    modules: [
      {
        id: "prompt-anatomy",
        title: "Anatomy of a strong prompt",
        minutes: 26,
        summary: "Role, context, task, constraints, examples, output format, and evaluation criteria.",
        objectives: [
          "Write prompts with all required context",
          "Use output formats to reduce cleanup",
          "Add quality bars before generation starts",
        ],
        lesson: [
          "Prompting is work design. A useful prompt tells the assistant what role to play, what context matters, what output is needed, what constraints apply, and how quality will be judged.",
          "Weak prompts ask for vague help. Strong prompts create a work contract: input fields, examples, format, and rules for uncertainty.",
          "Reusable prompts become assets when someone else can fill in the fields and get a useful result without extra explanation.",
        ],
        practice: {
          title: "Rewrite a vague prompt",
          prompt: "Take a prompt you would normally write in one sentence and convert it into a structured work template.",
          deliverable: "A reusable prompt with fields for role, context, task, constraints, output format, examples, and verification.",
          checklist: [
            "Includes all seven prompt sections",
            "Uses a clear output format",
            "Includes at least one example",
            "Includes a verification instruction",
          ],
        },
        quiz: [
          {
            prompt: "What turns a prompt into a reusable work asset?",
            options: ["A funny tone", "Structured fields and quality criteria", "Asking for a longer answer"],
            answer: "Structured fields and quality criteria",
          },
        ],
      },
      {
        id: "tokens-context",
        title: "Tokens, context, and transformers",
        minutes: 31,
        summary: "A useful conceptual model of how LLMs read, attend, and generate.",
        objectives: [
          "Explain tokens and context windows",
          "Understand why source material must be supplied",
          "Design prompts that fit the model's working memory",
        ],
        lesson: [
          "LLMs convert text into tokens, then use transformer attention to model relationships among those tokens. This is why the same model can work across writing, analysis, code, and documents.",
          "The context window is working memory, not permanent truth. If the workflow needs a policy, transcript, spreadsheet, or customer record, that material must be supplied or retrieved.",
          "Good operators package context deliberately: what the model should know, what it should ignore, and what it must verify.",
        ],
        practice: {
          title: "Context packet",
          prompt: "Create a context packet for a task you repeat weekly.",
          deliverable: "A context packet with background, inputs, source material, constraints, and output format.",
          checklist: [
            "Names source material",
            "Separates background from task instructions",
            "Includes constraints",
            "Includes an output format",
          ],
        },
        quiz: [
          {
            prompt: "A context window is best described as...",
            options: ["Permanent memory", "Temporary working memory", "A payment plan"],
            answer: "Temporary working memory",
          },
        ],
      },
      {
        id: "iteration-feedback",
        title: "Iteration and critique loops",
        minutes: 27,
        summary: "Make the model improve drafts with rubrics, alternatives, and review passes.",
        objectives: [
          "Use critique prompts",
          "Compare alternatives",
          "Convert feedback into a better second draft",
        ],
        lesson: [
          "The first output is rarely the best output. Operators ask for assumptions, alternatives, risk review, missing information, and a revised final.",
          "A critique loop works better when you give the model a rubric. Do not just ask if something is good. Define what good means for the audience and situation.",
          "Iteration is also where human judgment enters. The model can surface options, but the operator chooses based on goals, constraints, and stakes.",
        ],
        practice: {
          title: "Two-pass improvement",
          prompt: "Generate a first draft for a real task, critique it with a rubric, then produce a revised draft.",
          deliverable: "First draft, rubric critique, revised draft, and a short note explaining what improved.",
          checklist: [
            "Includes first draft",
            "Includes rubric-based critique",
            "Includes revised draft",
            "Explains at least three improvements",
          ],
        },
        quiz: [
          {
            prompt: "Why use a rubric in an AI critique loop?",
            options: ["It defines what good means", "It makes the answer shorter automatically", "It removes the need for human judgment"],
            answer: "It defines what good means",
          },
        ],
      },
    ],
    capstone: {
      title: "Prompt library capstone",
      prompt: "Create a three-prompt library for one role or workflow.",
      deliverable: "Three reusable prompts with context fields, examples, output formats, and verification checks.",
      checklist: [
        "Three distinct prompts",
        "Each prompt solves a real task",
        "Each prompt has reusable input fields",
        "Each prompt includes quality criteria",
      ],
    },
  },
  {
    id: "agents-rag-automation",
    title: "Agents, RAG, and Workflow Automation",
    subtitle: "Build source-grounded assistants and bounded automations.",
    level: "intermediate",
    outcome: "Design an AI workflow that retrieves knowledge, uses tools, and keeps humans in control.",
    modules: [
      {
        id: "rag-foundations",
        title: "Retrieval-augmented generation",
        minutes: 34,
        summary: "Connect AI answers to controlled source material instead of model memory.",
        objectives: [
          "Define a source of truth",
          "Design retrieval rules",
          "Create an uncertainty policy",
        ],
        lesson: [
          "RAG brings relevant source material into the model's context before it answers. This is how a general model becomes useful for a company policy, course, FAQ, or research archive.",
          "The hard parts are practical: which sources count, who updates them, how fresh they must be, and what happens when no source supports an answer.",
          "A good RAG workflow is honest. It answers from evidence, cites or names the source, and refuses or escalates when evidence is missing.",
        ],
        practice: {
          title: "Knowledge base blueprint",
          prompt: "Design a small knowledge base for one process or subject.",
          deliverable: "A blueprint listing sources, owners, update cadence, retrieval rules, and no-answer policy.",
          checklist: [
            "Lists at least five source documents or source types",
            "Names an owner",
            "Defines update cadence",
            "Defines what happens when evidence is missing",
          ],
        },
        quiz: [
          {
            prompt: "RAG is mainly useful because it...",
            options: ["Grounds answers in supplied sources", "Makes models cheaper by default", "Removes all risk"],
            answer: "Grounds answers in supplied sources",
          },
        ],
      },
      {
        id: "agent-boundaries",
        title: "Agent boundaries and tool use",
        minutes: 38,
        summary: "Agents are useful when goals, tools, permissions, and review gates are bounded.",
        objectives: [
          "Describe an agent loop",
          "Choose safe tool permissions",
          "Add human review gates",
        ],
        lesson: [
          "An agent is a model wrapped in a loop: plan, act with tools, observe results, and continue. That loop creates leverage and new risk.",
          "Boundaries matter more than autonomy. The workflow should define allowed tools, forbidden actions, max cost, stop conditions, and review moments.",
          "The best first agent is usually not fully autonomous. It drafts, prepares, checks, and asks for approval before irreversible actions.",
        ],
        practice: {
          title: "Agent safety card",
          prompt: "Choose a repetitive workflow and define the agent's allowed actions, forbidden actions, review gates, and stop conditions.",
          deliverable: "A one-page agent safety card.",
          checklist: [
            "Defines trigger and goal",
            "Lists allowed tools",
            "Lists forbidden actions",
            "Includes human review gate",
            "Includes stop condition",
          ],
        },
        quiz: [
          {
            prompt: "The safest first agent usually...",
            options: ["Acts without review", "Includes human approval before irreversible steps", "Has no tool limits"],
            answer: "Includes human approval before irreversible steps",
          },
        ],
      },
      {
        id: "workflow-design",
        title: "Workflow design for automation",
        minutes: 35,
        summary: "Turn messy work into trigger, input, process, output, review, and metric.",
        objectives: [
          "Map an existing workflow",
          "Find the AI leverage point",
          "Measure success",
        ],
        lesson: [
          "Automation starts with understanding the current workflow. What triggers it? What inputs are required? Who decides? What output is produced? Where does quality fail?",
          "AI belongs where it can reduce time, improve quality, increase throughput, or reduce risk. If none of those are measurable, the automation is probably theater.",
          "A workflow map makes implementation easier because it shows where the model, tool, data, and human review each belong.",
        ],
        practice: {
          title: "Workflow map",
          prompt: "Map one workflow you want to improve with AI.",
          deliverable: "A workflow map with trigger, inputs, AI step, human review, output, and metric.",
          checklist: [
            "Uses a real recurring workflow",
            "Names the AI step",
            "Names the human review step",
            "Includes a metric",
          ],
        },
        quiz: [
          {
            prompt: "A useful AI workflow metric might be...",
            options: ["Minutes saved or quality improved", "How exciting the idea sounds", "How many buzzwords it contains"],
            answer: "Minutes saved or quality improved",
          },
        ],
      },
    ],
    capstone: {
      title: "Automation capstone",
      prompt: "Design a source-grounded assistant for one real workflow.",
      deliverable: "A complete assistant blueprint with sources, prompt, review gate, escalation, and metric.",
      checklist: [
        "Has a real user and workflow",
        "Includes source grounding",
        "Includes allowed and forbidden actions",
        "Includes review and escalation",
        "Includes measurement",
      ],
    },
  },
  {
    id: "ai-for-careers-business",
    title: "AI for Careers and Business Output",
    subtitle: "Use AI to produce visible work: job materials, SOPs, research, content, and operations.",
    level: "intermediate",
    outcome: "Ship a portfolio-ready AI workflow that creates practical economic value.",
    modules: [
      {
        id: "career-workflows",
        title: "Career and job-search workflows",
        minutes: 30,
        summary: "Use AI to improve positioning without inventing experience.",
        objectives: [
          "Tailor materials truthfully",
          "Create reusable application workflows",
          "Build evidence-based resume bullets",
        ],
        lesson: [
          "AI can help job seekers translate experience into clearer language, compare a resume to a job description, and create outreach drafts.",
          "The boundary is truth. AI should never invent credentials, employment history, results, or skills. The operator supplies evidence and asks the model to improve fit.",
          "A strong career workflow includes job intake, evidence mapping, draft generation, human review, and an application tracker.",
        ],
        practice: {
          title: "Truthful resume tailoring",
          prompt: "Choose a target job and map five requirements to evidence from your actual background.",
          deliverable: "A job-fit table plus three revised resume bullets.",
          checklist: [
            "Uses a real or representative job description",
            "Maps requirements to evidence",
            "Does not invent credentials",
            "Produces three improved bullets",
          ],
        },
        quiz: [
          {
            prompt: "The key safety rule for AI career workflows is...",
            options: ["Invent impressive claims", "Preserve truth while improving fit", "Use the longest possible resume"],
            answer: "Preserve truth while improving fit",
          },
        ],
      },
      {
        id: "business-sops",
        title: "Business SOPs and operations",
        minutes: 36,
        summary: "Convert tribal knowledge into trainable operating procedures.",
        objectives: [
          "Interview a process owner",
          "Draft an SOP and checklist",
          "Define ownership and updates",
        ],
        lesson: [
          "Small businesses often run on undocumented knowledge. AI can help turn conversations and rough notes into SOPs, checklists, training guides, and exception handling.",
          "The operator still owns accuracy. A process owner must review the SOP before it becomes the source of truth.",
          "The useful artifact is not a long essay. It is a procedure someone can follow: trigger, steps, owner, tools, exceptions, quality checks, and update cadence.",
        ],
        practice: {
          title: "SOP draft",
          prompt: "Pick one recurring process and draft a practical SOP using AI.",
          deliverable: "An SOP with trigger, owner, steps, exceptions, checks, and update cadence.",
          checklist: [
            "Names process owner",
            "Includes trigger and steps",
            "Includes exceptions",
            "Includes quality checks",
            "Includes update cadence",
          ],
        },
        quiz: [
          {
            prompt: "A usable SOP should include...",
            options: ["Only a summary", "Steps, owner, exceptions, and checks", "No review owner"],
            answer: "Steps, owner, exceptions, and checks",
          },
        ],
      },
      {
        id: "portfolio-evidence",
        title: "Portfolio evidence and value",
        minutes: 29,
        summary: "Show proof that your AI workflow saved time, improved quality, or created output.",
        objectives: [
          "Package an AI workflow artifact",
          "Estimate value",
          "Explain before and after",
        ],
        lesson: [
          "A portfolio artifact is proof of operator skill. It should show the old workflow, new AI-assisted workflow, prompt or assistant design, verification method, and result.",
          "Economic value does not have to be complicated. Start with minutes saved, errors reduced, output quality improved, cycle time shortened, or customer response speed increased.",
          "The best portfolio artifacts are reusable. They are not screenshots of chats. They are templates, SOPs, assistants, checklists, and workflows another person could run.",
        ],
        practice: {
          title: "Portfolio packaging",
          prompt: "Package one AI-assisted workflow into a portfolio artifact.",
          deliverable: "A portfolio card with problem, workflow, artifact, verification, metric, and next improvement.",
          checklist: [
            "Explains the problem",
            "Shows the workflow",
            "Includes the reusable artifact",
            "Includes verification",
            "Includes a metric",
          ],
        },
        quiz: [
          {
            prompt: "A strong AI operator portfolio artifact is...",
            options: ["A reusable workflow with evidence", "A random chatbot screenshot", "A list of model names"],
            answer: "A reusable workflow with evidence",
          },
        ],
      },
    ],
    capstone: {
      title: "Economic value capstone",
      prompt: "Ship one AI workflow and document its before/after value.",
      deliverable: "A portfolio-ready workflow with artifact, verification checklist, and value estimate.",
      checklist: [
        "Real workflow",
        "Reusable artifact",
        "Verification checklist",
        "Before/after value estimate",
      ],
    },
  },
];

export function getLearningCourse(courseId: string): LearningCourse | undefined {
  return learningCourses.find((course) => course.id === courseId);
}

export function getLearningModule(courseId: string, moduleId: string): LearningModule | undefined {
  return getLearningCourse(courseId)?.modules.find((module) => module.id === moduleId);
}
