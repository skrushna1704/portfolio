export type Testimonial = {
  quote: string;
  role: string;
  context: string;
};

/** Placeholder quotes — replace with permissioned names when ready. */
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Shrikrushna delivers full-stack features end to end — clean React UIs, solid Node APIs, and thoughtful trade-offs under real deadlines.",
    role: "Engineering collaborator",
    context: "Product delivery",
  },
  {
    quote:
      "Owns AI product surfaces when needed — from model orchestration to the UI engineers actually use — without losing full-stack craftsmanship.",
    role: "Tech lead",
    context: "AI + platform work",
  },
  {
    quote:
      "Clear communicator with strong React/Node skills and a practical approach to shipping LLM features in production.",
    role: "Product peer",
    context: "Web + AI features",
  },
];
