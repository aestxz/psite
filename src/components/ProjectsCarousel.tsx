"use client";
import * as React from "react";

import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardDescription,
  CardTitle,
  CardFooter,
  CardAction
} from "@/components/ui/card";

// Import type to avoid compile type errors on certain ts configs
import { type ProjectInfo } from "@/tools/repo-fetcher";
import { parseMarkdownToJsx } from "@/tools/md-parser";

interface ProjectCarouselProps {
  projects: ProjectInfo[],
}

/*
  Renders an individual project tab
  Expects description as raw markdown
*/
export function ProjectTab({ name, description, language, url }: ProjectInfo) {
  return (
    <Card size="sm" className="w-full">
      {/* Create space between card's outline, increase readability of header */}
      <div></div>
      <CardHeader>
        <CardAction><Badge variant="secondary" className="uppercase">{
          language
        }</Badge></CardAction>
        <CardTitle>{name}</CardTitle>
        <CardDescription>{
          // Parses the raw markdown into JSX elements
          parseMarkdownToJsx(description)
        }</CardDescription>
      </CardHeader>

      <CardFooter>
        <Button size="sm" className="w-full" >
          <Link href={url} className="w-full">View on GitHub</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

/*
  Renders a shadcn/ui carousel component with vertical style and sliding behaviour
  dwelled by ProjectTab()
 */
export function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  // Sync external Embla Carousel instance state with React state for the "X/Y" header counter
  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    const handleSelect = () => {
      setCurrent(api.selectedScrollSnap() + 1);
    };

    api.on("select", handleSelect);

    // Cleanup listener on unmount or API change to prevent memory leaks
    return () => {
      api.off("select", handleSelect);
    };
  }, [api]);

  return (
    <div className="flex flex-col items-center gap-4 w-full sm:w-auto">
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
        Projects ({current}/{count})
      </h2>

      <Carousel
        opts={{ align: "start" }}
        orientation="vertical"
        setApi={setApi}
        className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto"
      >
        <div className="w-full sm:w-90">
          {/* Fixed height is required by Embla to calculate vertical slide snap points */}
          <CarouselContent className="h-48">
            {projects.map((project) => (
              <CarouselItem key={project.url} className="basis-full">
                <ProjectTab {...project} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </div>

        {/* Override shadcn's default absolute positioning to stack controls side-by-side */}
        <div className="flex flex-row sm:flex-col gap-2">
          <CarouselPrevious className="static translate-x-0 translate-y-0" />
          <CarouselNext className="static translate-x-0 translate-y-0" />
        </div>
      </Carousel>
    </div>
  );
}