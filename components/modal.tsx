"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "@/components/ui";

/**
 * Accessible modal on top of the native <dialog>: focus is trapped, Escape
 * closes it, and the page behind is inert. Clicking the backdrop closes it too.
 * Grows with content (same as Apply Instantly) — no inner scrollbar.
 */
export function Modal({
  open,
  onClose,
  labelledBy,
  children,
  bare = false,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
  /** When true, dialog is only a backdrop — children supply the card chrome. */
  bare?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={
        bare
          ? "finkuby-dialog m-auto w-[calc(100%-2rem)] max-w-lg overflow-visible border-0 bg-transparent p-0 text-[#1A2B56] shadow-none backdrop:bg-[#1A2B56]/55 backdrop:backdrop-blur-[2px]"
          : "finkuby-dialog m-auto w-[calc(100%-2rem)] max-w-lg overflow-visible rounded-3xl border border-[#e8eef5] bg-white p-0 text-[#1A2B56] shadow-[0_10px_32px_rgba(26,43,86,0.06)] backdrop:bg-[#1A2B56]/55 backdrop:backdrop-blur-[2px] sm:rounded-[1.75rem]"
      }
    >
      {open ? (
        bare ? (
          children
        ) : (
          <div className="relative p-5 pb-6 sm:p-6 sm:pb-7">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 grid h-8 w-8 place-items-center rounded-full text-[#8b95a6] transition-colors hover:bg-[#f0f5fb] hover:text-[#1A2B56]"
            >
              <Icon name="close" className="h-4 w-4" />
            </button>
            {children}
          </div>
        )
      ) : null}
    </dialog>
  );
}

/** Shared with hero Apply Instantly fields. */
export const fieldLabel =
  "block text-sm font-semibold text-[#1A2B56]";
export const fieldInput =
  "mt-1.5 w-full rounded-xl border border-[#d5e3f2] bg-white px-3.5 py-2.5 text-[14px] font-medium text-[#1A2B56] outline-none transition-[border-color,box-shadow] placeholder:font-normal placeholder:text-[#9aa8bc] focus:border-[#40B5FF] focus:ring-3 focus:ring-[#40B5FF]/20";

export function Field({
  label,
  required,
  children,
  className = "",
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className={fieldLabel}>
        {label}
        {required ? <span className="ml-0.5 text-[#ef4444]">*</span> : null}
      </span>
      {children}
    </label>
  );
}

export function FormSuccess({ title, body }: { title: string; body: string }) {
  return (
    <div role="status" className="flex flex-col items-center py-10 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e7f7ee] text-[#16a34a] ring-1 ring-[#16a34a]/20">
        <Icon name="check" className="h-8 w-8" />
      </span>
      <h3 className="mt-5 text-2xl font-black tracking-tight text-[#1A2B56]">
        {title}
      </h3>
      <p className="mt-2 max-w-xs text-sm text-[#5b6b82]">{body}</p>
    </div>
  );
}
