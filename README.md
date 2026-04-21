# Todo List App

A clean and functional todo list application built with vanilla JavaScript, featuring task filtering, local storage persistence, and a modern user interface.

## Features

- ✅ **Add Tasks** - Create new todo items with a simple input field
- ✅ **Mark Complete** - Toggle tasks between completed and active states
- ✅ **Delete Tasks** - Remove individual tasks with a delete button
- 🔍 **Filter Tasks** - View all, active, or completed tasks
- 💾 **Local Storage** - Tasks persist between browser sessions
- 🧹 **Clear Completed** - Remove all completed tasks at once
- 📊 **Task Counter** - Shows number of remaining active tasks
- 📅 **Current Date** - Displays today's date in a readable format
- 🎨 **Empty State** - Visual feedback when no tasks match the current filter

## Usage

### Adding a Task
1. Type your task in the input field
2. Click the "Add" button or press Enter
3. The task will appear in your list

### Managing Tasks
- **Complete a task**: Click the checkbox next to the task
- **Delete a task**: Click the × button on the right side of the task
- **Filter tasks**: Click "All", "Active", or "Completed" to filter your view
- **Clear completed**: Click "Clear completed" to remove all finished tasks

### Filtering Options
- **All**: Shows all tasks regardless of status
- **Active**: Shows only incomplete tasks
- **Completed**: Shows only finished tasks

## Technical Details

### Data Structure

Each todo item is stored as an object:
```javascript
{
    id: Date.now(),        // Unique timestamp ID
    text: "Task name",     // Task description
    completed: false       // Completion status
}
```

### Local Storage

Tasks are automatically saved to `localStorage` under the key `"todo"`. This ensures your tasks persist even after closing the browser.

### Key Functions

- `addToDo(text)` - Creates and adds a new task
- `toggleTodo(id)` - Toggles completion status
- `deleteToDo(id)` - Removes a task
- `filterTodos(filter)` - Returns filtered task array
- `renderToDos()` - Updates the DOM with current tasks
- `saveToDoItem()` - Saves tasks to localStorage
- `clearCompleted()` - Removes all completed tasks

## HTML Structure Required

The JavaScript expects the following HTML elements:

```html
<input id="text-input" />
<button id="add-task">Add</button>
<ul id="todos-list"></ul>
<span id="items-left"></span>
<button id="clear-completed">Clear completed</button>
<div class="empty-state hidden"></div>
<span id="date"></span>
<button class="filter" data-filter="all">All</button>
<button class="filter" data-filter="active">Active</button>
<button class="filter" data-filter="completed">Completed</button>
```

## Browser Compatibility

- Requires modern browser with ES6 support
- Uses `localStorage` API
- Uses Font Awesome for icons (`fas fa-times`)

## Setup

1. Include the JavaScript file in your HTML
2. Ensure all required HTML elements are present with correct IDs
3. Include Font Awesome for the delete icon
4. Add your CSS styling

## Future Enhancements

Potential features to add:
- Edit existing tasks
- Drag and drop reordering
- Task priorities or categories
- Due dates
- Multiple lists
- Dark mode toggle
- Export/import tasks

## License

This project is open source and available for personal and commercial use.