import { Service } from "typedi";
import {
  NotificationService,
  NotificationServiceToken
} from "./NotificationService";

@Service({ id: NotificationServiceToken })
export class SMSService implements NotificationService {
  async send(to: string, message: string) {
    console.log(`SMS to ${to}: ${message}`);
  }
}
