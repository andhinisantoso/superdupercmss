export type FormStatus = "idle" | "success" | "error";

export interface FormState {
  status: FormStatus;
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
}

export const IDLE_FORM_STATE: FormState = { status: "idle" };
