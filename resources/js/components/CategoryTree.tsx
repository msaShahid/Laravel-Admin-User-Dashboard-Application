import { useState } from 'react';
import { ChevronRight, ChevronDown, Edit, Trash2 } from 'lucide-react';
import { Link } from '@inertiajs/react';

type Category = {
    id: number;
    name: string;
    children_recursive?: Category[];
};

type Props = {
    categories: Category[];
    level?: number;
};

export default function CategoryTree({ categories, level = 0 }: Props) {
    return (
        <ul className="space-y-1">
            {categories.map((category) => (
                <CategoryNode key={category.id} category={category} level={level} />
            ))}
        </ul>
    );
}

function CategoryNode({ category, level }: { category: Category; level: number }) {
    const [isOpen, setIsOpen] = useState(true);
    const hasChildren = category.children_recursive && category.children_recursive.length > 0;

    return (
        <li className="mb-1">
            <div
                className={`flex items-center justify-between gap-2 p-2 rounded hover:bg-gray-100`}
                style={{ paddingLeft: `${level * 16}px` }}
            >
                <div className="flex items-center gap-2">
                    {hasChildren && (
                        <button
                            type="button"
                            className="focus:outline-none"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            {isOpen ? (
                                <ChevronDown className="w-4 h-4 text-gray-500" />
                            ) : (
                                <ChevronRight className="w-4 h-4 text-gray-500" />
                            )}
                        </button>
                    )}
                    <span className="font-medium text-gray-700">{category.name}</span>
                </div>

                <div className="flex items-center gap-2">

                    <Link
                        href={`/admin/categories/${category.id}/edit`}
                        className="text-blue-600 hover:text-blue-800"
                    >
                        <Edit className="w-4 h-4" />
                    </Link>

                    <Link
                        href={`/admin/categories/${category.id}`}
                        method="delete"
                        as="button"
                        className="text-red-600 hover:text-red-800"
                        data-confirm="Are you sure you want to delete this category?"
                    >
                        <Trash2 className="w-4 h-4" />
                    </Link>
                </div>
            </div>

            {hasChildren && isOpen && (
                <CategoryTree categories={category.children_recursive!} level={level + 1} />
            )}
        </li>
    );
}
