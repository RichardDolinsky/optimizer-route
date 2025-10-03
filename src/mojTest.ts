// type Point = { x: number; y: number; name: string };

// X Y varianta
// // vypocet vzdialenosti bod ku bodu
// function distance(p1: Point, p2: Point): number {
//   return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
// }

// function permutations<T>(arr: T[]): T[][] {
//   if (arr.length === 0) return [[]];
//   const result: T[][] = [];
//   arr.forEach((item, i) => {
//     const rest = [...arr.slice(0, i), ...arr.slice(i + 1)];
//     permutations(rest).forEach((perm) => {
//       result.push([item, ...perm]);
//     });
//   });
//   return result;
// }

// const S: Point = { x: 0, y: 0, name: "S" };
// const A: Point = { x: 2, y: 3, name: "A" };
// const B: Point = { x: 5, y: 1, name: "B" };
// const C: Point = { x: 4, y: 4, name: "C" };
// const D: Point = { x: 1, y: 0, name: "D" };
// const points = [A, B, C, D];
// // console.log(permutations(['A','B','C']))

// console.log(permutations(points))

// function routeDistance(start: Point, route: Point[], returnToStart: boolean = false): number {
//   let total = 0;
//   let current = start;

//   for (const next of route) {
//     total += distance(current, next); //vzdialenost total + vypocitana od bodu k bodu
//     current = next; // momentalny bod sa zmeni na bod do ktoreho dosiel
//   }

//   if (returnToStart) {
//     total += distance(current, start);
//   }

//   return total;
// }

// console.log(routeDistance(S,points,false));


// const allRoutes = permutations(points);
// console.log("Permutacie: "+allRoutes)
// let best = { route: [] as Point[], dist: Infinity };

// for (const route of allRoutes) {
//   const dist = routeDistance(S, route, false); // true = vráti sa do skladu
//   console.log("Prave pocitana: "+dist)
//    console.log("Prave pocitana ROUTE: "+route[0].name)
//   if (dist < best.dist) {
//     best = { route, dist };
//   }
// }

// console.log("Najkratšia trasa:");
// console.log("S -> " + best.route.map(p => p.name).join(" -> ") + " -> S");
// console.log("Celková vzdialenosť:", best.dist);