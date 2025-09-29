"use client";

export default function DetailPageStyles() {
  return (
    <style jsx global>{`
      .prose h3 {
        font-size: 1.1em;
        margin-bottom: 0.5em;
        font-weight: 600;
      }
      .prose ul {
        list-style-type: disc;
        padding-left: 1.5em;
      }
      .prose li {
        margin-bottom: 0.25em;
      }
    `}</style>
  );
}
