import { CircleAlert } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type FormFieldProps = {
  id: string;
  label: string;
  value: string;
  maxLength: number;
  error?: string;
  type?: "text" | "email";
  autoComplete?: string;
  multiline?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
};

/** Labelled required field; the error sits under the control and is linked via aria-describedby. */
export default function FormField({
  id,
  label,
  value,
  maxLength,
  error,
  type = "text",
  autoComplete,
  multiline,
  onChange,
  onBlur,
}: FormFieldProps) {
  const errorId = `${id}-error`;
  const shared = {
    id,
    name: id,
    value,
    maxLength,
    onChange,
    onBlur,
    required: true,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  } as const;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-mono text-label uppercase text-muted-foreground">
        {label}
        <span aria-hidden className="ml-1 text-highlight">
          *
        </span>
      </label>
      {multiline ? (
        <Textarea {...shared} rows={5} className="min-h-32 resize-none" />
      ) : (
        <Input {...shared} type={type} className="h-11" />
      )}
      {error && (
        <p id={errorId} className="flex items-center gap-1.5 text-small text-destructive">
          <CircleAlert aria-hidden className="size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
