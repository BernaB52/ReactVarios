import React from "react";
import { Table, TableHeader, TableBody, TableColumn, TableRow, TableCell } from "@heroui/table";
import { Input, Card } from "@heroui/react";
import { ProductList } from "./components/product-list";
import { products } from "./data/products";

export default function App() {
    const [selectedProduct, setSelectedProduct] = React.useState("");

    const handleSelectionChange = (key: React.Key) => {
        const product = products.find(p => p.id === key);
        setSelectedProduct(product ? product.name : "");
    };

    return (
        <div className="min-h-screen bg-background p-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-2xl font-semibold mb-6">Producto Seleccionado de la Lista:</h1>

                <Card className="p-6 mb-8">
                    <div className="mb-6">
                        {/* <h2 className="text-lg font-medium mb-3">Selected Product</h2> */}
                        <Input
                            // label="Selected Product"
                            value={selectedProduct}
                            placeholder="No product selected"
                            readOnly
                            className="max-w-md"
                        />
                    </div>

                    <div>
                        <hr></hr>
                        <h2 className="text-lg font-medium mb-3">Lista de Productos disponibles</h2>
                        <hr></hr>
                        <ProductList onSelectionChange={handleSelectionChange} />
                    </div>
                </Card>
            </div>
        </div>
    );
}