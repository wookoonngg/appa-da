import { z } from 'zod';

export const cargoTransactionSchema = z.object({
  billOfLadingNo: z.string().min(1, 'B/L 번호는 필수입니다'),
  shipper: z.string().min(1, '송하인은 필수입니다'),
  consignee: z.string().min(1, '수하인은 필수입니다'),
  vessel: z.string().default(''),
  originPort: z.string().default(''),
  destinationPort: z.string().default(''),
  cargoDescription: z.string().default(''),
  weightTon: z.number().nonnegative().default(0),
  containerCount: z.number().int().nonnegative().default(0),
});

export type CargoTransactionInput = z.infer<typeof cargoTransactionSchema>;
