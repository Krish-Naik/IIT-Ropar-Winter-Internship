import { Service } from "typedi";
import { BillingService, BillingServiceToken } from "./BillingService";

@Service({ id: BillingServiceToken })
export class StripeBillingService implements BillingService {
  async charge(patient: string, amount: number) {
    console.log(`Charged ${patient} $${amount} via Stripe`);
  }
}
