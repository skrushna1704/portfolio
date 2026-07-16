export type Testimonial = {
  quote: string;
  role: string;
  context: string;
};

/** Placeholder quotes — replace with real permissioned testimonials later. */
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Shrikrushna owns AI product surfaces end to end — from model orchestration to the UI engineers actually use.",
    role: "Engineering collaborator",
    context: "AI platform delivery",
  },
  {
    quote:
      "Reliable full-stack execution with strong judgment on quality gates, EVALS, and shipping under real constraints.",
    role: "Tech lead",
    context: "Code validation systems",
  },
  {
    quote:
      "Clear communicator, solid React/Node craftsmanship, and a practical approach to LLM features in production.",
    role: "Product peer",
    context: "Career / tooling products",
  },
];
