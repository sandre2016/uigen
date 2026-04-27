import React from "react";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatarUrl?: string;
  rating?: number;
}

export default function TestimonialCard({
  quote = "Working with this team completely changed how we think about product design. The attention to detail is unlike anything I've experienced before.",
  author = "Sofia Reyes",
  role = "Head of Product",
  company = "Luminary",
  avatarUrl,
  rating = 5,
}: TestimonialCardProps) {
  const initials = author
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <div
      className="relative overflow-hidden rounded-3xl p-8"
      style={{
        background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
        minWidth: 340,
        maxWidth: 480,
      }}
    >
      {/* decorative blob */}
      <div
        className="pointer-events-none absolute -top-10 -right-10 h-48 w-48 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #a855f7, #6366f1)" }}
      />

      {/* quote mark */}
      <span
        className="absolute top-5 right-7 select-none font-black text-white/10"
        style={{ fontSize: "7rem", lineHeight: 1 }}
        aria-hidden
      >
        &ldquo;
      </span>

      {/* rating */}
      <div className="mb-5 flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            className="h-4 w-4"
            fill={i < rating ? "#facc15" : "none"}
            stroke={i < rating ? "#facc15" : "#6b7280"}
            strokeWidth={1.5}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
            />
          </svg>
        ))}
      </div>

      {/* quote text */}
      <p className="relative z-10 mb-8 text-lg font-light leading-relaxed text-white/90">
        &ldquo;{quote}&rdquo;
      </p>

      {/* divider */}
      <div
        className="mb-6 h-px w-full"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(255,255,255,0.15), transparent)",
        }}
      />

      {/* author row */}
      <div className="flex items-center gap-4">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={author}
            className="h-11 w-11 rounded-full object-cover ring-2 ring-purple-500/50"
          />
        ) : (
          <div
            className="flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold text-white ring-2 ring-purple-500/50"
            style={{ background: "linear-gradient(135deg, #a855f7, #6366f1)" }}
          >
            {initials}
          </div>
        )}

        <div>
          <p className="font-semibold text-white">{author}</p>
          <p className="text-sm text-white/50">
            {role} · {company}
          </p>
        </div>

        {/* company badge */}
        <div className="ml-auto">
          <span
            className="rounded-full px-3 py-1 text-xs font-semibold tracking-wide"
            style={{
              background: "rgba(168, 85, 247, 0.18)",
              color: "#d8b4fe",
              border: "1px solid rgba(168, 85, 247, 0.3)",
            }}
          >
            {company}
          </span>
        </div>
      </div>
    </div>
  );
}
