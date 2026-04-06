// import {
//   BaseDataTableLayer,
//   createTable,
//   userData,
//   useTable,
//   useTableContext,
//   withLayer,
//   zod,
// } from "./mock.tsx";

// // Basic example
// export const MyTable = () => {
//   const Table = useTable({ table: { data: userData } });
//   return <Table />;
// };

// // Custom header cell
// export const CustomHeadTable = () => {
//   const Table = useTable([BaseDataTableLayer], { table: { data: userData } });
//   return (
//     <Table>
//       <Table.Head>
//         <Table.Cell target="firstName">First Name</Table.Cell>
//         <Table.Cell target="lastName">Last Name</Table.Cell>
//         <Table.Cell
//           target="username"
//           render={(ctx: any) => {
//             const { firstName, lastName } = ctx.row.use("data");
//             return `${firstName}.${lastName}`;
//           }}
//         />
//       </Table.Head>
//     </Table>
//   );
// };

// // Custom Layer
// export const CustomLayerTable = <T,>() =>
//   withLayer({
//     input: {
//       table: zod.object(),
//     },
//     output: {
//       table: zod.object(),
//     },
//     layer: (Table, ctx) => {
//       return <></>;
//     },
//   });
