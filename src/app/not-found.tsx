import type { Metadata } from "next";
import { Button, Container, Eyebrow, H1 } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found on AQRO.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-ivory pb-20 pt-32">
      <Container>
        <Eyebrow>404</Eyebrow>
        <h1 className={`mt-6 max-w-3xl ${H1}`}>
          This page <span className="text-blue">doesn&apos;t exist.</span>
        </h1>
        <p className="mt-5 max-w-md text-base text-graphite/70">
          The link may have moved or been updated. Head back to the studio homepage or get in touch directly.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/contact" variant="outline">
            Contact AQRO
          </Button>
        </div>
      </Container>
    </section>
  );
}
