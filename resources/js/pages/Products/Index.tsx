import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { create } from '@/routes/product';
import { type BreadcrumbItem, type Product } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Trash2 } from 'lucide-react';

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogClose,
    DialogFooter,
    DialogTrigger,
} from '@/components/ui/dialog';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products',
        href: 'product',
    },
];

interface Props {
    products: Product[];
}

export default function Index({ products }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products" />
            <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-300">
                            Products
                        </h1>
                        <p className="text-sm text-gray-100">
                            Manage your products here.
                        </p>
                    </div>
                    <Link href={create()}>
                        <Button className="flex items-center gap-2">
                            <svg
                                className="h-4 w-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                />
                            </svg>
                            Create Product
                        </Button>
                    </Link>
                </div>

                {products.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-12">
                            <svg
                                className="h-12 w-12 text-gray-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                                />
                            </svg>
                            <h2 className="mt-4 text-lg font-medium text-gray-900">
                                No products yet
                            </h2>
                            <p className="mt-2 text-sm text-gray-500">
                                Get started by creating your first product.
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <Card>
                        <CardHeader>
                            <CardTitle>Products List</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse border border-gray-300">
                                    <thead>
                                        <tr className="bg-gray-15">
                                            <th className="border border-gray-300 px-4 py-2 text-left">
                                                Name
                                            </th>
                                            <th className="border border-gray-300 px-4 py-2 text-left">
                                                Description
                                            </th>
                                            <th className="border border-gray-300 px-4 py-2 text-right">
                                                Price
                                            </th>
                                            <th className="border border-gray-300 px-4 py-2 text-center">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {products.map((product) => (
                                            <tr
                                                key={product.id}
                                                className="hover:bg-transparent"
                                            >
                                                <td className="border border-gray-300 px-4 py-2">
                                                    {product.name}
                                                </td>
                                                <td className="border border-gray-300 px-4 py-2">
                                                    {product.description ||
                                                        'No description'}
                                                </td>
                                                <td className="border border-gray-300 px-4 py-2 text-right">
                                                    ${product.price.toFixed(2)}
                                                </td>
                                                <td className="border border-gray-300 px-4 py-2 text-center">
                                                    <div className="flex justify-center gap-2">
                                                        <Button
                                                            onClick={() =>
                                                                handleEdit(
                                                                    product.id,
                                                                )
                                                            }
                                                            className="text-blue-600 hover:text-blue-800"
                                                            title="Edit"
                                                        >
                                                            <Pencil className="h-5 w-5" />
                                                        </Button>
                                                        <Dialog>
                                                            <DialogTrigger>
                                                                <Button
                                                                    className="text-red-600 hover:text-red-800"
                                                                    title="Delete"
                                                                >
                                                                    <Trash2 className="h-5 w-5" />
                                                                </Button>
                                                            </DialogTrigger>
                                                            <DialogContent>
                                                                <DialogHeader>
                                                                    <DialogTitle>
                                                                        Are you
                                                                        absolutely
                                                                        sure?
                                                                    </DialogTitle>
                                                                    <DialogDescription>
                                                                       Are you sure you want to delete this product? This action cannot be undone.
                                                                    </DialogDescription>
                                                                    <DialogFooter>
                                                                        <DialogClose>
                                                                            <Button>Close</Button>
                                                                        </DialogClose>
                                                                        <Button onClick={()=>{
                                                                            handleDelete(
                                                                                product.id,
                                                                            )
                                                                        }}>Cofirme</Button>
                                                                    </DialogFooter>
                                                                </DialogHeader>
                                                            </DialogContent>
                                                        </Dialog>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppLayout>
    );
}

function handleDelete(id: number) {
    {
        router.delete(`/product/${id}`, {
            onSuccess: () => {
                // Product deleted successfully
            },
        });
    }
}

function handleEdit(id: number) {
    router.get(`/product/edit/${id}`);
}
