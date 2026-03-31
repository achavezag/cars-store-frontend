"use client";

import * as React from "react"
import { ChevronsUpDown, Search, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command"

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

type Option = {
  label: string;
  value: string;
};

type SearchableSelectProps = {
  value?: string;
  options: Option[];
  placeholder?: string;
  onChange: (value: string | undefined) => void;
};

export function SearchableSelect({
  value,
  options,
  placeholder = "Select",
  onChange,
}: SearchableSelectProps) {

  const [open, setOpen] = React.useState(false);

  const selected = options.find((o) => o.value === value);

  return (
    <div className="relative w-full">
      <Popover open={open} onOpenChange={setOpen}>

        <PopoverTrigger asChild>

          <Button
            variant="outline"
            role="combobox"
            className="w-full justify-between"
          >
            <div className="flex items-center gap-2">

              <Search className="h-4 w-4 opacity-50" />

              <span className={cn(!value && "text-muted-foreground")}>
                {selected ? selected.label : placeholder}
              </span>

            </div>            

            <ChevronsUpDown className="h-4 w-4 opacity-50" />

          </Button>

        </PopoverTrigger>

        <PopoverContent className="w-full p-0">

          <Command filter={(value, search) =>
            value.toLowerCase().includes(search.toLowerCase()) ? 1 : 0
          }>

            <CommandInput placeholder="Search..." />

            <CommandEmpty>No results.</CommandEmpty>

            <CommandGroup>

              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.label}
                  onSelect={() => {
                    onChange(option.value)
                    setOpen(false)
                  }}
                >
                  {option.label}
                </CommandItem>
              ))}

            </CommandGroup>

          </Command>

        </PopoverContent>
      </Popover>

      {value && (
        <X
          className="absolute right-8 top-1/2 -translate-y-1/2 h-4 w-4 opacity-60 hover:opacity-100 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            onChange(undefined);
            setOpen(false);
          }}
        />
      )}
    </div>
  )
}