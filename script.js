/**
 * Todo Card Logic
 * Handles time remaining calculation, status toggling, and dummy actions.
 */

document.addEventListener('DOMContentLoaded', () => {
  const completeToggle = document.getElementById('complete-toggle');
  const todoCard = document.querySelector('.todo-card');
  const statusIndicator = document.getElementById('status-indicator');
  const timeRemainingEl = document.getElementById('time-remaining-value');
  const editButton = document.getElementById('edit-button');
  const deleteButton = document.getElementById('delete-button');

  // 1. Calculate Time Remaining
  // Setting a due date relative to the current simulation time (April 21, 2026)
  // For the sake of this demo, we'll use a fixed date that is 3 days ahead of "now"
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
    
    // Update title for accessibility if needed
    timeRemainingEl.setAttribute('datetime', dueDate.toISOString());
  }

  // Initial calculation
  updateTimeRemaining();
  
  // Refresh every 60 seconds
  setInterval(updateTimeRemaining, 60000);

  // 2. Handle Checkbox Toggle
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

  // 3. Dummy Actions
  editButton.addEventListener('click', () => {
    console.log('Edit clicked for todo item');
  });

  deleteButton.addEventListener('click', () => {
    console.log('Delete clicked for todo item');
    alert('Delete clicked');
  });

  // 4. Keyboard Support (ARIA/Focus)
  // Checkbox is already focusable. Buttons are already focusable.
  // Adding enter key support for the delete button alert is default for <button>.
});
