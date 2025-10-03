import express from "express";
import bodyParser from "body-parser";
import { optimizePicking } from "./optimizer";

const app = express();
app.use(bodyParser.json());

// POST endpoint pre optimalizáciu trasy
app.post("/optimize-picking", async (req, res) => {
  try {
    const { products, startingPosition } = req.body;
    if (!Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ error: "Pole 'products' musí obsahovať aspoň jeden produkt" });
    }
    if (
      !startingPosition ||
      typeof startingPosition.x !== "number" ||
      typeof startingPosition.y !== "number" ||
      typeof startingPosition.z !== "number"
    ) {
      return res.status(400).json({ error: "Pole 'startingPosition' musí obsahovať x, y, z čísla" });
    }

    console.log("Prijatá objednávka:", req.body);

    // volanie optimalizačnej funkcie
    const result = await optimizePicking(req.body);
    
    console.log("Najkratšia trasa:", result);

    res.json(result);
  } catch (err) {
    console.error("Chyba pri optimalizácii:", err);
    res.status(500).json({ error: (err as Error).message });
  }
});

// Server beží na porte 3000
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
