import { useTable } from "@layers/table";

export const BaseExample = () => {
  const Table = useTable({ ctx: { hello: "world" } });
  return <Table select={(state) => state.hello}></Table>;
};
