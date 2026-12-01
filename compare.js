const tools = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    fit: {
      coding: "Useful for explaining code, exploring debugging options, and planning a solution in a flexible chat.",
      education: "Can explain a topic interactively, adapt to follow-up questions, and create practice questions.",
      research: "Can help explore a question and synthesize material; open and verify the original sources.",
      writing: "Flexible for drafting, rewriting, brainstorming, and adapting tone to a brief.",
      marketing: "Useful for campaign ideas, content outlines, copy variations, and first drafts."
    },
    edge: "broad, mixed-task assistance with file analysis and other tools where account access allows",
    drawback: "It can give confident but incorrect answers, citations, or code. Features and usage limits vary by plan; API use is billed separately.",
    bestWhen: "you want one flexible assistant for several kinds of work and iterative follow-up.",
    strongFor: ["education", "writing"],
    usefulFor: ["coding", "research", "marketing"],
    links: {
      product: "https://chatgpt.com/",
      plans: "https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus",
      docs: "https://developers.openai.com/api/docs/models"
    }
  },
  {
    id: "claude",
    name: "Claude",
    fit: {
      coding: "Good for reasoning through code, reviewing proposed changes, and discussing larger project context.",
      education: "Can explain complex material and help work through readings or a problem step by step.",
      research: "Useful for synthesizing documents you provide; independently verify recent external claims.",
      writing: "A strong choice for long-form drafting, careful revision, and analysis of substantial text.",
      marketing: "Can develop structured copy and refine a campaign draft for clarity and consistency."
    },
    edge: "long-form writing and analysis, with features such as Projects and Claude Code depending on plan and access",
    drawback: "Long context does not guarantee accuracy or reliable citations. Usage limits and available features vary by plan and model.",
    bestWhen: "you work with long documents, detailed instructions, or substantial writing and code review.",
    strongFor: ["writing"],
    usefulFor: ["coding", "education", "research", "marketing"],
    links: {
      product: "https://claude.ai/",
      plans: "https://claude.com/pricing",
      docs: "https://platform.claude.com/docs/en/models/overview"
    }
  },
  {
    id: "gemini",
    name: "Google Gemini",
    fit: {
      coding: "Can explain code and help with development questions, especially when your workflow uses Google services.",
      education: "Useful for explanations, learning support, and workflows connected to eligible Google tools.",
      research: "A practical option for web exploration and Google-oriented research; inspect the original sources.",
      writing: "Can draft and revise content, with integrations depending on your Google account and plan.",
      marketing: "Can help research campaign context and draft content for a Google-oriented workflow."
    },
    edge: "integration with Google's AI, search, and productivity products, subject to regional and account access",
    drawback: "Features and integrations differ by country, account, and plan. A generated answer or summary is not a substitute for checking its sources.",
    bestWhen: "you already use Google services and want AI assistance to fit that ecosystem.",
    strongFor: ["education", "research"],
    usefulFor: ["coding", "writing", "marketing"],
    links: {
      product: "https://gemini.google.com/",
      plans: "https://gemini.google/subscriptions/",
      docs: "https://ai.google.dev/gemini-api/docs/models"
    }
  },
  {
    id: "perplexity",
    name: "Perplexity",
    fit: {
      coding: "Useful for finding technical documentation and source leads before you implement and test a change.",
      education: "Can point you toward cited explanations and reading material; use it to learn, not to submit unchecked answers.",
      research: "Built around web search and cited answers, making it a natural starting point for finding current sources.",
      writing: "Useful for finding background sources before you draft and edit in your own voice.",
      marketing: "Can help find market context and source leads; verify claims before using them in campaign material."
    },
    edge: "web search and visible citations as a central part of its source-discovery workflow",
    drawback: "A citation can be irrelevant, incomplete, or fail to support the exact sentence. Open the source and verify the claim yourself.",
    bestWhen: "finding and exploring web sources is the main job, rather than editing inside a code or design workspace.",
    strongFor: ["research"],
    usefulFor: ["education", "writing", "marketing"],
    links: {
      product: "https://www.perplexity.ai/",
      plans: "https://www.perplexity.ai/pro",
      docs: "https://www.perplexity.ai/help-center/en/articles/10352901-what-is-perplexity-pro"
    }
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    fit: {
      coding: "Worth testing for coding and reasoning prompts, especially if you are comfortable checking and adapting the output.",
      education: "Can explain ideas and generate practice prompts, but compare answers with trusted course material.",
      research: "Can reason over supplied material; use a source-led search tool for up-to-date web research.",
      writing: "Can draft or revise text, though style and reliability should be judged against your own brief.",
      marketing: "Can brainstorm and draft low-risk variations for human review."
    },
    edge: "a chat product plus a separate developer API with published model and token-pricing details",
    drawback: "Chat access and API billing are different products. Review current data-handling terms and local requirements before sharing sensitive material.",
    bestWhen: "you want to test its reasoning or developer API and are prepared to verify the result and terms.",
    strongFor: ["coding"],
    usefulFor: ["education", "writing"],
    links: {
      product: "https://www.deepseek.com/",
      plans: "https://api-docs.deepseek.com/quick_start/pricing/",
      docs: "https://api-docs.deepseek.com/"
    }
  },
  {
    id: "grok",
    name: "Grok",
    fit: {
      coding: "Can help discuss coding questions; compare its workflow with a dedicated editor or coding assistant.",
      education: "Useful for brainstorming and explanations, with independent checks against reliable learning material.",
      research: "Can help explore current web or social discussion where enabled; corroborate important claims with primary sources.",
      writing: "Can generate and iterate on conversational or social-style copy.",
      marketing: "May help explore social conversation and draft post ideas; check audience fit and factual claims."
    },
    edge: "access to X and current online conversation for exploring discussion, where available",
    drawback: "Trending or social posts are not representative evidence or authoritative sources. Features, access, and limits depend on current plans and settings.",
    bestWhen: "you need to explore online conversation or want its particular chat and coding workflow.",
    strongFor: [],
    usefulFor: ["coding", "education", "research", "writing", "marketing"],
    links: {
      product: "https://grok.com/",
      plans: "https://grok.com/pricing",
      docs: "https://docs.grok.com/developers/models"
    }
  },
  {
    id: "github-copilot",
    name: "GitHub Copilot",
    fit: {
      coding: "Designed for coding assistance in supported editors, with in-editor suggestions and agent features that vary by plan.",
      education: "Can support learning to code inside an editor, but students should follow course rules and understand every suggestion.",
      research: "Best used to explore code in a development workflow, not as a general web-research tool.",
      writing: "Most relevant for technical text close to a codebase, such as comments and documentation.",
      marketing: "Not a marketing suite; its focus is software development."
    },
    edge: "coding assistance integrated into supported developer tools, close to the code being edited",
    drawback: "Generated code can be wrong or insecure and must be reviewed and tested. Supported editors, models, and usage allowances vary by plan.",
    bestWhen: "you want coding help within a supported IDE and GitHub-oriented development workflow.",
    strongFor: ["coding"],
    usefulFor: ["education"],
    links: {
      product: "https://github.com/features/copilot",
      plans: "https://github.com/features/copilot/plans",
      docs: "https://docs.github.com/en/copilot"
    }
  },
  {
    id: "cursor",
    name: "Cursor",
    fit: {
      coding: "An AI-focused coding environment for asking about a project and iterating on codebase-aware changes.",
      education: "Can help learners practise in an editor, as long as they follow course rules and understand each change.",
      research: "Designed to explore and change software projects, not to replace general web research.",
      writing: "Useful for technical documentation written alongside an active software project.",
      marketing: "Not a marketing platform; its focus is building and maintaining software."
    },
    edge: "an AI-first coding agent that works with project context and codebase changes",
    drawback: "Review every proposed diff and run tests. Changing editors and sharing project context also have workflow and privacy implications.",
    bestWhen: "you want an AI-first coding environment that can work across a software project.",
    strongFor: ["coding"],
    usefulFor: ["education"],
    links: {
      product: "https://cursor.com/",
      docs: "https://docs.cursor.com/"
    }
  },
  {
    id: "canva",
    name: "Canva",
    fit: {
      coding: "Not a coding assistant; it can help present a software idea visually.",
      education: "Useful for turning reviewed notes into visual study aids, slides, or handouts.",
      research: "Best for presenting findings after claims and citations have been checked elsewhere.",
      writing: "Pairs written content with a visual layout for a presentation or handout.",
      marketing: "A visual-design workflow for creating campaign graphics and social assets."
    },
    edge: "visual design, ready-to-publish layouts, and campaign asset creation",
    drawback: "Check current plan limits, asset licensing, brand controls, and commercial-use terms before publishing.",
    bestWhen: "the deliverable is a visual, slide, or social asset rather than research or software code.",
    strongFor: ["marketing"],
    usefulFor: ["education", "writing"],
    links: {
      product: "https://www.canva.com/ai/",
      plans: "https://www.canva.com/pricing/",
      docs: "https://www.canva.com/help/"
    }
  },
  {
    id: "jasper",
    name: "Jasper",
    fit: {
      coding: "Not designed primarily for software development.",
      education: "Can help plan content, but it is not a substitute for learning or checking sources.",
      research: "Use a source-led research tool first and verify every factual marketing claim.",
      writing: "A better fit for structured marketing copy than general personal writing.",
      marketing: "A marketing-focused platform for brand-aware content and team workflows."
    },
    edge: "brand-guided content and repeatable marketing-team workflows",
    drawback: "A specialized marketing product may be unnecessary or costly for an individual. Check current plans and test whether its workflow fits your team.",
    bestWhen: "a marketing team needs repeatable, brand-guided content workflows.",
    strongFor: ["marketing", "writing"],
    usefulFor: [],
    links: {
      product: "https://www.jasper.ai/platform",
      plans: "https://www.jasper.ai/pricing",
      docs: "https://www.jasper.ai/resources"
    }
  }
];

