(() => {
  "use strict";

  // Dados iniciais demonstrativos em memória
  let tasks = [
    {
      id: 1,
      title: "Revisar pauta da reunião semanal",
      description:
        "Organizar os tópicos prioritários do sprint e confirmar presença da equipe até as 15h.",
    },
    {
      id: 2,
      title: "Atualizar documentação do projeto",
      description:
        "Incluir instruções de instalação local e exemplos de uso na seção inicial.",
    },
    {
      id: 3,
      title: "Enviar proposta revisada para o cliente",
      description:
        "Conferir prazos de entrega e valores antes do envio por e-mail.",
    },
  ];

  let nextId = 4;
  let editingTaskId = null;
  let deletingTaskId = null;
  let toastTimer = null;

  // Elementos do DOM
  const taskGrid = document.getElementById("task-grid");
  const taskCounter = document.getElementById("task-counter");
  const emptyState = document.getElementById("empty-state");

  // Modal de Cadastro / Edição
  const taskModal = document.getElementById("task-modal");
  const taskModalTitle = document.getElementById("task-modal-title");
  const taskForm = document.getElementById("task-form");
  const taskTitleInput = document.getElementById("task-title-input");
  const taskDescInput = document.getElementById("task-desc-input");
  const titleError = document.getElementById("title-error");
  const descError = document.getElementById("desc-error");
  const btnNewTask = document.getElementById("btn-new-task");
  const btnCloseTaskModal = document.getElementById("btn-close-task-modal");
  const btnCancelTask = document.getElementById("btn-cancel-task");

  // Modal de Exclusão
  const deleteModal = document.getElementById("delete-modal");
  const deleteTaskName = document.getElementById("delete-task-name");
  const btnCloseDeleteModal = document.getElementById("btn-close-delete-modal");
  const btnCancelDelete = document.getElementById("btn-cancel-delete");
  const btnConfirmDelete = document.getElementById("btn-confirm-delete");

  // Toast
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toast-message");

  // Renderiza os cartões de tarefas e atualiza o contador
  function renderTasks() {
    taskGrid.innerHTML = "";
    taskCounter.textContent = String(tasks.length);

    if (tasks.length === 0) {
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;

    tasks.forEach((task) => {
      const card = document.createElement("article");
      card.className = "task-card";
      card.dataset.id = String(task.id);

      const header = document.createElement("div");
      header.className = "task-card-header";

      const title = document.createElement("h2");
      title.className = "task-card-title";
      title.textContent = task.title;

      const actions = document.createElement("div");
      actions.className = "task-card-actions";

      // Ícone de alfinete (apenas visual, conforme protótipo)
      const pinIcon = document.createElement("span");
      pinIcon.className = "icon-action icon-action-pin";
      pinIcon.setAttribute("aria-hidden", "true");
      pinIcon.innerHTML = '<i class="fa-solid fa-thumbtack"></i>';

      // Botão de edição
      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "icon-action icon-action-edit";
      editBtn.setAttribute("aria-label", `Editar tarefa: ${task.title}`);
      editBtn.innerHTML = '<i class="fa-solid fa-pen" aria-hidden="true"></i>';
      editBtn.addEventListener("click", () => openEditModal(task.id));

      // Botão de exclusão
      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "icon-action icon-action-delete";
      deleteBtn.setAttribute("aria-label", `Excluir tarefa: ${task.title}`);
      deleteBtn.innerHTML = '<i class="fa-regular fa-trash-can" aria-hidden="true"></i>';
      deleteBtn.addEventListener("click", () => openDeleteModal(task.id));

      actions.append(pinIcon, editBtn, deleteBtn);
      header.append(title, actions);

      const description = document.createElement("p");
      description.className = "task-card-description";
      description.textContent = task.description;

      card.append(header, description);
      taskGrid.appendChild(card);
    });
  }

  // Limpa mensagens e estados de validação do formulário
  function clearValidation() {
    titleError.hidden = true;
    descError.hidden = true;
    taskTitleInput.classList.remove("input-invalid");
    taskDescInput.classList.remove("input-invalid");
  }

  // Valida os campos obrigatórios
  function validateForm() {
    clearValidation();
    let isValid = true;

    if (!taskTitleInput.value.trim()) {
      titleError.hidden = false;
      taskTitleInput.classList.add("input-invalid");
      isValid = false;
    }

    if (!taskDescInput.value.trim()) {
      descError.hidden = false;
      taskDescInput.classList.add("input-invalid");
      isValid = false;
    }

    return isValid;
  }

  // Abre modal para cadastrar nova tarefa
  function openCreateModal() {
    editingTaskId = null;
    taskModalTitle.textContent = "Nova tarefa";
    taskForm.reset();
    clearValidation();
    taskModal.hidden = false;
    taskTitleInput.focus();
  }

  // Abre modal para editar tarefa existente
  function openEditModal(id) {
    const task = tasks.find((item) => item.id === id);
    if (!task) return;

    editingTaskId = id;
    taskModalTitle.textContent = "Editar tarefa";
    taskTitleInput.value = task.title;
    taskDescInput.value = task.description;
    clearValidation();
    taskModal.hidden = false;
    taskTitleInput.focus();
  }

  // Fecha modal de cadastro/edição
  function closeTaskModal() {
    taskModal.hidden = true;
    taskForm.reset();
    clearValidation();
    editingTaskId = null;
  }

  // Abre modal de confirmação de exclusão
  function openDeleteModal(id) {
    const task = tasks.find((item) => item.id === id);
    if (!task) return;

    deletingTaskId = id;
    deleteTaskName.textContent = `"${task.title}"`;
    deleteModal.hidden = false;
    btnConfirmDelete.focus();
  }

  // Fecha modal de exclusão
  function closeDeleteModal() {
    deleteModal.hidden = true;
    deletingTaskId = null;
  }

  // Exibe feedback visual temporário
  function showToast(message) {
    toastMessage.textContent = message;
    toast.hidden = false;

    if (toastTimer) {
      clearTimeout(toastTimer);
    }

    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  // Submissão do formulário (cadastro ou edição)
  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const title = taskTitleInput.value.trim();
    const description = taskDescInput.value.trim();

    if (editingTaskId !== null) {
      tasks = tasks.map((task) =>
        task.id === editingTaskId ? { ...task, title, description } : task
      );
      closeTaskModal();
      renderTasks();
      showToast("Tarefa atualizada com sucesso.");
    } else {
      tasks.push({
        id: nextId++,
        title,
        description,
      });
      closeTaskModal();
      renderTasks();
      showToast("Tarefa cadastrada com sucesso.");
    }
  });

  // Confirmação de exclusão
  btnConfirmDelete.addEventListener("click", () => {
    if (deletingTaskId === null) return;

    tasks = tasks.filter((task) => task.id !== deletingTaskId);
    closeDeleteModal();
    renderTasks();
    showToast("Tarefa excluída com sucesso.");
  });

  // Eventos dos botões dos modais
  btnNewTask.addEventListener("click", openCreateModal);
  btnCloseTaskModal.addEventListener("click", closeTaskModal);
  btnCancelTask.addEventListener("click", closeTaskModal);

  btnCloseDeleteModal.addEventListener("click", closeDeleteModal);
  btnCancelDelete.addEventListener("click", closeDeleteModal);

  // Fechar modais ao clicar no backdrop
  taskModal.addEventListener("click", (event) => {
    if (event.target === taskModal) {
      closeTaskModal();
    }
  });

  deleteModal.addEventListener("click", (event) => {
    if (event.target === deleteModal) {
      closeDeleteModal();
    }
  });

  // Fechar modais com a tecla Escape
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    if (!taskModal.hidden) {
      closeTaskModal();
    } else if (!deleteModal.hidden) {
      closeDeleteModal();
    }
  });

  // Limpa erro de validação ao digitar
  taskTitleInput.addEventListener("input", () => {
    if (taskTitleInput.value.trim()) {
      titleError.hidden = true;
      taskTitleInput.classList.remove("input-invalid");
    }
  });

  taskDescInput.addEventListener("input", () => {
    if (taskDescInput.value.trim()) {
      descError.hidden = true;
      taskDescInput.classList.remove("input-invalid");
    }
  });

  // Inicialização
  renderTasks();
})();
