"use client";
import * as React from "react";

import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardDescription, CardTitle, CardContent, CardFooter, CardAction } from "@/components/ui/card";

import { parseMarkdownToJsx } from "@/tools/md-parser";

export function ProjectTab({ name, description, language, url }: any) {
  return (
    <Card size="sm" className="w-full">
      <div></div>
      <CardHeader>
        <CardAction><Badge variant="secondary" className="uppercase">{language}</Badge></CardAction>
        <CardTitle>{name}</CardTitle>
        <CardDescription>{parseMarkdownToJsx(description)}</CardDescription>
      </CardHeader>
      {/* <CardContent>{parseMarkdownToJsx(content)}</CardContent> */}
      <CardFooter>
        <Button size="sm" className="w-full" ><Link href={url} className="w-full">View on GitHub</Link></Button>
      </CardFooter>
    </Card>
  );
}

export function ProjectCarousel({ projects }: any) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
<div className="flex flex-col items-center gap-4">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
            Projects ({current}/{count})
          </h2>

          <Carousel
            opts={{ align: "start" }}
            orientation="vertical"
            setApi={setApi}
            className="flex items-center gap-3"
          >
            <div className="w-full sm:w-90">
              <CarouselContent className="h-72.5">
                {projects.map((value: any, index: any) => (
                  <CarouselItem key={index} className="basis-full">
                  <ProjectTab {...value } />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </div>
            
            <div className="flex flex-col gap-2">
              <CarouselPrevious className="static translate-x-0 translate-y-0" />
              <CarouselNext className="static translate-x-0 translate-y-0" />
            </div>
          </Carousel>
        </div>
  );
}