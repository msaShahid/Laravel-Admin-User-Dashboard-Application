import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

type Props = {
    user: {
        id: number;
        name: string;
        email: string;
        role: string;
    };
    isAdminViewing: boolean;

};

export default function Dashboard({ user, isAdminViewing }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: isAdminViewing ? 'User Dashboard' : 'Dashboard',
            href: dashboard().url,
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={isAdminViewing ? 'User Dashboard' : 'Dashboard'} />

            <div className="flex flex-col gap-6 p-4">

                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">
                        {isAdminViewing ? `Viewing User: ${user.name}` : 'Your Information'}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-gray-700">
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <p className="text-sm font-medium text-gray-500">Name</p>
                            <p className="mt-1 text-lg font-semibold">{user.name}</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <p className="text-sm font-medium text-gray-500">Email</p>
                            <p className="mt-1 text-lg font-semibold">{user.email}</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <p className="text-sm font-medium text-gray-500">Role</p>
                            <p className="mt-1 text-lg font-semibold capitalize">{user.role}</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-6 bg-white rounded-xl shadow border border-gray-200 hover:shadow-lg transition">
                        <h3 className="text-md font-semibold text-gray-800 mb-2">Recent Activity</h3>
                        <p className="text-gray-500">No recent activity available.</p>
                    </div>
                    <div className="p-6 bg-white rounded-xl shadow border border-gray-200 hover:shadow-lg transition">
                        <h3 className="text-md font-semibold text-gray-800 mb-2">Notifications</h3>
                        <p className="text-gray-500">No new notifications.</p>
                    </div>
                    <div className="p-6 bg-white rounded-xl shadow border border-gray-200 hover:shadow-lg transition">
                        <h3 className="text-md font-semibold text-gray-800 mb-2">Settings</h3>
                        <p className="text-gray-500">Manage your account settings.</p>
                    </div>
                </div>

            </div>
        </AppLayout>
    );
}
