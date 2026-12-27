export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

export type ContactField = "name" | "email" | "subject" | "message";

export interface ContactApiResponse {
  success: boolean;
  message: string;
  fieldErrors?: Partial<Record<ContactField, string>>;
}
