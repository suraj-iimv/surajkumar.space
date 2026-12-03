"use client";

import Button from "@/components/ui/Button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="pt-40 pb-32">
      <div className="max-w-xl mx-auto px-6 text-center">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-content-primary mb-4">
          Something went wrong
        </h1>
        <p className="text-content-secondary leading-relaxed mb-8">
          The page failed to load. Trying again usually fixes it.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button onClick={reset}>Try again</Button>
          <Button href="/" variant="ghost">Go home</Button>
        </div>
      </div>
    </div>
  );
}
