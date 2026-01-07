import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";

// const useMyStores = create(() => {
//     return {
//         count: 0,
//         name: "zustand Store"
//     }
// });

// const useMyStores = create((set, get) => ({
//   count: 0,
//   name: "zustand Store",
//   increments: () => {
//     // set({
//     //   count: 2,
//     // });
//     set((state) => ({
//       count: state.count + 1,
//     }));
//   },
//   toCapitalize: () => {
//     const { name } = get();
//     set({
//       name: name.charAt(0).toUpperCase() + name.slice(1),
//     });
//   },
// }));

// persist for store in local store or session store

// const useMyStores = create(
//   persist(
//     (set, get) => ({
//       count: 0,
//       name: "zustand Store",
//       increments: () => {
//         // set({
//         //   count: 2,
//         // });
//         set((state) => ({
//           count: state.count + 1,
//         }));
//       },
//       toCapitalize: () => {
//         const { name } = get();
//         set({
//           name: name.charAt(0).toUpperCase() + name.slice(1),
//         });
//       },
//     }),
//     {
//       name: "myStore",
//       // storage: createJSONStorage(() => sessionStorage),
//     }
//   )
// );

// devTool for

// const useMyStores = create(
//   devtools(
//     persist(
//     (set, get) => ({
//       count: 0,
//       name: "zustand Store",
//       increments: () => {
//         // set({
//         //   count: 2,
//         // });
//         set((state) => ({
//           count: state.count + 1,
//         }));
//       },
//       toCapitalize: () => {
//         const { name } = get();
//         set({
//           name: name.charAt(0).toUpperCase() + name.slice(1),
//         });
//       },
//     }),
//     {
//       name: "myStore",
//       // storage: createJSONStorage(() => sessionStorage),
//     }
//   )
//   )
// );

const store = (set, get) => ({
  count: 0,
  name: "zustand Store",
  increments: () => {
    // set({
    //   count: 2,
    // });
    set((state) => ({
      count: state.count + 1,
    }));
  },
  toCapitalize: () => {
    const { name } = get();
    set({
      name: name.charAt(0).toUpperCase() + name.slice(1),
    });
  },
});

const useMyStores = create(
  devtools(
    persist(store, {
      name: "myStore",
      // storage: createJSONStorage(() => sessionStorage),
    })
  )
);

export default useMyStores;
