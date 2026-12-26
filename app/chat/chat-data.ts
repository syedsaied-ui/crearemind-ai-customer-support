export type HelpSource = {
  id: string;
  title: string;
  category: string;
  keywords: string[];
  summary: string;
  steps: string[];
  answer: string;
};

export type ChatMessage = {
  id: string;
  role: "customer" | "assistant" | "system";
  text: string;
  sourceIds?: string[];
};

export type ChatThread = {
  id: string;
  title: string;
  updatedAt: string;
  messages: ChatMessage[];
  handoff: boolean;
};

export const helpSources: HelpSource[] = [
  {
    id: "getting-started",
    title: "Getting started with CreareMind",
    category: "Getting started",
    keywords: [
      "start",
      "begin",
      "setup",
      "set up",
      "new",
      "workspace",
      "invite",
      "team",
    ],
    summary: "A quick guide to setting up your support workspace.",
    steps: [
      "Create a workspace for your support team.",
      "Add your team members from the workspace settings.",
      "Add help articles to your knowledge base.",
    ],
    answer:
      "Start by creating your workspace, inviting your team, and adding your help articles to the knowledge base. The getting started guide walks through each step.",
  },
  {
    id: "billing",
    title: "Understanding invoices and billing",
    category: "Billing",
    keywords: [
      "invoice",
      "billing",
      "bill",
      "payment",
      "price",
      "plan",
      "charge",
    ],
    summary:
      "Where to find invoices and what to include when asking about a charge.",
    steps: [
      "Open your workspace billing page.",
      "Choose the invoice you want to review.",
      "Contact support with the invoice number if something looks incorrect.",
    ],
    answer:
      "You can review an invoice from your workspace billing page. If a charge looks incorrect, share the invoice number with support so the team can investigate.",
  },
  {
    id: "integrations",
    title: "Connecting a workspace integration",
    category: "Integrations",
    keywords: ["integration", "connect", "sync", "calendar", "connection"],
    summary: "The steps for connecting an integration to your workspace.",
    steps: [
      "Open the integrations area in your workspace.",
      "Select the integration you want to connect.",
      "Follow the setup prompts and check its connection status.",
    ],
    answer:
      "Open your workspace integrations, select the service, and follow its setup prompts. After setup, check the connection status. If it still does not sync, a support agent can help.",
  },
  {
    id: "support-tickets",
    title: "Creating and tracking support tickets",
    category: "Support",
    keywords: ["ticket", "support", "agent", "handoff", "human", "help"],
    summary: "How to follow up with the support team.",
    steps: [
      "Describe the issue and include relevant details.",
      "Request a human handoff if you need an agent.",
      "Use the ticket reference when following up.",
    ],
    answer:
      "Describe the issue and include any relevant details. If you need a person to help, use Request human support. Keep the ticket reference for follow-up.",
  },
];

// Replace this demo function with the backend chat endpoint when it is available.

export async function getDemoReply(
  question: string,
): Promise<{ text: string; sourceIds: string[] }> {
  await new Promise((resolve) => setTimeout(resolve, 750));

  const normalized = question.toLowerCase();

  const ranked = helpSources
    .map((source) => {
      const score = source.keywords.filter((word) => {
        const escapedWord = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const regex = new RegExp(`\\b${escapedWord}\\b`, "i");

        return regex.test(normalized);
      }).length;

      return { source, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  if (ranked.length === 0) {
    return {
      text: "I don’t have a matching help article for that question yet. Try adding a little more detail, or request human support.",
      sourceIds: [],
    };
  }

  return {
    text: ranked[0].source.answer,
    sourceIds: [ranked[0].source.id],
  };
}