const taskDetails = {
  coding: {
    label: "Coding and software development",
    test: "Give both the same small issue in a non-sensitive project. Compare the proposed diff, how much guidance it needs, and whether the change passes your tests.",
    reason: "For coding, prioritize a workflow that lets you inspect and test project changes; this is not a claim that one model writes better code.",
    specialists: ["cursor", "github-copilot"]
  },
  education: {
    label: "Education and studying",
    test: "Ask both to explain the same concept at your level, then ask a follow-up question and check the explanation against your course material.",
    reason: "For studying, prioritize explanations you can understand and check. Follow your school's rules and do not submit unchecked AI output as your own work.",
    specialists: ["chatgpt", "gemini"]
  },
  research: {
    label: "Research and recent information",
    test: "Ask the same current question, open the cited pages, and check whether each source directly supports the answer.",
    reason: "For current research, prioritize source discovery and traceability. Citations are leads to verify, not proof that a claim is correct.",
    specialists: ["perplexity", "gemini"]
  },
  writing: {
    label: "Writing and analysis",
    test: "Give both the same brief and sample text. Compare factual accuracy, how closely each follows your instructions, and the editing time needed.",
    reason: "For writing, prioritize following your brief and reducing editing time. Style is subjective, so judge with a real example.",
    specialists: ["claude", "chatgpt"]
  },
  marketing: {
    label: "Marketing and social content",
    test: "Give both the same audience, goal, and brand brief. Check factual claims, brand fit, usage rights, and how much editing the asset needs.",
    reason: "For marketing, prioritize brand and campaign fit. Verify every claim and usage right before publishing.",
    specialists: ["jasper", "canva"]
  }
};

