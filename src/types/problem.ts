export type DomainCategory =
  | "AI / ML"
  | "DATA SCIENCE"
  | "CYBERSECURITY"
  | "WEB & APP DEV";

export type ProblemStatus = "Active" | "Hidden";

export interface ProblemStatement {
  id: string;
  domain: DomainCategory;
  title: string;
  leadQuote: string;
  summary: string;
  challengeBrief: string;
  realWorldContext: string;
  beneficiaries: string;
  status: ProblemStatus;
  isOfficial?: boolean;
}
