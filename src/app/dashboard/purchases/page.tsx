'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { products, suppliers, purchases } from '@/lib/data';
import { format } from 'date-fns';

export default function PurchasesPage() {

  const recentPurchases = purchases.map(purchase => {
    const product = products.find(p => p.id === purchase.productId);
    const supplier = suppliers.find(s => s.id === purchase.supplierId);
    return { 
      ...purchase, 
      productName: product?.name || 'Unknown',
      supplierName: supplier?.name || 'Unknown' 
    };
  }).sort((a, b) => b.date.getTime() - a.date.getTime());


  return (
    <>
      <PageHeader
        title="Purchase Orders"
        description="Record new purchases to update your stock levels."
      />
      <div className="grid gap-6 md:grid-cols-5">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Record a New Purchase</CardTitle>
            <CardDescription>Update stock by recording a new purchase order.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="product">Product</Label>
                <Select>
                  <SelectTrigger id="product">
                    <SelectValue placeholder="Select a product" />
                  </SelectTrigger>
                  <SelectContent>
                    {products.map((product) => (
                      <SelectItem key={product.id} value={product.id}>
                        {product.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="supplier">Supplier</Label>
                <Select>
                  <SelectTrigger id="supplier">
                    <SelectValue placeholder="Select a supplier" />
                  </SelectTrigger>
                  <SelectContent>
                    {suppliers.map((supplier) => (
                      <SelectItem key={supplier.id} value={supplier.id}>
                        {supplier.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="quantity">Quantity</Label>
                    <Input id="quantity" type="number" placeholder="10" min="1" />
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="unit-price">Unit Price ($)</Label>
                    <Input id="unit-price" type="number" placeholder="50.00" step="0.01" />
                </div>
              </div>
              <Button type="submit" className="w-full mt-2">
                Record Purchase
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle>Recent Purchases</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-center">Qty</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentPurchases.slice(0, 10).map((purchase) => (
                  <TableRow key={purchase.id}>
                    <TableCell className="font-medium">{purchase.productName}</TableCell>
                    <TableCell>{purchase.supplierName}</TableCell>
                    <TableCell>{format(purchase.date, 'dd MMM yyyy')}</TableCell>
                    <TableCell className="text-center">{purchase.quantity}</TableCell>
                    <TableCell className="text-right">${purchase.totalPrice.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
