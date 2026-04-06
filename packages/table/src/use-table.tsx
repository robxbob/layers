import { Table } from "./table.tsx";

export const useTable = <TCtx extends Record<string, any>>({ ctx }: { ctx: TCtx }) => {
  return Table<TCtx>();
};
