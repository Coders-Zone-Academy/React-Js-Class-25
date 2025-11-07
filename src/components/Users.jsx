// import MyNavLink from "./MyNavLink";
// import { Outlet, useSearchParams } from "react-router-dom";

//users?online=true  ---> usuarios en linea

// const Users = () => {
// //  const [searchParams, setSearchParams] = useSearchParams();
// //  const online = searchParams.get("online"); //true

//   return (
//     <div>
//       <h2>👤 users component</h2>
//       <button type="button">
//         <MyNavLink name="User 1" />
//       </button>
//       <button type="button">
//         <MyNavLink name="User 2" />
//       </button>
//       <button type="button">
//         <MyNavLink name="User 3" />
//       </button>
//       <button type="button">
//         <MyNavLink name="User 4" />
//       </button>
//       <button type="button">
//         <MyNavLink name="Admin" />
//       </button>
//       <main>
//         <button
//           type="button"
//           onClick={() => {
//             setSearchParams({ online: "true" });
//           }}
//         >
//           users online
//         </button>
//         <button
//           type="button"
//           onClick={() => {
//             setSearchParams({});
//           }}
//         >
//           reset
//         </button>
//       </main>
//       {online ? <h2>showing online users</h2> : <h2>showing all users</h2>}
//       <Outlet />
//     </div>
//   );
// };

// export default Users;

// import MyNavLink from "./MyNavLink";
// import { Outlet, useSearchParams } from "react-router-dom";

// //users?online=true  ---> usuarios en linea
// //users?online=false ---> usuarios no se encuentran en linea

// const Users = () => {
//   const [searchParams, setSearchParams] = useSearchParams();
//   const online = searchParams.get("online"); //true or false

//   return (
//     <div>
//       <h2>👤 users component</h2>
//       <button type="button">
//         <MyNavLink name="User 1" />
//       </button>
//       <button type="button">
//         <MyNavLink name="User 2" />
//       </button>
//       <button type="button">
//         <MyNavLink name="User 3" />
//       </button>
//       <button type="button">
//         <MyNavLink name="User 4" />
//       </button>
//       <button type="button">
//         <MyNavLink name="Admin" />
//       </button>
//       <main>
//         <button
//           type="button"
//           onClick={() => {
//             setSearchParams({ online: "true" });
//           }}
//         >
//           users online
//         </button>
//         <button
//           type="button"
//           onClick={() =>
//             setSearchParams({
//               online: "false",
//             })
//           }
//         >
//           users offline
//         </button>
//         <button
//           type="button"
//           onClick={() => {
//             setSearchParams({});
//           }}
//         >
//           reset
//         </button>
//       </main>
//       {online === "true" ? (
//         <h2>showing online users</h2>
//       ) : online === "false" ? (
//         <h2>showing offline users</h2>
//       ) : (
//         <h2>showing all users</h2>
//       )}
//       <Outlet />
//     </div>
//   );
// };

// export default Users;

import MyNavLink from "./MyNavLink";
import { Outlet, useSearchParams } from "react-router-dom";

//users?online=true  ---> usuarios en linea
//users?online=false ---> usuarios no se encuentran en linea

const Users = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const online = searchParams.get("online"); //true or false
  const condition = searchParams.get("condition");
  const sort = searchParams.get("sort");

  return (
    <div>
      <h2>👤 users component</h2>
      <button type="button">
        <MyNavLink name="User 1" />
      </button>
      <button type="button">
        <MyNavLink name="User 2" />
      </button>
      <button type="button">
        <MyNavLink name="User 3" />
      </button>
      <button type="button">
        <MyNavLink name="User 4" />
      </button>
      <button type="button">
        <MyNavLink name="Admin" />
      </button>
      <main>
        <button
          type="button"
          onClick={() => {
            setSearchParams({ online: "true" });
          }}
        >
          users online
        </button>
        <button
          type="button"
          onClick={() =>
            setSearchParams({
              online: "true",
              condition: "professional-users",
            })
          }
        >
          professional online users
        </button>
        <button
          type="button"
          onClick={() =>
            setSearchParams({
              online: "true",
              condition: "professional-users",
              sort: "age",
            })
          }
        >
          professional online users by age
        </button>
        <button
          type="button"
          onClick={() => {
            setSearchParams({});
          }}
        >
          reset
        </button>
      </main>
      {online && condition && sort ? (
        <h2>showing professional online users sorted by age</h2>
      ) : online && condition ? (
        <h2>showing professional online users</h2>
      ) : online ? (
        <h2>showing online users</h2>
      ) : (
        <h2>showing all users</h2>
      )}
      <Outlet />
    </div>
  );
};

export default Users;
