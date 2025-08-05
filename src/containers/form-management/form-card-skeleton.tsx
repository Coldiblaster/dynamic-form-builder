import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function FormCardSkeleton() {
  return (
    <Card className="h-[180px]">
      <CardHeader>
        <Skeleton className="mb-2 h-4 w-2/3" />
      </CardHeader>
      <CardContent>
        <Skeleton className="mb-2 h-3 w-full" />
        <Skeleton className="mb-4 h-3 w-5/6" />
        <Skeleton className="h-8 w-24" />
      </CardContent>
    </Card>
  );
}
