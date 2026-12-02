import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuPortal,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";

export function FooterDropdownMenu({ info }: any) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline">Languages{/*info.name*/}</Button>} />
            <DropdownMenuContent className="w-40" align="start">
                <DropdownMenuGroup>
                    <DropdownMenuLabel>Spoken</DropdownMenuLabel>
                    <DropdownMenuItem>
                        Italian
                        <DropdownMenuShortcut>Native</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        English
                        <DropdownMenuShortcut>#</DropdownMenuShortcut>
                    </DropdownMenuItem>
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuGroup>
                    <DropdownMenuLabel>Programming</DropdownMenuLabel>
                    <DropdownMenuItem>Typescript</DropdownMenuItem>
                    <DropdownMenuItem>C/C++</DropdownMenuItem>
                    <DropdownMenuItem>Java</DropdownMenuItem>
                    <DropdownMenuItem>Python</DropdownMenuItem>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}