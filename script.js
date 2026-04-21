document.addEventListener('DOMContentLoaded', () => {
  // --- STATE ---
  let state = {
    title: "Finish Project Proposal",
    description: "Finalize the budget sheet and technical architecture diagrams for the Q2 roadmap presentation. This description might be very long and need collapsing to test the expand/collapse behavior effectively.",
    priority: "High",
    status: "In Progress",
    dueDate: new Date('2026-04-24T12:00:00'), // Future date for initial view
    isExpanded: false,
    isEditing: false
  };

  // Keep a backup for "Cancel"
  let stateBackup = { ...state };

  // --- ELEMENTS ---
  const todoCard = document.querySelector('.todo-card');
  const viewMode = document.getElementById('todo-view-mode');
  const editForm = document.getElementById('todo-edit-form');
  
  // View elements
  const titleEl = document.getElementById('todo-title-id');
  const statusBadge = document.getElementById('status-indicator');
  const statusControl = document.querySelector('.status-control');
  const descriptionEl = document.getElementById('todo-description-section');
  const expandToggle = document.querySelector('.expand-toggle');
  const priorityText = document.getElementById('priority-text');
  const dueDateText = document.getElementById('due-date-text');
  const timeRemainingEl = document.getElementById('time-remaining-value');
  const completeToggle = document.getElementById('complete-toggle');
  const overdueBadge = document.querySelector('.overdue-badge');
  const editBtn = document.getElementById('edit-button');
  const deleteBtn = document.getElementById('delete-button');

  // Form elements
  const editTitleInput = document.getElementById('edit-title');
  const editDescInput = document.getElementById('edit-description');
  const editPrioritySelect = document.getElementById('edit-priority');
  const editDueDateInput = document.getElementById('edit-due-date');
  const cancelBtn = document.getElementById('cancel-button');

  // --- RENDER ---
  function render() {
    // 1. Visible Metadata
    titleEl.textContent = state.title;
    descriptionEl.textContent = state.description;
    priorityText.textContent = state.priority;
    statusBadge.textContent = state.status;
    statusControl.value = state.status;
    
    // Status Logic Rules
    if (state.status === 'Done') {
      completeToggle.checked = true;
      todoCard.setAttribute('data-status', 'Done');
    } else {
      completeToggle.checked = false;
      todoCard.setAttribute('data-status', state.status);
    }
    
    // Priority logic
    todoCard.setAttribute('data-priority', state.priority);

    // Expand/Collapse logic
    if (state.isExpanded) {
      descriptionEl.classList.remove('clipped');
      expandToggle.textContent = 'View Less';
      expandToggle.setAttribute('aria-expanded', 'true');
    } else {
      descriptionEl.classList.add('clipped');
      expandToggle.textContent = 'View More';
      expandToggle.setAttribute('aria-expanded', 'false');
    }

    // Date/Time formatting
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    dueDateText.textContent = `Due ${state.dueDate.toLocaleDateString(undefined, options)}`;
    
    // Mode Switch
    if (state.isEditing) {
      viewMode.classList.add('hidden');
      editForm.classList.remove('hidden');
      // Sync form inputs
      editTitleInput.value = state.title;
      editDescInput.value = state.description;
      editPrioritySelect.value = state.priority;
      
      // LocalDateTime string for input
      const pad = (n) => n.toString().padStart(2, '0');
      const dateStr = `${state.dueDate.getFullYear()}-${pad(state.dueDate.getMonth()+1)}-${pad(state.dueDate.getDate())}T${pad(state.dueDate.getHours())}:${pad(state.dueDate.getMinutes())}`;
      editDueDateInput.value = dateStr;
      
      editTitleInput.focus();
    } else {
      viewMode.classList.remove('hidden');
      editForm.classList.add('hidden');
    }

    updateDynamicTime();
  }

  function updateDynamicTime() {
    if (state.status === 'Done') {
      timeRemainingEl.textContent = 'Completed';
      overdueBadge.classList.add('hidden');
      todoCard.classList.remove('is-overdue');
      return;
    }

    const now = new Date();
    const diff = state.dueDate - now;
    
    if (diff < 0) {
      const absDiff = Math.abs(diff);
      const hours = Math.floor(absDiff / (1000 * 60 * 60));
      timeRemainingEl.textContent = `Overdue by ${hours}h`;
      overdueBadge.classList.remove('hidden');
      todoCard.classList.add('is-overdue');
    } else {
      overdueBadge.classList.add('hidden');
      todoCard.classList.remove('is-overdue');
      
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

      if (days > 0) timeRemainingEl.textContent = `Due in ${days}d ${hours}h`;
      else if (hours > 0) timeRemainingEl.textContent = `Due in ${hours}h ${mins}m`;
      else timeRemainingEl.textContent = `Due in ${mins}m`;
    }
  }

  // --- EVENTS ---

  // 1. Status Sync
  statusControl.addEventListener('change', (e) => {
    state.status = e.target.value;
    render();
  });

  completeToggle.addEventListener('change', (e) => {
    state.status = e.target.checked ? 'Done' : 'Pending';
    render();
  });

  // 2. Expand/Collapse
  expandToggle.addEventListener('click', () => {
    state.isExpanded = !state.isExpanded;
    render();
  });

  // 3. Edit Mode Toggle
  editBtn.addEventListener('click', () => {
    stateBackup = { ...state };
    state.isEditing = true;
    render();
  });

  cancelBtn.addEventListener('click', () => {
    state = { ...stateBackup };
    state.isEditing = false;
    render();
    editBtn.focus();
  });

  editForm.addEventListener('submit', (e) => {
    e.preventDefault();
    state.title = editTitleInput.value;
    state.description = editDescInput.value;
    state.priority = editPrioritySelect.value;
    state.dueDate = new Date(editDueDateInput.value);
    state.isEditing = false;
    render();
    editBtn.focus();
  });

  // 4. Dummy Delete
  deleteBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to delete this task?')) {
      console.log('Task deleted');
    }
  });

  // Init
  render();
  setInterval(updateDynamicTime, 60000);
});
