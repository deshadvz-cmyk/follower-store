  function openDeleteModal() {
            document.getElementById('deleteConfirmationModal').style.display = 'block';
        }

        function openSuccessModal(type) {
            if (type === 'save') {
                closeModal('deleteConfirmationModal'); // لإغلاق أي نافذة سابقة
                document.getElementById('saveSuccessModal').style.display = 'block';
            } else if (type === 'delete') {
                closeModal('deleteConfirmationModal');
                document.getElementById('deleteSuccessModal').style.display = 'block';
            }
        }

        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
        }