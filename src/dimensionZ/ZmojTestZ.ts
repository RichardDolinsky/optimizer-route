import { getProductPositions } from "../warehouseApi";

type Point3D = { x: number; y: number; z: number; name: string };
type OrderInput = {
  products: string[]; 
  startingPosition: { x: number; y: number; z: number };
};
type PickingOutput = {
  pickingOrder: { productId: string; positionId: string }[];
  distance: number; 
};

type ProductPosition = {
  positionId: string;
  x: number;
  y: number;
  z: number;
  productId: string;
  quantity: number;
};

// vypocet vzdialenosti bod ku bodu
function distance3D(p1: Point3D, p2: Point3D): number {
  return Math.sqrt(
    Math.pow(p1.x - p2.x, 2) +
    Math.pow(p1.y - p2.y, 2) +
    Math.pow(p1.z - p2.z, 2)
  );
}

function permutations_z<T>(arr: T[]): T[][] {
  if (arr.length === 0) return [[]];
  const result: T[][] = [];
  arr.forEach((item, i) => {
    const rest = [...arr.slice(0, i), ...arr.slice(i + 1)];
    permutations_z(rest).forEach((perm) => {
      result.push([item, ...perm]);
    });
  });
  return result;
}

const S3: Point3D = { x: 0, y: 0, z: 0, name: "S" };
const A3: Point3D = { x: 2, y: 3, z: 1, name: "A" };
const B3: Point3D = { x: 5, y: 1, z: 2, name: "B" };
const C3: Point3D = { x: 4, y: 4, z: 0, name: "C" };
const D3: Point3D = { x: 1, y: 0, z: 3, name: "D" };

const exampleOfInput: OrderInput= {products: ["product-1","product-2"],startingPosition:{ x: 0, y: 0, z: 0}};
getProductPositions("product-1");


const points = [A3, B3, C3, D3];

// Hlavná optimalizačná funkcia
export async function optimizePicking(order: OrderInput): Promise<PickingOutput> {
  // ziskanie hladanych produktov simulacia volania API
  const allPositions: ProductPosition[][] = await Promise.all(
    order.products.map(pid => getProductPositions(pid))
  );
//ulozenie do []pola
const allPositionsFlat: ProductPosition[] = allPositions.flat();
//permutacia s dimenziou Z
const allRoutes = permutations_z(allPositionsFlat);


let bestRoute: ProductPosition[] = [];
let minDist = Infinity;
const start: Point3D = { ...order.startingPosition, name: 'start' };

allRoutes.forEach(route => {
  let total = 0;
  let current = start;

  for (const p of route) {
    total += distance3D(current, { ...p, name: p.positionId });
    current = { ...p, name: p.positionId };
  }
  console.log("Trasa:", route.map(r => r.positionId).join(" -> "), "| Distance:", total); //kontrola vyratanej vzdialenosti
  if (total < minDist) {
    minDist = total;
    bestRoute = route;
  }
});

//response tvar
return {
  pickingOrder: bestRoute.map(p => ({ productId: p.productId, positionId: p.positionId })),
  distance: minDist
};
};

const testOrder: OrderInput = {
  products: ["product-1"],
  startingPosition: { x: 0, y: 0, z: 0 }
};

optimizePicking(testOrder).then(result => {
  console.log("Najkratšia trasa:", result);
});
