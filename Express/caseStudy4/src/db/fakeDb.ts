export interface Member {
  customerId: string;
  points: number;
}

export const loyaltyMembers: Member[] = [
  { customerId: "550e8400-e29b-41d4-a716-446655440000", points: 1000 },
  { customerId: "660e8400-e29b-41d4-a716-446655440000", points: 500 },
];
