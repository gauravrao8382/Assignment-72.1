import TodoItem from "./TodoItem";

export default function TodoList({ todos, toggleTodo }) {
  return (
    <section className="mb-8">
      <h3 className="text-lg font-semibold mb-2">Things to do</h3>
      {todos.length === 0 && (
        <p className="text-slate-500 mb-3">No things to do</p>
      )}
      <ul>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} toggleTodo={toggleTodo} />
        ))}
      </ul>
    </section>
  );
}
