"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

export function Select({
  id,
  labelId,
  value,
  options,
  onValueChange,
  wrapperClassName,
  className,
  disabled = false,
}) {
  const generatedId = useId();
  const triggerId = id ?? `${generatedId}-trigger`;
  const listboxId = `${generatedId}-listbox`;

  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => String(option.value) === String(value))
  );
  const selectedOption = options[selectedIndex];
  const [highlightedIndex, setHighlightedIndex] = useState(selectedIndex);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const openMenu = (initialIndex = selectedIndex) => {
    if (disabled) return;
    setHighlightedIndex(initialIndex);
    setIsOpen(true);
  };

  const selectOption = (option) => {
    setIsOpen(false);
    if (String(option.value) !== String(value)) {
      onValueChange?.(option.value);
    }
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (event) => {
    if (disabled) return;

    if (!isOpen) {
      if (
        event.key === "ArrowDown" ||
        event.key === "ArrowUp" ||
        event.key === "Enter" ||
        event.key === " "
      ) {
        event.preventDefault();
        openMenu(selectedIndex);
      }
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setHighlightedIndex((prev) => (prev + 1) % options.length);
        break;
      case "ArrowUp":
        event.preventDefault();
        setHighlightedIndex((prev) => (prev - 1 + options.length) % options.length);
        break;
      case "Home":
        event.preventDefault();
        setHighlightedIndex(0);
        break;
      case "End":
        event.preventDefault();
        setHighlightedIndex(options.length - 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (options[highlightedIndex]) {
          selectOption(options[highlightedIndex]);
        }
        break;
      case "Tab":
        setIsOpen(false);
        break;
      default:
        break;
    }
  };

  return (
    <div ref={containerRef} className={cn("relative inline-block", wrapperClassName)}>
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        disabled={disabled}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-activedescendant={
          isOpen ? `${listboxId}-option-${highlightedIndex}` : undefined
        }
        aria-labelledby={labelId ? `${labelId} ${triggerId}` : undefined}
        onClick={() => (isOpen ? setIsOpen(false) : openMenu(selectedIndex))}
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          "flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-full border border-[#D9D9D9] bg-white pl-4 pr-3.5 text-sm font-medium text-[#1A1A1A] transition-colors",
          "hover:border-[#FF6600]/70 focus-visible:border-[#FF6600] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6600]/25",
          "disabled:cursor-not-allowed disabled:opacity-50",
          isOpen && "border-[#FF6600] ring-2 ring-[#FF6600]/20",
          className
        )}
      >
        <span className="truncate">{selectedOption?.label ?? value}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "h-4 w-4 shrink-0 text-[#555555] transition-transform duration-150",
            isOpen && "rotate-180 text-[#FF6600]"
          )}
        />
      </button>

      <AnimatePresence>
        {isOpen ? (
          <motion.ul
            id={listboxId}
            role="listbox"
            aria-labelledby={labelId}
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className="absolute left-0 top-full z-30 mt-1.5 min-w-[max(100%,116px)] rounded-xl border border-neutral-200/90 bg-white p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.10)] sm:left-auto sm:right-0"
          >
            {options.map((option, index) => {
              const isSelected = String(option.value) === String(value);
              const isHighlighted = index === highlightedIndex;

              return (
                <li
                  key={option.value}
                  id={`${listboxId}-option-${index}`}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onClick={() => selectOption(option)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                    isSelected
                      ? "bg-[#FF6600]/10 font-medium text-[#FF6600]"
                      : "text-[#1A1A1A]",
                    isHighlighted && !isSelected && "bg-neutral-100"
                  )}
                >
                  <span>{option.label}</span>
                  {isSelected ? (
                    <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-[#FF6600]" />
                  ) : null}
                </li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
