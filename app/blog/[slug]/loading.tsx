import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div>
      <Skeleton className="h-[38vh] min-h-[280px] w-full rounded-none sm:h-[46vh]" />
      <div className="container-clinic max-w-3xl py-10 sm:py-14">
        <Skeleton className="h-5 w-64" />
        <div className="mt-6 flex flex-col gap-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>
    </div>
  );
}
