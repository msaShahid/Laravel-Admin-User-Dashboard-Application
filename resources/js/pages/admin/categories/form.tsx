import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, LoaderCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import type { BreadcrumbItem } from '@/types';
import {route} from 'ziggy-js';

type Category = {
    id: number;
    name: string;
    parent_id?: number | null;
};

type Props = {
    category?: Category;
    categories: Category[];
    isEdit?: boolean;
    isView?: boolean;
};

export default function CategoryForm({ category, categories, isEdit = false, isView = false }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Admin Dashboard', href: '/admin/dashboard' },
        { title: 'Categories', href: '/admin/categories' },
        { title: isView ? 'View' : isEdit ? 'Edit' : 'Create', href: '' },
    ];

    const { data, setData, post, put, processing, reset } = useForm({
        name: category?.name || '',
        parent_id: category?.parent_id || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (isEdit && category) {
            put(route('categories.update', category.id), {
                onSuccess: () => reset(),
            });
        } else {
            post(route('categories.store'), {
                onSuccess: () => reset(),
            });
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={isView ? 'View Category' : isEdit ? 'Edit Category' : 'Create Category'} />

            <div className="flex flex-col gap-4 p-4">
                <div className="ml-auto">
                    <Link
                        href="/admin/categories"
                        className="flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-white hover:opacity-90"
                    >
                        <ArrowLeft /> Back
                    </Link>
                </div>

                <Card>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="flex flex-col gap-4" autoComplete="off">
                            <h2 className="text-xl font-semibold">Category Details</h2>

                            <div className="grid gap-6 md:grid-cols-2">
                                <div>
                                    <label htmlFor="name" className="form-label">Name</label>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        required
                                        className="form-input"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        disabled={isView || processing}
                                    />
                                </div>

                                <div>
                                    <label htmlFor="parent_id" className="form-label">Parent Category</label>
                                    <select
                                        id="parent_id"
                                        name="parent_id"
                                        className="form-input"
                                        value={data.parent_id || ''}
                                        onChange={(e) => setData('parent_id', e.target.value)}
                                        disabled={isView || processing}
                                    >
                                        <option value="">-- None --</option>
                                        {categories.map((cat) => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {!isView && (
                                <button
                                    type="submit"
                                    className="w-32 rounded-lg bg-blue-700 px-5 py-2.5 text-white hover:bg-blue-800 flex items-center justify-center gap-2"
                                    disabled={processing}
                                >
                                    {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                                    {isEdit ? 'Update' : 'Create'}
                                </button>
                            )}
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
