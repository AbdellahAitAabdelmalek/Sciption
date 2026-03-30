export interface ExperienceProps {
  id: string;
  title: string;
  company: string;
  sector?: string | null;
  startDate: string;
  endDate?: string | null;
  description: string;
}

export interface CandidateProps {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  school?: string | null;
  diploma?: string | null;
  domain: string;
  yearsOfExperience: number;
  tools: string[];
  callNotes?: string | null;
  experiences: ExperienceProps[];
  createdAt?: Date;
}

export class Candidate {
  public readonly id: string;
  public readonly firstName: string;
  public readonly lastName: string;
  public readonly email: string;
  public readonly school: string | null;
  public readonly diploma: string | null;
  public readonly domain: string;
  public readonly yearsOfExperience: number;
  public readonly tools: string[];
  public readonly callNotes: string | null;
  public readonly experiences: ExperienceProps[];
  public readonly createdAt: Date;

  constructor(props: CandidateProps) {
    this.id = props.id;
    this.firstName = props.firstName;
    this.lastName = props.lastName;
    this.email = props.email;
    this.school = props.school ?? null;
    this.diploma = props.diploma ?? null;
    this.domain = props.domain;
    this.yearsOfExperience = props.yearsOfExperience;
    this.tools = props.tools;
    this.callNotes = props.callNotes ?? null;
    this.experiences = props.experiences;
    this.createdAt = props.createdAt ?? new Date();
  }
}
