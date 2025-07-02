import { Link } from "@inertiajs/react";

export default function SimpleMenu({ items = [], className = "" }) {
    return (
        <nav className={`flex space-x-4 ${className}`}>
            {items.map((item, index) => (
                <Link
                    key={index}
                    href={item.href}
                    className={`px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                        item.active
                            ? "bg-indigo-600 text-white"
                            : "text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
                    }`}
                >
                    {item.label}
                </Link>
            ))}
        </nav>
    );
}
