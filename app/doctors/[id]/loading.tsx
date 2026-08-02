import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="container-clinic py-10 sm:py-14">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        <Skeleton className="aspect-[4/5] w-full lg:col-span-1" />
        <div className="flex flex-col gap-4 lg:col-span-2">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
      </div>
    </div>
  );
}
