import { Head, Link, router } from "@inertiajs/react";
import { useState } from "react";
import TodoItem from "@/Components/TodoItem";
import TodoForm from "@/Components/TodoForm";
import Modal from "@/Components/Modal";

export default function Index({ todos }) {
    const [showModal, setShowModal] = useState(false);

    const handleModalOpen = () => {
        setShowModal(true);
    };

    const handleModalClose = () => {
        setShowModal(false);
    };

    const handleSubmit = (data) => {
        router.post(route("todos.store"), data, {
            onSuccess: () => {
                setShowModal(false);
            },
        });
    };

    return (
        <>
            <Head title="Todos" />

            <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
                <div className="py-12">
                    <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                        <div className="mb-8 flex justify-between items-center">
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                                Todo Lista
                            </h1>
                            <button
                                onClick={handleModalOpen}
                                className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-blue-700 active:bg-blue-900 focus:outline-none focus:border-blue-900 focus:ring ring-blue-300 disabled:opacity-25 transition ease-in-out duration-150"
                            >
                                + Új Todo
                            </button>
                        </div>

                        <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg dark:bg-gray-800">
                            <div className="p-6 text-gray-900 dark:text-gray-100">
                                <h3 className="text-lg font-medium mb-4">
                                    Todo-k ({todos.length} db)
                                </h3>

                                {todos.length === 0 ? (
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Még nincsenek todo-k. Hozz létre egyet!
                                    </p>
                                ) : (
                                    <div className="space-y-4">
                                        {todos.map((todo) => (
                                            <TodoItem
                                                key={todo.id}
                                                todo={todo}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Todo Form Modal */}
                <Modal show={showModal} onClose={handleModalClose} maxWidth="2xl">
                    <div className="p-8">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                            Új Todo Létrehozása
                        </h3>
                        <TodoForm 
                            onSubmit={handleSubmit} 
                            onCancel={handleModalClose}
                        />
                    </div>
                </Modal>
            </div>
        </>
    );
}
