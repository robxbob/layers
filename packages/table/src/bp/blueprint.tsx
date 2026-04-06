// import { BaseDataTableLayer, createTable, createTableLayer, tableLayer, userData, useTable, withLayer } from "./mock.tsx";

// // Custom header cell
// export const UserTableLayer = createTableLayer({
//     input: {},
//     output: {},
//     layer: (Table, ctx) => {
//     }
// })

// ({ children }: any) => {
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
//       {children}
//     </Table>
//   );
// };

// export const CustomUserTable = () => {
//     const UserTable = useTable([UserTableLayer], {});
//     return (
//         <UserTable>

//         </UserTable>
//     )
// }
