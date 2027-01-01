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
import { buildGenericMessage } from "@/lib/quote";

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
  /** Texto del mensaje; puede armarse con el nombre del contacto elegido. */
  message?: string | ((contactName: string) => string);
}) => (
  <DropdownMenu modal={false}>
    <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
    <DropdownMenuContent align={align} side={side} sideOffset={8} className="surface-menu min-w-60">
      <DropdownMenuLabel className="text-xs text-muted-foreground font-medium">¿Con quién querés hablar?</DropdownMenuLabel>
      {CONTACTS.map((c) => (
        <DropdownMenuItem key={c.id} asChild className="nested-control cursor-pointer">
          <a
            href={waLink(c.phone, typeof message === "function" ? message(c.name) : (message ?? buildGenericMessage(c.name)))}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 py-2"
          >
            <MessageCircle size={18} className="text-primary" />
            <span className="font-semibold">{c.name}</span>
          </a>
        </DropdownMenuItem>
      ))}
    </DropdownMenuContent>
  </DropdownMenu>
);

export default WhatsAppMenu;
