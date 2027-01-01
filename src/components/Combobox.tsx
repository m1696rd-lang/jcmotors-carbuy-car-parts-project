import { useState } from "react";
import { Check, ChevronsUpDown, Loader2, PencilLine } from "lucide-react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const normalize = (s: string) => s.toLowerCase().replace(/[\s-]/g, "");

export type ComboGroup = { heading?: string; options: string[] };

type Props = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  groups: ComboGroup[];
  placeholder: string;
  searchPlaceholder: string;
  disabled?: boolean;
  loading?: boolean;
  invalid?: boolean;
  describedBy?: string;
  onManual?: () => void;
};

const Combobox = ({
  id,
  value,
  onChange,
  groups,
  placeholder,
  searchPlaceholder,
  disabled,
  loading,
  invalid,
  describedBy,
  onManual,
}: Props) => {
  const [open, setOpen] = useState(false);
  const manual = () => {
    setOpen(false);
    onManual?.();
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          id={id}
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          disabled={disabled || loading}
          className={cn(
            "flex h-12 w-full items-center justify-between gap-2 nested-control border bg-background px-4 text-left text-sm transition-colors",
            "hover:border-primary/50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-input",
            invalid ? "border-destructive" : "border-input",
            value && !invalid && "border-primary/50",
          )}
        >
          <span className={cn("truncate", !value && "text-muted-foreground")}>{value || placeholder}</span>
          {loading ? (
            <Loader2 size={16} className="shrink-0 animate-spin text-primary" />
          ) : (
            <ChevronsUpDown size={16} className="shrink-0 text-muted-foreground" />
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-[var(--radix-popover-trigger-width)] surface-menu min-w-56" align="start" sideOffset={8}>
        <Command className="nested-control" filter={(item, search) => (normalize(item).includes(normalize(search)) ? 1 : 0)}>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>
              <p className="text-muted-foreground">Sin coincidencias.</p>
              {onManual && (
                <button type="button" onClick={manual} className="mt-2 font-semibold text-primary hover:underline">
                  Escribirlo a mano
                </button>
              )}
            </CommandEmpty>
            {groups.map((group, i) => (
              <CommandGroup key={group.heading ?? i} heading={group.heading}>
                {group.options.map((option) => (
                  <CommandItem
                    key={option}
                    value={option}
                    onSelect={() => {
                      onChange(option);
                      setOpen(false);
                    }}
                    className="nested-control cursor-pointer"
                  >
                    <Check size={14} className={cn("mr-2", value === option ? "opacity-100 text-primary" : "opacity-0")} />
                    {option}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
          {onManual && (
            <button
              type="button"
              onClick={manual}
              className="flex w-full items-center gap-2 border-t border-border px-4 py-2 text-sm font-medium text-primary hover:bg-muted"
            >
              <PencilLine size={14} />
              No está en la lista
            </button>
          )}
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default Combobox;
