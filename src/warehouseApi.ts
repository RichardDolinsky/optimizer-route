// src/warehouseApi.ts
import axios from "axios";

const API_KEY = "MVGBMS0VQI555bTery9qJ91BfUpi53N24SkKMf9Z";
const BASE_URL = "https://dev.aux.boxpi.com/case-study/products";

// export async function getProductPositions(productId: string) {
//   try {
//     const response = await axios.get(`${BASE_URL}/${productId}/positions`, {
//       headers: {
//         "x-api-key": API_KEY,
//       },
//     });
//     return response.data; // vracia pole pozícií produktu
//   } catch (error) {
//     console.error("Error fetching product positions:", error);
//     throw error;
//   }
// }



// src/warehouseApi.ts
export interface ProductPosition {
  positionId: string;
  x: number;
  y: number;
  z: number;
  productId: string;
  quantity: number;
}

export async function getProductPositions(productId: string): Promise<ProductPosition[]> {
  // Mock dáta pre test
  const mockData: Record<string, ProductPosition[]> = {
    "product-1": [
      { positionId: "position-1", x: 0, y: 0, z: 0, productId: "product-1", quantity: 10 },
      { positionId: "position-2", x: 5, y: 3, z: 1, productId: "product-1", quantity: 5 },
       { positionId: "position-3", x: 5, y: 13, z: 2, productId: "product-1", quantity: 5 }
    ],
    "product-2": [
      { positionId: "position-3", x: 2, y: 7, z: 0, productId: "product-2", quantity: 8 },
      { positionId: "position-4", x: 8, y: 1, z: 2, productId: "product-2", quantity: 2 }
    ],
    "product-3": [
      { positionId: "position-5", x: 3, y: 8, z: 1, productId: "product-3", quantity: 8 },
      { positionId: "position-6", x: 8, y: 2, z: 3, productId: "product-3", quantity: 3 }
    ]
  };

  // Ak hladany produkt existuje
  if (mockData[productId]) {
    return mockData[productId];
  }

  console.warn(`Produkt ${productId} nemá pozície, vraciam prázdne pole`);
  return [];
}
