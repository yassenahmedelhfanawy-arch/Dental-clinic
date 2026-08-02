"use client";

import { useEffect } from "react";
import { Button, LinkButton } from "@/components/ui/Button";
import { AlertOctagon } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-clinic flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-clay-light">
        <AlertOctagon className="h-6 w-6 text-clay" />
      </div>
      <h1 className="mt-5 font-display text-3xl font-semibold text-ink sm:text-4xl">
        Something went wrong
      </h1>
      <p className="mt-3 max-w-md font-body text-sm text-ink-soft">
        We hit an unexpected error loading this page. You can try again, or head back to the homepage.
      </p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <Button onClick={reset} size="lg">
          Try again
        </Button>
        <LinkButton href="/" variant="outline" size="lg">
          Back to Home
        </LinkButton>
      </div>
    </div>
  );
}
