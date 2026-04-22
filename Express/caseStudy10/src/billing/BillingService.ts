import { Token } from "typedi";

export interface BillingService {
  charge(patient: string, amount: number): Promise<void>;
}

export const BillingServiceToken = new Token<BillingService>("BillingService");
