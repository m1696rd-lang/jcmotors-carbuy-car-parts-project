import type { ReactElement } from "react";
import { MessageCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CONTACTS, waLink } from "@/lib/contacts";

/** Envuelve un botón y deja elegir a cuál de los dos contactos escribir. */
const WhatsAppMenu = ({
  children,
  align = "center",
  side = "bottom",
  message,
}: {
  children: ReactElement;
  align?: "start" | "center" | "end";
  side?: "top" | "bottom";
  message?: string;
}) => (
  <DropdownMenu modal={false}>
    <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
    <DropdownMenuContent align={align} side={side} sideOffset={8} className="min-w-60 p-2">
      <DropdownMenuLabel className="text-xs text-muted-foreground font-medium">¿Con quién querés hablar?</DropdownMenuLabel>
      {CONTACTS.map((c) => (
        <DropdownMenuItem key={c.id} asChild className="cursor-pointer">
          <a href={waLink(c.phone, message)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-2.5">
            <MessageCircle size={18} className="text-primary" />
            <span>
              <span className="block font-semibold">{c.name}</span>
              <span className="block text-xs text-muted-foreground">{c.display}</span>
            </span>
          </a>
        </DropdownMenuItem>
      ))}
    </DropdownMenuContent>
  </DropdownMenu>
);

export default WhatsAppMenu;