const taskPriority = {
  coding: ["cursor", "github-copilot", "claude", "chatgpt", "deepseek", "gemini", "grok", "perplexity", "canva", "jasper"],
  education: ["chatgpt", "gemini", "claude", "perplexity", "deepseek", "grok", "canva", "jasper", "github-copilot", "cursor"],
  research: ["perplexity", "gemini", "chatgpt", "claude", "grok", "deepseek", "jasper", "github-copilot", "cursor", "canva"],
  writing: ["claude", "chatgpt", "gemini", "jasper", "perplexity", "deepseek", "grok", "canva", "github-copilot", "cursor"],
  marketing: ["jasper", "canva", "chatgpt", "gemini", "perplexity", "grok", "claude", "deepseek", "github-copilot", "cursor"]
};

const form = document.querySelector("#compareForm");
const toolA = document.querySelector("#toolA");
const toolB = document.querySelector("#toolB");
const taskSelect = document.querySelector("#task");
const result = document.querySelector("#compareResult");
const message = document.querySelector("#compareMessage");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function fillOptions(select) {
  select.innerHTML = tools.map(tool => `<option value="${escapeHtml(tool.id)}">${escapeHtml(tool.name)}</option>`).join("");
}

function getTaskFit(tool, taskId) {
  if (tool.strongFor.includes(taskId)) return 2;
  if (tool.usefulFor.includes(taskId)) return 1;
  return 0;
}

function getWinner(first, second, taskId) {
  const firstFit = getTaskFit(first, taskId);
  const secondFit = getTaskFit(second, taskId);

  if (firstFit === 0 && secondFit === 0) return null;
  if (firstFit !== secondFit) return firstFit > secondFit ? first : second;

  const priority = taskPriority[taskId];
  return priority.indexOf(first.id) < priority.indexOf(second.id) ? first : second;
}

function sourceLinks(tool) {
  const links = [
    `<a href="${escapeHtml(tool.links.product)}" target="_blank" rel="noopener noreferrer">Official product ↗</a>`,
    tool.links.plans ? `<a href="${escapeHtml(tool.links.plans)}" target="_blank" rel="noopener noreferrer">Plans and features ↗</a>` : "",
    tool.links.docs ? `<a href="${escapeHtml(tool.links.docs)}" target="_blank" rel="noopener noreferrer">Official docs ↗</a>` : ""
  ];
  return links.filter(Boolean).join(" ");
}

function comparisonCell(tool, taskId, type) {
  if (type === "fit") return escapeHtml(tool.fit[taskId]);
  if (type === "edge") return escapeHtml(tool.edge);
  if (type === "drawback") return escapeHtml(tool.drawback);
  if (type === "bestWhen") return `Choose this when ${escapeHtml(tool.bestWhen)}`;
  return sourceLinks(tool);
}

