export interface GoogleTokenProps {
  userId: string;
  accessToken: string;
  refreshToken: string;
  expiresAt: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export class GoogleToken {
  public readonly userId: string;
  public readonly accessToken: string;
  public readonly refreshToken: string;
  public readonly expiresAt: Date;
  public readonly createdAt: Date;
  public readonly updatedAt: Date;

  constructor({
    userId,
    accessToken,
    refreshToken,
    expiresAt,
    createdAt,
    updatedAt,
  }: GoogleTokenProps) {
    this.userId = userId;
    this.accessToken = accessToken;
    this.refreshToken = refreshToken;
    this.expiresAt = expiresAt;
    this.createdAt = createdAt ?? new Date();
    this.updatedAt = updatedAt ?? new Date();
  }

  isExpired(): boolean {
    return this.expiresAt <= new Date();
  }
}