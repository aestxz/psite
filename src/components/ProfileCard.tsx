import { ArrowUpRightIcon, MonitorPcIcon, FeatherIcon } from "lucide-react";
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

//import { FooterDropdownMenu } from "@/components/FooterDropdownMenu";
import { parseMarkdownToJsx } from "@/tools/md-parser";

export function ProfileCard({ realName, username, _, description, about, linkedin, github }: any) {
    return (
        <div className="flex flex-col items-center gap-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                About me
            </h2>
            <Card className="relative w-full sm:w-90 shrink-0 pt-0 overflow-hidden">
                <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
                <div className="relative aspect-video w-full overflow-hidden">
                    <img
                        src="/images/photo_3.jpg"
                        alt="Photo of me"
                        className="relative z-20 aspect-video w-full object-cover" // Note: this gives scary vibes - grayscale brightness-60 dark:brightness-40
                    />
                </div>
                <CardHeader>
                    <CardAction><Badge variant="secondary">@{username}</Badge></CardAction>
                    <CardTitle className="uppercase">{realName}</CardTitle>
                    <CardDescription>{description}</CardDescription>
                </CardHeader>
                <CardContent><p>{parseMarkdownToJsx(about)}</p></CardContent>
                <CardFooter className="flex flex-wrap gap-2 justify-center">
                    <Badge variant={"default"} render={<a href={linkedin.url}>LinkedIn<ArrowUpRightIcon data-icon="inline-end" /></a>} />
                    <Badge variant={"default"} render={<a href={github.url}>GitHub<ArrowUpRightIcon data-icon="inline-end" /></a>} />
                </CardFooter>
            </Card>

        </div>
    );
}