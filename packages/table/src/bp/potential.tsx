import { createTableLayer, useTable } from "./mock.tsx";

export const BasicTable = () => {
  const Table = useTable({ layers: [], ctx: { data: [], columns: [] } });
  return (
    <Table inner outer select render merge props>
      <Table.Body></Table.Body>
    </Table>
  );
};

export const UserLayer = createTableLayer({
  ctx: <T,>({ data }: { data: T[] }) => ({ data }),
  render: ({ data }: any) => {
    const Table = useTable({ layers: [], ctx: { data, columns: [] } });
    return (
      <Table>
        <Table.Body></Table.Body>
      </Table>
    );
  },
});
