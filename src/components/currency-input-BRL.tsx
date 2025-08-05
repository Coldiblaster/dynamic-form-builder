import React, { useRef } from "react";

import { Input } from "@/components/ui/input";

export interface CurrencyInputBRLProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "type"> {
  value?: number | "";
  onChange?: (value: number | "") => void;
}

export function CurrencyInputBRL({ value, onChange, ...rest }: CurrencyInputBRLProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const format = (val: number | "") => {
    if (val === "" || val === undefined) return "";
    return val.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 2,
    });
  };

  const unformat = (val: string): number | "" => {
    const digits = val.replace(/\D/g, "");
    if (!digits) return "";
    return parseInt(digits, 10) / 100;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = unformat(e.target.value);
    onChange?.(val);
  };

  const handleFocus = () => {
    if (inputRef.current) inputRef.current.setSelectionRange(100, 100);
  };

  return (
    <Input
      {...rest}
      ref={inputRef}
      inputMode="numeric"
      maxLength={20}
      value={format(value ?? "")}
      onChange={handleChange}
      onFocus={handleFocus}
      placeholder="R$ 0,00"
      autoComplete="off"
    />
  );
}
