import { Service, Inject } from "typedi";
import {
  NotificationService,
  NotificationServiceToken
} from "../notifications/NotificationService";
import {
  BillingService,
  BillingServiceToken
} from "../billing/BillingService";

@Service()
export class AppointmentService {
  constructor(
    @Inject(NotificationServiceToken) private notifier: NotificationService,
    @Inject(BillingServiceToken) private billing: BillingService
  ) {}

  async bookAppointment(patient: string, time: string, amount: number) {
    await this.billing.charge(patient, amount);
    await this.notifier.send(patient, `Appointment booked for ${time}`);
    return { status: "confirmed" };
  }
}
