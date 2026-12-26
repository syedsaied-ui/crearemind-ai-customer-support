export const documents = [
  { id: "DOC-1048", name: "Getting Started with Acme", type: "PDF", size: "2.4 MB", updated: "Dec 24, 2026", status: "Published", chunks: 28 },
  { id: "DOC-1047", name: "Returns & Refund Policy", type: "PDF", size: "860 KB", updated: "Dec 23, 2026", status: "Published", chunks: 16 },
  { id: "DOC-1046", name: "Shipping and Delivery Guide", type: "DOCX", size: "1.2 MB", updated: "Dec 22, 2026", status: "Processing", chunks: 0 },
  { id: "DOC-1045", name: "Account Security FAQ", type: "PDF", size: "540 KB", updated: "Dec 20, 2026", status: "Published", chunks: 12 },
  { id: "DOC-1044", name: "Product Troubleshooting", type: "PDF", size: "3.1 MB", updated: "Dec 18, 2026", status: "Draft", chunks: 0 },
  { id: "DOC-1043", name: "Billing and Subscription", type: "DOCX", size: "740 KB", updated: "Dec 16, 2026", status: "Published", chunks: 19 },
];

export const conversations = [
  { id: "CON-2081", customer: "Olivia Martin", initials: "OM", topic: "Where is my recent order?", channel: "Website chat", time: "2 min ago", status: "Open", sentiment: "Neutral", messages: 8 },
  { id: "CON-2080", customer: "Noah Williams", initials: "NW", topic: "Requesting a refund for order #4921", channel: "Website chat", time: "18 min ago", status: "Escalated", sentiment: "Negative", messages: 12 },
  { id: "CON-2079", customer: "Emma Davis", initials: "ED", topic: "How can I update my email address?", channel: "Website chat", time: "42 min ago", status: "Resolved", sentiment: "Positive", messages: 6 },
  { id: "CON-2078", customer: "Liam Brown", initials: "LB", topic: "Payment method was declined", channel: "Website chat", time: "1 hr ago", status: "Needs review", sentiment: "Negative", messages: 10 },
  { id: "CON-2077", customer: "Ava Wilson", initials: "AW", topic: "Product compatibility question", channel: "Website chat", time: "2 hrs ago", status: "Resolved", sentiment: "Positive", messages: 4 },
  { id: "CON-2076", customer: "James Taylor", initials: "JT", topic: "Change delivery address", channel: "Website chat", time: "3 hrs ago", status: "Open", sentiment: "Neutral", messages: 7 },
];

export const tickets = [
  { id: "TKT-5821", subject: "Refund request - order #4921", customer: "Noah Williams", priority: "High", status: "Open", assignee: "Maya Chen", created: "Dec 25, 2026", category: "Billing" },
  { id: "TKT-5820", subject: "Payment method declined", customer: "Liam Brown", priority: "High", status: "In progress", assignee: "Alex Morgan", created: "Dec 25, 2026", category: "Payments" },
  { id: "TKT-5819", subject: "Delivery address update", customer: "James Taylor", priority: "Medium", status: "Open", assignee: "Unassigned", created: "Dec 24, 2026", category: "Shipping" },
  { id: "TKT-5818", subject: "Damaged item received", customer: "Sophia Garcia", priority: "Low", status: "Resolved", assignee: "Maya Chen", created: "Dec 23, 2026", category: "Orders" },
  { id: "TKT-5817", subject: "Unable to sign in", customer: "Ethan Moore", priority: "Medium", status: "In progress", assignee: "Alex Morgan", created: "Dec 22, 2026", category: "Account" },
];
