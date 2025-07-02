import { Head, router } from "@inertiajs/react";
import TodoForm from "@/Components/TodoForm";

export default function Edit({ todo }) {
    const handleSubmit = (data) => {
        router.put(route("todos.update", todo.id), data);
    };

    const handleCancel = () => {
        router.get(route("todos.index"));
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
            <Head title="Todo szerkesztése" />

            <div className="mx-auto max-w-2xl sm:px-6 lg:px-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                        Todo szerkesztése
                    </h1>
                </div>

                <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg dark:bg-gray-800">
                    <div className="p-6">
                        <TodoForm
                            todo={todo}
                            onSubmit={handleSubmit}
                            onCancel={handleCancel}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
