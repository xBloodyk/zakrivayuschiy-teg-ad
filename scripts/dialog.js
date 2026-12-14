const openDialogButton = document.querySelector('#open-dialog');
const memoryDialog = document.querySelector('#memory-dialog');

openDialogButton.addEventListener('click', () => {
  memoryDialog.showModal();
});

memoryDialog.addEventListener('click', (event) => {
  if (event.target === memoryDialog) {
    memoryDialog.close();
  }
});
