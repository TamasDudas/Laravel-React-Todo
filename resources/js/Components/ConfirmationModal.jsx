import Modal from './Modal';

export default function ConfirmationModal({
    show = false,
    title = "Megerősítés",
    message = "Biztosan folytatni szeretnéd?",
    confirmText = "Megerősítés",
    cancelText = "Mégse",
    type = "danger", // danger, warning, info
    onConfirm = () => {},
    onCancel = () => {},
}) {
    const buttonStyles = {
        danger: {
            confirm: "bg-red-600 hover:bg-red-700 focus:ring-red-500 text-white",
            cancel: "bg-gray-300 hover:bg-gray-400 text-gray-700"
        },
        warning: {
            confirm: "bg-yellow-600 hover:bg-yellow-700 focus:ring-yellow-500 text-white",
            cancel: "bg-gray-300 hover:bg-gray-400 text-gray-700"
        },
        info: {
            confirm: "bg-blue-600 hover:bg-blue-700 focus:ring-blue-500 text-white",
            cancel: "bg-gray-300 hover:bg-gray-400 text-gray-700"
        }
    };

    const iconStyles = {
        danger: "text-red-600",
        warning: "text-yellow-600", 
        info: "text-blue-600"
    };

    const icons = {
        danger: "⚠️",
        warning: "⚠️",
        info: "ℹ️"
    };

    return (
        <Modal show={show} onClose={onCancel} maxWidth="md" closeable={true}>
            <div className="p-6">
                {/* Header */}
                <div className="flex items-center mb-4">
                    <div className={`text-2xl mr-3 ${iconStyles[type]}`}>
                        {icons[type]}
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                        {title}
                    </h3>
                </div>

                {/* Message */}
                <div className="mb-6">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        {message}
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onCancel}
                        className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${buttonStyles[type].cancel}`}
                    >
                        {cancelText}
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${buttonStyles[type].confirm}`}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </Modal>
    );
}
