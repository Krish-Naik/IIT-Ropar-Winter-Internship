import { Token } from "typedi";

export interface NotificationService {
  send(to: string, message: string): Promise<void>;
}

export const NotificationServiceToken =
  new Token<NotificationService>("NotificationService");
