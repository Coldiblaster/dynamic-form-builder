"use client";

import { BackButton } from "@/components/back-button";

interface Props {
  title: string;
  description?: string;
}

export function AnswerHeader({ title, description }: Props) {
  return (
    <header className="mb-8">
      <div className="mb-2 flex items-center gap-2">
        <BackButton />
        <h1 className="line-clamp-2 text-2xl font-bold">{title}</h1>
      </div>
      {description && <p className="text-muted-foreground ml-10 text-sm">{description}</p>}
    </header>
  );
}
