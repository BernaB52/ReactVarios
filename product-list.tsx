import React from "react";
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/react";
import { products } from "../data/products";

interface ProductListProps {
    onSelectionChange: (key: React.Key) => void;
}

export function ProductList({ onSelectionChange }: ProductListProps) {
    const [selectedKeys, setSelectedKeys] = React.useState(new Set<React.Key>([]));

    const handleSelectionChange = (keys: Set<React.Key>) => {
        // Get the last selected key (or the first one if multiple are selected)
        const selectedKey = Array.from(keys).pop();

        setSelectedKeys(keys);

        if (selectedKey) {
            onSelectionChange(selectedKey);
        }
    };

    return (
        <Table
            aria-label="Product selection table"
            selectionMode="single"
            selectedKeys={selectedKeys}
            onSelectionChange={handleSelectionChange}
            removeWrapper
            className="min-w-full"
        >
            <TableHeader>
                <TableColumn>PRODUCT NAME</TableColumn>
                <TableColumn>CATEGORY</TableColumn>
                <TableColumn>PRICE</TableColumn>
                <TableColumn>STOCK</TableColumn>
            </TableHeader>
            <TableBody>
                {products.map((product) => (
                    <TableRow key={product.id}>
                        <TableCell>{product.name}</TableCell>
                        <TableCell>{product.category}</TableCell>
                        <TableCell>${product.price.toFixed(2)}</TableCell>
                        <TableCell>{product.stock}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
