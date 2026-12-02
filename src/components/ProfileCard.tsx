import { ArrowUpRightIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardHeader,
    CardDescription,
    CardTitle,
    CardContent,
    CardFooter,
    CardAction
} from "@/components/ui/card";

import { ProfileInfo } from "@/data/profile-info";
import { parseMarkdownToJsx } from "@/tools/md-parser";
import { LinkInfo } from "@/data/profile-links";

interface ProfileCardProps extends ProfileInfo {
    linkedin: LinkInfo,
    github: LinkInfo,
}

/*
    Renders a profile using shadcn/ui
    about must be raw markdown to be parsed into JSX, linkedin and github are specific of type LinkInfo
*/
export function ProfileCard({ realName, username, image, description, about, linkedin, github }: ProfileCardProps) {
    return (
        <div className="flex flex-col items-center gap-4 w-full sm:w-auto">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                About me
            </h2>
            <Card className="relative w-full sm:w-90 shrink-0 pt-0 overflow-hidden">
                <div className="relative aspect-video w-full overflow-hidden">
                    <img
                        src={image}
                        alt=""
                        className="relative z-20 aspect-video w-full object-cover"
                    />
                <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
                </div>
                <CardHeader>
                    <CardAction><Badge variant="secondary">@{username}</Badge></CardAction>
                    <CardTitle className="uppercase">{realName}</CardTitle>
                    <CardDescription>{description}</CardDescription>
                </CardHeader>
                <CardContent>{parseMarkdownToJsx(about)}</CardContent>
                <CardFooter className="flex flex-wrap gap-2 justify-center">
                    <Badge variant={"default"} render={<a href={linkedin.url}>LinkedIn<ArrowUpRightIcon data-icon="inline-end" /></a>} />
                    <Badge variant={"default"} render={<a href={github.url}>GitHub<ArrowUpRightIcon data-icon="inline-end" /></a>} />
                </CardFooter>
            </Card>
        </div>
    );
}