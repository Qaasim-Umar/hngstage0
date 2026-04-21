document.addEventListener('DOMContentLoaded', () => {
  const completeToggle = document.getElementById('complete-toggle');
  const todoCard = document.querySelector('.todo-card');
  const statusIndicator = document.getElementById('status-indicator');
  const timeRemainingEl = document.getElementById('time-remaining-value');
  const editButton = document.getElementById('edit-button');
  const deleteButton = document.getElementById('delete-button');

  const dueDate = new Date('2026-04-24T12:00:00'); 

  function updateTimeRemaining() {
    const now = new Date();
    const diff = dueDate - now;

    let timeText = '';
    if (diff <= 0) {
      const overdueMs = Math.abs(diff);
      const hours = Math.floor(overdueMs / (1000 * 60 * 60));
      if (hours === 0) {
        timeText = 'Due now!';
      } else {
        timeText = `Overdue by ${hours} hour${hours > 1 ? 's' : ''}`;
      }
    } else {
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

      if (days > 1) {
        timeText = `Due in ${days} days`;
      } else if (days === 1) {
        timeText = 'Due tomorrow';
      } else if (hours > 0) {
        timeText = `Due in ${hours} hour${hours > 1 ? 's' : ''}`;
      } else {
        timeText = 'Due now!';
      }
    }

    timeRemainingEl.textContent = timeText;
    
    timeRemainingEl.setAttribute('datetime', dueDate.toISOString());
  }

  updateTimeRemaining();
  
  setInterval(updateTimeRemaining, 60000);

  completeToggle.addEventListener('change', () => {
    if (completeToggle.checked) {
      todoCard.classList.add('done');
      statusIndicator.textContent = 'Done';
      statusIndicator.classList.add('done');
    } else {
      todoCard.classList.remove('done');
      statusIndicator.textContent = 'In Progress';
      statusIndicator.classList.remove('done');
    }
  });

  editButton.addEventListener('click', () => {
    console.log('Edit clicked for todo item');
  });

  deleteButton.addEventListener('click', () => {
    console.log('Delete clicked for todo item');
    alert('Delete clicked');
  });

});
