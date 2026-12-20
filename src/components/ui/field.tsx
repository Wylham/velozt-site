"use client";

import { Field as FieldPrimitive } from "@base-ui/react/field";
import { Form as FormPrimitive } from "@base-ui/react/form";
import { AlertCircle } from "lucide-react";
import { cn } from "cn";
import type { ComponentProps, ReactNode } from "react";

/*
 * Field do shadcn (estilo base-nova, sobre o Field e o Form do Base UI), com as cores do site. Cada campo
 * liga rótulo, descrição e erro ao controle (aria), e o erro aparece embaixo do próprio campo, validado pelo
 * navegador (required, type="email"...). O formulário não envia enquanto houver campo inválido e leva o foco
 * ao primeiro com erro.
 */

export function Form({ className, ...props }: FormPrimitive.Props) {
  return <FormPrimitive data-slot="form" noValidate className={className} {...props} />;
}

export function Field({ className, ...props }: FieldPrimitive.Root.Props) {
  return <FieldPrimitive.Root data-slot="field" className={cn("grid gap-2", className)} {...props} />;
}

export function FieldLabel({ className, optional, children, ...props }: FieldPrimitive.Label.Props & { optional?: boolean }) {
  return (
    <FieldPrimitive.Label data-slot="field-label" className={cn("text-sm font-medium leading-none text-ink", className)} {...props}>
      {children}
      {optional && <span className="font-normal text-ink-mute"> (opcional)</span>}
    </FieldPrimitive.Label>
  );
}

export function FieldDescription({ className, ...props }: FieldPrimitive.Description.Props) {
  return <FieldPrimitive.Description data-slot="field-description" className={cn("text-[13px] leading-snug text-ink-mute", className)} {...props} />;
}

/** Mensagens de erro por tipo de falha do navegador; sem `messages`, só a de campo vazio. */
export function FieldError({ messages, className }: { messages: Partial<Record<"valueMissing" | "typeMismatch" | "tooLong", ReactNode>>; className?: string }) {
  return (
    <>
      {(Object.entries(messages) as [keyof typeof messages, ReactNode][]).map(([match, message]) => (
        <FieldPrimitive.Error key={match} match={match} data-slot="field-error" className={cn("flex items-center gap-1.5 text-[13px] text-red-700", className)}>
          <AlertCircle className="size-3.5 shrink-0" strokeWidth={2} aria-hidden />
          {message}
        </FieldPrimitive.Error>
      ))}
    </>
  );
}

const control =
  "w-full min-w-0 rounded-md border border-line bg-white px-3 text-base text-ink shadow-xs outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-gray-400 focus-visible:border-brand-500 focus-visible:ring-[3px] focus-visible:ring-brand-500/20 data-invalid:border-red-400 data-invalid:focus-visible:border-red-500 data-invalid:focus-visible:ring-red-500/20 sm:text-sm";

export function Input({ className, ...props }: FieldPrimitive.Control.Props) {
  return <FieldPrimitive.Control data-slot="input" className={cn(control, "h-10", className)} {...props} />;
}

export function Textarea({ className, rows = 4, ...props }: Omit<FieldPrimitive.Control.Props, "render"> & Pick<ComponentProps<"textarea">, "rows">) {
  return <FieldPrimitive.Control data-slot="textarea" render={<textarea rows={rows} />} className={cn(control, "resize-none py-2.5", className)} {...props} />;
}
