import { useForm } from "@inertiajs/react";

export default function TodoForm({
    todo = null,
    onSubmit = null,
    onCancel = null,
}) {
    const isEdit = !!todo?.id;

    const { data, setData, processing, errors } = useForm({
        title: todo?.title || "",
        description: todo?.description || "",
        priority: todo?.priority || "medium",
        due_date: todo?.due_date || "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSubmit) {
            onSubmit(data);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title mezõ */}
            <div>
                <label
                    htmlFor="title"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                    Cím
                </label>
                <input
                    type="text"
                    id="title"
                    value={data.title}
                    onChange={(e) => setData("title", e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    required
                />
                {errors.title && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {errors.title}
                    </p>
                )}
            </div>

            {/* Description mezõ */}
            <div>
                <label
                    htmlFor="description"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                    Leírás (opcionális)
                </label>
                <textarea
                    id="description"
                    rows={3}
                    value={data.description}
                    onChange={(e) => setData("description", e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
                {errors.description && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {errors.description}
                    </p>
                )}
            </div>

            {/* Priority mezõ */}
            <div>
                <label
                    htmlFor="priority"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                    Fontosság
                </label>
                <select
                    id="priority"
                    value={data.priority}
                    onChange={(e) => setData("priority", e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                >
                    <option value="low">Alacsony</option>
                    <option value="medium">Közepes</option>
                    <option value="high">Magas</option>
                </select>
                {errors.priority && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {errors.priority}
                    </p>
                )}
            </div>

            {/* Due date mezõ */}
            <div>
                <label
                    htmlFor="due_date"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                    Határidő (opcionális)
                </label>
                <input
                    type="date"
                    id="due_date"
                    value={data.due_date}
                    onChange={(e) => setData("due_date", e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
                {errors.due_date && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {errors.due_date}
                    </p>
                )}
            </div>

            {/* Submit gombok */}
            <div className="flex items-center justify-end space-x-4">
                <button
                    type="button"
                    onClick={onCancel}
                    className="inline-flex items-center px-4 py-2 bg-gray-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-gray-700 focus:outline-none focus:border-gray-900 focus:ring ring-gray-300 disabled:opacity-25 transition ease-in-out duration-150"
                >
                    Mégse
                </button>
                <button
                    type="submit"
                    disabled={processing}
                    className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-blue-700 active:bg-blue-900 focus:outline-none focus:border-blue-900 focus:ring ring-blue-300 disabled:opacity-25 transition ease-in-out duration-150"
                >
                    {isEdit
                        ? processing
                            ? "Mentés..."
                            : "Todo frissítése"
                        : processing
                        ? "Mentés..."
                        : "Todo létrehozása"}
                </button>
            </div>
        </form>
    );
}
