import AppLayout from '@/layouts/app-layout';
import { Head, Link, usePage } from '@inertiajs/react';
import { CirclePlusIcon, Search } from 'lucide-react';
import CategoryTree from '@/components/CategoryTree';
import { type BreadcrumbItem } from '@/types';
import { useEffect, useState } from 'react';

type Flash = {
    success?: string;
    error?: string;
};

type Category = {
    id: number;
    name: string;
    children_recursive?: Category[];
};

type PageProps = {
    tree: Category[];
    flash: Flash;
};

export default function CategoriesIndex() {

    const { tree, flash } = usePage<PageProps>().props;

    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(() => {
        if (flash.success) return { type: 'success', text: flash.success };
        if (flash.error) return { type: 'error', text: flash.error };
        return null;
    });

    useEffect(() => {
        if (!message) return;
        const timer = setTimeout(() => setMessage(null), 5000);
        return () => clearTimeout(timer);
    }, [message]);

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Admin Dashboard', href: '/admin/dashboard' },
        { title: 'Categories', href: '/admin/categories' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Category Management" />

            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
                <div className="mx-auto px-2 sm:px-4 lg:px-2 py-2">
                    
                    <div className="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">

                        <div className="bg-indigo-50 mb-4 -mx-4 px-4 py-2 border-l-4 border-indigo-500 rounded-t">
                            <h1 className="text-xl font-semibold text-gray-900">Category Management</h1>
                        </div>

                        {message && (
                            <div
                                className={`relative mb-4 w-full max-w-md mx-auto p-4 rounded-lg shadow-md transition-all duration-300 ${message.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                                    }`}
                            >
                                <span className="block font-medium">{message.text}</span>

                                <button
                                    onClick={() => setMessage(null)}
                                    className="absolute top-2 right-2 text-white hover:text-gray-200 focus:outline-none"
                                >
                                    &times;
                                </button>
                            </div>
                        )}


                        <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input
                                    type="text"
                                    placeholder="Search categories..."
                                    className="pl-10 pr-4 py-2 border rounded-lg text-sm"
                                />
                            </div>

                            <Link
                                href="/admin/categories/create"
                                className="btn-style flex items-center rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                            >
                                <CirclePlusIcon className="me-2 h-4 w-4" />
                                Add Category
                            </Link>
                        </div>

                        <div className="p-2 border-t border-gray-200">
                            {tree && tree.length > 0 ? (
                                <CategoryTree categories={tree} />
                            ) : (
                                <p className="text-gray-500">No categories found.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
