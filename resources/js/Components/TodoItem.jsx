import { router } from "@inertiajs/react";
import { useState } from "react";
import ConfirmationModal from "./ConfirmationModal";
import TodoForm from "./TodoForm";
import Modal from "./Modal";

export default function TodoItem({ todo }) {
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editingTodo, setEditingTodo] = useState(null);

    const handleToggle = () => {
        router.patch(route("todos.toggle", todo.id));
    };

    const handleDelete = () => {
        router.delete(route("todos.destroy", todo.id));
        setShowDeleteModal(false);
    };

    const handleDeleteClick = () => {
        setShowDeleteModal(true);
    };

    const handleEditModal = () => {
        setEditingTodo(todo);
        setShowEditModal(true);
    };

    const handleEditModalClose = () => {
        setShowEditModal(false);
    };

    const handleEditSubmit = (formData) => {
        router.put(route("todos.update", editingTodo.id), formData, {
            onSuccess: () => {
                setShowEditModal(false);
            },
        });
    };

    return (
        <div
            className={`p-4 border rounded-lg ${
                todo.priority === "high"
                    ? "border-red-300 bg-red-50 dark:bg-red-900/20"
                    : todo.priority === "medium"
                    ? "border-yellow-300 bg-yellow-50 dark:bg-yellow-900/20"
                    : "border-green-300 bg-green-50 dark:bg-green-900/20"
            }`}
        >
            <div className="flex justify-between items-start">
                <div className="flex items-start gap-3 flex-1">
                    <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={handleToggle}
                        className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <div className="flex-1">
                        <h4
                            className={`font-medium text-lg mb-2 ${
                                todo.completed
                                    ? "line-through text-gray-500"
                                    : ""
                            }`}
                        >
                            {todo.title}
                        </h4>
                        {todo.description && (
                            <p className="text-gray-600 dark:text-gray-300 mb-2">
                                {todo.description}
                            </p>
                        )}
                        <div className="flex gap-4 text-sm">
                            <span
                                className={`px-2 py-1 rounded text-white ${
                                    todo.priority === "high"
                                        ? "bg-red-500"
                                        : todo.priority === "medium"
                                        ? "bg-yellow-500"
                                        : "bg-green-500"
                                }`}
                            >
                                {todo.priority}
                            </span>
                            {todo.due_date && (
                                <span className="text-gray-500">
                                    Határidő: {todo.due_date}
                                </span>
                            )}
                            <span
                                className={`${
                                    todo.completed
                                        ? "text-green-600"
                                        : "text-gray-500"
                                }`}
                            >
                                {todo.completed ? "✅ Kész" : "⏳ Folyamatban"}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Action gombok jobb oldalon */}
                <div className="flex gap-2 ml-4">
                    <button
                        onClick={handleEditModal}
                        className="inline-flex items-center px-3 py-1 bg-blue-100 hover:bg-blue-200 dark:bg-blue-900 dark:hover:bg-blue-800 text-blue-700 dark:text-blue-300 text-xs font-medium rounded-md transition-colors duration-200"
                    >
                        ✏️ Szerkesztés
                    </button>
                    <button
                        onClick={handleDeleteClick}
                        className="inline-flex items-center px-3 py-1 bg-red-100 hover:bg-red-200 dark:bg-red-900 dark:hover:bg-red-800 text-red-700 dark:text-red-300 text-xs font-medium rounded-md transition-colors duration-200"
                    >
                        🗑️ Törlés
                    </button>
                </div>
            </div>

            {/* Confirmation Modal */}
            <ConfirmationModal
                show={showDeleteModal}
                title="Törlés megerősítése"
                message={`Biztosan törölni szeretnéd ezt a feladatot: "${todo.title}"?`}
                confirmText="Törlés"
                cancelText="Mégse"
                type="danger"
                onConfirm={handleDelete}
                onCancel={() => setShowDeleteModal(false)}
            />
            {/* Edit Modal */}
            {showEditModal && (
                <Modal
                    show={showEditModal}
                    onClose={handleEditModalClose}
                    maxWidth="2xl"
                >
                    <div className="p-8">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                            Todo szerkesztése
                        </h3>

                        <TodoForm
                            todo={editingTodo} // meglévő todo adatok
                            onSubmit={handleEditSubmit}
                            onCancel={() => setShowEditModal(false)}
                        />
                    </div>
                </Modal>
            )}
        </div>
    );
}
