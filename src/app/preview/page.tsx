import TestimonialCard from "@/components/TestimonialCard";

export default function PreviewPage() {
  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center gap-10 p-12"
      style={{ background: "#0a0a0f" }}
    >
      <h1 className="text-sm font-semibold uppercase tracking-widest text-white/30">
        Component Preview
      </h1>

      <TestimonialCard
        quote="Working with this team completely changed how we think about product design. The attention to detail is unlike anything I've experienced before."
        author="Sofia Reyes"
        role="Head of Product"
        company="Luminary"
        rating={5}
      />

      <TestimonialCard
        quote="I was skeptical at first, but the results speak for themselves. Conversion up 40% in the first month."
        author="Marcus Kim"
        role="CEO"
        company="Vanta"
        rating={4}
      />
    </main>
  );
}
