📝 React Task Tracker (Advanced)
A feature-rich Task Management application built with React.js, featuring global state management, persistent storage, and a responsive design.

🚀 Key Features
Global State Management: Powered by React Context API for seamless data sharing between the Home and Stats pages.

Persistent Storage: Both the task list and Dark Mode preference are saved to localStorage, so your data survives a page refresh.

Dynamic Statistics: A dedicated Stats page that calculates total, completed, and remaining tasks in real-time using React Router.

Dark Mode: A fully functional theme toggle that updates the UI instantly using CSS variables and React state.

Full CRUD Logic: Users can add tasks (with validation), toggle completion status, and delete tasks with instant UI updates.

📁 File Structure
Following the MVC-inspired structure for React:

src/components/: Modular UI pieces (Header, TaskInput, TaskItem, TaskList).

src/pages/: Main views (Home for task management, Stats for analytics).

src/store/: taskContext.jsx for global state logic.

src/styles/: Global CSS handling light/dark themes.

🛠️ Built With
React 18 (Functional Components & Hooks)

React Router Dom (Navigation)

Context API (State Management)

CSS3 (Custom properties for Dark Mode)

Vite (Build Tool)

⚙️ Local Setup
Clone the repository:

Bash

git clone https://github.com/emanabd1/react-task-tracker.git
Install dependencies:

Bash

npm install
Run in Development Mode:

Bash

npm run dev
