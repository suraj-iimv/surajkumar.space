"use client";

import PageTransition from "@/components/layout/PageTransition";

/*
  The tool is a self-contained page (public/usage-pace/app.html) so its styles
  and scripts stay isolated from the site. Data is stored in the visitor's
  browser (localStorage); nothing is sent to a server.
*/
export default function UsagePaceClient() {
  return (
    <PageTransition>
      <section className="pt-20 md:pt-24">
        <h1 className="sr-only">Usage Pace</h1>
        <iframe
          src="/usage-pace/app.html"
          title="Usage Pace"
          className="block w-full border-0 h-[calc(100dvh-5rem)] md:h-[calc(100dvh-6rem)]"
        />
      </section>
    </PageTransition>
  );
}
