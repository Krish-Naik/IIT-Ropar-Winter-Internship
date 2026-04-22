import "reflect-metadata";
import { Container } from "typedi";
import { AppointmentService } from "../src/appointments/AppointmentService";
import {
  BillingService,
  BillingServiceToken
} from "../src/billing/BillingService";
import {
  NotificationService,
  NotificationServiceToken
} from "../src/notifications/NotificationService";

class MockBillingService implements BillingService {
  charges: string[] = [];
  async charge(patient: string, amount: number) {
    this.charges.push(`${patient}-${amount}`);
  }
}

class MockNotificationService implements NotificationService {
  async send() {}
}

test("should charge patient when booking appointment", async () => {
  Container.set(BillingServiceToken, new MockBillingService());
  Container.set(NotificationServiceToken, new MockNotificationService());

  const service = Container.get<AppointmentService>(AppointmentService);

await service.bookAppointment("bob", "Tuesday 2pm", 200);


  expect(
    (Container.get(BillingServiceToken) as MockBillingService).charges
  ).toContain("bob-200");

  Container.reset();
});
