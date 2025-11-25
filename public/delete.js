document.addEventListener("DOMContentLoaded", () => {
    const deleteButtons = document.querySelectorAll('.delete-btn');
    const modalOverlay = document.getElementById('modalOverlay');
    const confirmBtn = document.getElementById('confirmDelete');
    const cancelBtn = document.getElementById('cancelDelete');
    let currentForm = null;

    deleteButtons.forEach(button => {
        button.addEventListener("click", () => {
            currentForm = button.closest('form'); // store the form to submit later
            modalOverlay.style.display = 'flex';
        });
    });

    confirmBtn.addEventListener("click", () => {
        if (currentForm) currentForm.submit();
        modalOverlay.style.display = 'none';
    });

    cancelBtn.addEventListener("click", () => {
        modalOverlay.style.display = 'none';
        currentForm = null;
    });
});
