interface TaskItem {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

type RequestState =
    | { status: "idle" }
    | { status: "loading" }
    | { status: "success"; tasks: TaskItem[] }
    | { status: "error"; message: string };

const apiUrl = "https://jsonplaceholder.typicode.com/todos?_limit=10";

const loadButton = document.querySelector<HTMLButtonElement>("#load-button");
const statusElement = document.querySelector<HTMLElement>("#status-text");
const listElement = document.querySelector<HTMLUListElement>("#task-list");

let state: RequestState = { status: "idle" };

function isTaskItem(value: unknown): value is TaskItem {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
        return false;
    }

    return (
        "userId" in value &&
        typeof value.userId === "number" &&
        Number.isInteger(value.userId) &&
        "id" in value &&
        typeof value.id === "number" &&
        Number.isInteger(value.id) &&
        "title" in value &&
        typeof value.title === "string" &&
        "completed" in value &&
        typeof value.completed === "boolean"
    );
}

async function fetchTasks(): Promise<TaskItem[]> {
    const response = await fetch(apiUrl);
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    const rawData: unknown = await response.json();
    if (!Array.isArray(rawData)) {
        throw new Error("Ожидался массив задач.");
    }

    const result: TaskItem[] = [];
    for (const item of rawData) {
        if (!isTaskItem(item)) {
            throw new Error("Неверный формат задачи.");
        }
        result.push(item);
    }

    return result;
}

function render(): void {
    if (!statusElement || !listElement) return;
    listElement.textContent = "";

    if (loadButton) {
        loadButton.disabled = state.status === "loading";
    }

    if (state.status === "idle") {
        statusElement.textContent = "Нажмите кнопку для загрузки.";
        statusElement.style.color = "black";
        return;
    }

    if (state.status === "loading") {
        statusElement.textContent = "Загрузка...";
        statusElement.style.color = "gray";
        return;
    }

    if (state.status === "error") {
        statusElement.textContent = `Ошибка: ${state.message}`;
        statusElement.style.color = "crimson";
        return;
    }

    statusElement.textContent = `Загружено задач: ${state.tasks.length}`;
    statusElement.style.color = "green";

    for (const task of state.tasks) {
        const listItem = document.createElement("li");
        const mark = task.completed ? "[Готово]" : "[В работе]";
        listItem.textContent = `${mark} ${task.title}`;
        listElement.appendChild(listItem);
    }
}

async function handleLoad(): Promise<void> {
    state = { status: "loading" };
    render();

    try {
        const tasks = await fetchTasks();
        state = { status: "success", tasks };
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Неизвестная ошибка.";
        state = { status: "error", message };
    }

    render();
}

loadButton?.addEventListener("click", () => {
    void handleLoad();
});

render();