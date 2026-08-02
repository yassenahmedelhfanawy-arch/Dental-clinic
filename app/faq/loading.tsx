import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="container-clinic max-w-3xl py-12 sm:py-16">
      <div className="mb-10 flex flex-col items-center gap-3">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-9 w-72" />
      </div>
      <Skeleton className="h-64 w-full" />
      <Skeleton className="mt-8 h-64 w-full" />
    </div>
  );
}
