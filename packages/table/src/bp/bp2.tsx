// import {
//   createTableLayer,
//   Provider,
//   Table,
//   userData,
//   useTableContext,
//   withProvider,
//   zod,
// } from "./mock.tsx";

// export const BaseDataTableLayer = createTableLayer({
//   context: { table: zod.object() },
//   layer: ({ table }: any) => {
//     const { columnOrder, data } = table;
//     return (
//       <Table>
//         <Table.Head>
//           <Table.Row>
//             {columnOrder.map((col: any) => (
//               <Table.Cell key={col} target={col}>
//                 {col}
//               </Table.Cell>
//             ))}
//           </Table.Row>
//         </Table.Head>
//         <Table.Body>
//           {data.map((row: any, i: number) => (
//             <Table.Row key={i} inner={[withProvider({ data: row })]}>
//               {columnOrder.map((col: any) => (
//                 <Table.Cell key={col} target={col}>
//                   {row[col]}
//                 </Table.Cell>
//               ))}
//             </Table.Row>
//           ))}
//         </Table.Body>
//       </Table>
//     );
//   },
// });

// export const UserTable = () => {
//   const ctx = useTableContext([BaseDataTableLayer], {
//     table: { data: userData, columnOrder: ["firstName", "lastName", "age"] },
//   });
//   return (
//     <Table ctx={ctx}>
//       <Table.Head>
//         <Table.Row>
//           <Table.Cell target="firstName">First Name</Table.Cell>
//           <Table.Cell target="lastName">Last Name</Table.Cell>
//           <Table.Cell
//             target="username"
//             render={(ctx: typeof ctx) => {
//               const { firstName, lastName } = ctx.row.use("data");
//               return `${firstName}.${lastName}`;
//             }}
//           />
//         </Table.Row>
//       </Table.Head>
//     </Table>
//   );
// };

// export const UserTableLayer = createTableLayer({
//   context: { table: () => {} },
//   layer: (context: any) => {
//     const ctx = useTableContext([BaseDataTableLayer], context);
//     return (
//       <Table ctx={ctx}>
//         <Table.Head>
//           <Table.Row>
//             <Table.Cell target="firstName">First Name</Table.Cell>
//             <Table.Cell target="lastName">Last Name</Table.Cell>
//             <Table.Cell
//               target="username"
//               render={(ctx: any) => {
//                 const { firstName, lastName } = ctx.row.use("data");
//                 return `${firstName}.${lastName}`;
//               }}
//             />
//           </Table.Row>
//         </Table.Head>
//       </Table>
//     );
//   },
// });
// const ProductTableLayer = (_p?: any): any => null;

// export const DualTable = () => {
//   const userTableCtx = useTableContext([UserTableLayer]);
//   const productTableCtx = useTableContext([ProductTableLayer], {});

//   return (
//     <>
//       <Table ctx={userTableCtx}>
//         <Table.Body>
//           <Table.Row>
//             <Table.Cell
//               target="firstName"
//               render={() => {
//                 const { firstName } = userTableCtx.row.use("data");
//                 return `Hello, ${firstName}`;
//               }}
//             />
//           </Table.Row>
//         </Table.Body>
//       </Table>
//       <Table ctx={productTableCtx} />
//     </>
//   );
// };
