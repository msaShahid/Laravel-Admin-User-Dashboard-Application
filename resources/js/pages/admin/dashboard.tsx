import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Users, ListChecks } from 'lucide-react';
import CategoryTree from '@/components/CategoryTree';

type Category = {
    id: number;
    name: string;
    children_recursive?: Category[];
};

type Props = {
    stats: {
        totalUsers: number;
        totalCategories: number;
    };
    categoriesTree: Category[];
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Admin Dashboard', href: '/admin/dashboard' },
];

// Reusable Stat Card
function StatCard({
    value,
    label,
    icon: Icon,
    color = 'blue',
}: {
    value: number;
    label: string;
    icon: React.ElementType;
    color?: string;
}) {
    return (
        <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 hover:scale-105">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-600 text-sm font-medium mb-1">{label}</p>
                    <p className="text-3xl font-bold text-gray-900">{value}</p>
                </div>
                <div className={`bg-${color}-50 p-3 rounded-full`}>
                    <Icon className={`w-8 h-8 text-${color}-600`} />
                </div>
            </div>
            <div className={`mt-4 h-1 bg-${color}-500 rounded-full`} />
        </div>
    );
}

export default function AdminDashboard({ stats, categoriesTree }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Admin Dashboard" />

            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard value={stats.totalUsers} label="Total Users" icon={Users} color="blue" />
                    <StatCard value={stats.totalCategories} label="Total Categories" icon={ListChecks} color="green" />
                </div>

                {/* Category Tree */}
                <div className="bg-white p-6 rounded-xl shadow border border-gray-200">
                    <h2 className="text-xl font-bold mb-4">Category Tree</h2>
                    {categoriesTree.length > 0 ? (
                        <CategoryTree categories={categoriesTree} />
                    ) : (
                        <p className="text-gray-500">No categories available</p>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
