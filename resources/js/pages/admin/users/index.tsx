import AppLayout from '@/layouts/app-layout';
import { Head, Link, usePage } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { CirclePlusIcon, Search, UserIcon } from 'lucide-react';
import { useState, useEffect } from 'react';
import Pagination from '@/components/Pagination';

type Flash = {
    success?: string;
    error?: string;
};

type User = {
    id: number;
    name: string;
    email: string;
    role: string;
};

type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type PageProps = {
    users: {
        data: User[];
        links: PaginationLink[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    flash: Flash;
};

export default function UsersIndex() {
    const { users, flash } = usePage<PageProps>().props;

    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(
        flash.success
            ? { type: 'success', text: flash.success }
            : flash.error
                ? { type: 'error', text: flash.error }
                : null
    );

    useEffect(() => {
        if (!message) return;
        const timer = setTimeout(() => setMessage(null), 5000);
        return () => clearTimeout(timer);
    }, [message]);

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Admin Dashboard', href: '/admin/dashboard' },
        { title: 'Users', href: '/admin/users' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="User Management" />

            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
                <div className="mx-auto px-2 sm:px-4 lg:px-2 py-2">

                    <div className="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-2 mb-6">

                        <div className="bg-indigo-50 mb-4 -mx-4 px-4 py-2 border-l-4 border-indigo-500 rounded-t">
                            <h1 className="text-xl font-semibold text-gray-900">User Management</h1>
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
                                    placeholder="Search users..."
                                    className="pl-10 pr-4 py-2 border rounded-lg text-sm"
                                />
                            </div>

                            <Link
                                href="#"
                                className="btn-style flex items-center rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                            >
                                <CirclePlusIcon className="me-2 h-4 w-4" />
                                Add 
                            </Link>
                        </div>

                    </div>

                    <div className="overflow-auto rounded-lg border border-gray-200 bg-white shadow-sm">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Name</th>
                                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Email</th>
                                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Role</th>
                                    <th className="px-4 py-2 text-center text-sm font-medium text-gray-700">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {users.data.length > 0 ? (
                                    users.data.map((user: User) => (
                                        <tr key={user.id} className="hover:bg-gray-50">
                                            <td className="px-4 py-2 text-sm text-gray-800">{user.name}</td>
                                            <td className="px-4 py-2 text-sm text-gray-800">{user.email}</td>
                                            <td className="px-4 py-2 text-sm text-gray-800 capitalize">{user.role}</td>
                                            <td className="px-4 py-2 text-center">
                                                <Link
                                                    href={`/admin/users/${user.id}/dashboard`}
                                                    className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800"
                                                >
                                                    <UserIcon className="w-4 h-4" />
                                                    Dashboard
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={4} className="px-4 py-4 text-center text-gray-500">
                                            No users found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <Pagination links={users.links} />

                </div>
            </div>
        </AppLayout>
    );
}

