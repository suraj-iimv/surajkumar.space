import Link from "next/link";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="pt-40 pb-32">
      <div className="max-w-xl mx-auto px-6 text-center">
        <p className="text-sm font-mono text-content-tertiary mb-4">404</p>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-content-primary mb-4">
          This page doesn&apos;t exist
        </h1>
        <p className="text-content-secondary leading-relaxed mb-8">
          The link may be old or mistyped. Here are some places to start.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
          <Button href="/">Go home</Button>
          <Button href="/projects" variant="ghost">See projects</Button>
        </div>
        <p className="text-sm text-content-tertiary">
          Or try{" "}
          <Link href="/teardowns" className="underline underline-offset-4 hover:text-content-primary">teardowns</Link>
          {", "}
          <Link href="/writing" className="underline underline-offset-4 hover:text-content-primary">writing</Link>
          {" or "}
          <Link href="/contact" className="underline underline-offset-4 hover:text-content-primary">contact</Link>.
        </p>
      </div>
    </div>
  );
}
