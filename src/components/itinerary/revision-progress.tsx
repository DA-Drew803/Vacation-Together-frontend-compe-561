import { Alert, AlertDescription } from "@/components/ui/alert";

export function RevisionProgress({ message = "Your request is being processed. This may take a few seconds." }: { message?: string }) {
  return (
    <Alert className="revision-progress" role="status" aria-live="polite">
      <span className="revision-progress-visual" aria-hidden="true" />
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  );
}