function renderComparison(event) {
  if (event) event.preventDefault();

  const first = tools.find(tool => tool.id === toolA.value);
  const second = tools.find(tool => tool.id === toolB.value);
  const taskId = taskSelect.value;

  if (!first || !second || !taskDetails[taskId]) {
    message.textContent = "Choose two tools and a task to compare.";
    result.replaceChildren();
    return;
  }
  if (first.id === second.id) {
    message.textContent = "Choose two different AI tools.";
    result.replaceChildren();
    return;
  }

  message.textContent = "";
  const task = taskDetails[taskId];
  const winner = getWinner(first, second, taskId);
  const other = winner ? (winner.id === first.id ? second : first) : null;
  const rows = [
    ["Fit for this task", "fit"],
    ["Standout strength", "edge"],
    ["Main drawback", "drawback"],
    ["Best when", "bestWhen"],
    ["Check current information", "sources"]
  ];

  let verdict;
  if (winner) {
    const winnerFit = getTaskFit(winner, taskId);
    const otherFit = getTaskFit(other, taskId);
    const comparisonReason = winnerFit > otherFit
      ? `${winner.name} is the more direct fit for this task because it offers ${winner.edge}.`
      : `Both can help, but ${winner.name} edges ahead for this workflow because its strength is ${winner.edge}; ${other.name} stands out for ${other.edge}.`;

    verdict = `<section class="compare-verdict" aria-labelledby="compareVerdictTitle">
      <p class="compare-verdict__eyebrow">Overall pick for this task</p>
      <h3 id="compareVerdictTitle">${escapeHtml(winner.name)}</h3>
      <p>${escapeHtml(comparisonReason)}</p>
      <p><strong>Choose ${escapeHtml(other.name)} instead</strong> if ${escapeHtml(other.bestWhen)}</p>
      <p class="compare-verdict__note">${escapeHtml(task.reason)} This is a workflow-based editorial recommendation, not a measured model benchmark.</p>
    </section>`;
  } else {
    const recommended = task.specialists.map(id => tools.find(tool => tool.id === id));
    verdict = `<section class="compare-verdict compare-verdict--no-winner" aria-labelledby="compareVerdictTitle">
      <p class="compare-verdict__eyebrow">Overall conclusion</p>
      <h3 id="compareVerdictTitle">Neither is a strong fit for this task</h3>
      <p>${escapeHtml(first.name)} and ${escapeHtml(second.name)} may still help in limited ways, but neither is designed around ${escapeHtml(task.label.toLowerCase())}.</p>
      <p><strong>Better starting points:</strong> ${recommended.map(tool => `<a href="${escapeHtml(tool.links.product)}" target="_blank" rel="noopener noreferrer">${escapeHtml(tool.name)}</a>`).join(" · ")}</p>
      <p class="compare-verdict__note">${escapeHtml(task.reason)} This is a workflow-based editorial recommendation, not a measured model benchmark.</p>
    </section>`;
  }

  const table = `<div class="compare-table-wrap"><table class="compare-table">
    <thead><tr>
      <th scope="col">What matters</th>
      <th scope="col">First AI tool: ${escapeHtml(first.name)}</th>
      <th scope="col">Second AI tool: ${escapeHtml(second.name)}</th>
    </tr></thead>
    <tbody>${rows.map(([label, type]) => `<tr>
      <th scope="row">${escapeHtml(label)}</th>
      <td data-label="First AI tool: ${escapeHtml(first.name)}">${comparisonCell(first, taskId, type)}</td>
      <td data-label="Second AI tool: ${escapeHtml(second.name)}">${comparisonCell(second, taskId, type)}</td>
    </tr>`).join("")}</tbody>
  </table></div>`;

  result.innerHTML = `<div class="compare-result__heading">
      <p class="eyebrow">Selected task · ${escapeHtml(task.label)}</p>
      <h2>First: ${escapeHtml(first.name)} <span>vs</span> Second: ${escapeHtml(second.name)}</h2>
    </div>
    ${verdict}
    ${table}
    <div class="compare-test">
      <h3>Run a fair side-by-side test</h3>
      <p>${escapeHtml(task.test)}</p>
      <p>Also compare the time needed to reach a usable result, the amount of correction required, and the plan terms that apply to your account.</p>
    </div>`;
}

fillOptions(toolA);
fillOptions(toolB);
toolA.value = "github-copilot";
toolB.value = "cursor";
taskSelect.value = "coding";
toolA.addEventListener("change", renderComparison);
toolB.addEventListener("change", renderComparison);
taskSelect.addEventListener("change", renderComparison);
form.addEventListener("submit", renderComparison);
renderComparison();
