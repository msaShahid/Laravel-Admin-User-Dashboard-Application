import AppLayout from '@/layouts/app-layout';
import { Link } from '@inertiajs/react';

export default function Unauthorized() {
    return (
        <AppLayout>
            <div className="flex flex-col items-center justify-center h-full py-20">
                <h1 className="text-4xl font-bold text-red-600 mb-4">
                    Unauthorized Access
                </h1>
                <p className="mb-6 text-gray-700 text-center">
                    You do not have permission to access this page.
                </p>
                <Link
                    href="/dashboard"
                    className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                    Go Back to Dashboard
                </Link>
            </div>
        </AppLayout>
    );
}
