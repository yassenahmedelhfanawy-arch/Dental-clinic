import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="container-clinic max-w-2xl py-12 sm:py-16">
      <Skeleton className="h-4 w-40" />
      <Skeleton className="mt-3 h-9 w-64" />
      <Skeleton className="mt-8 h-96 w-full" />
    </div>
  );
}
