import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/src/utils/prisma";

export type TxClient = Prisma.TransactionClient;

export type ServiceOptions = {
  tx?: TxClient;
};

type TransactionCallback<T> = (tx: TxClient) => Promise<T>;

export async function runInTransaction<T>(
  cb: TransactionCallback<T>,
): Promise<T> {
  try {
    return await prisma.$transaction(async (tx) => {
      return cb(tx);
    });
  } catch (err) {
    console.error("Transaction aborted:", err);
    throw err;
  }
}

export async function withTxn<T>(
  options: ServiceOptions | undefined,
  cb: TransactionCallback<T>,
): Promise<T> {
  if (options?.tx) {
    return cb(options.tx);
  }

  return runInTransaction(cb);
}
