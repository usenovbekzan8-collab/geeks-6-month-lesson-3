import { useState } from "react";
import {
  Layout,
  Typography,
  Input,
  Button,
  List,
  Card,
  Checkbox,
  Space,
} from "antd";

const { Header, Content } = Layout;
const { Title } = Typography;

function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (!text.trim()) return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        title: text,
        completed: false,
      },
    ]);

    setText("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  return (
    <Layout className="app">
      <Header className="header">
        <Title level={1} className="title">
          My Todo List
        </Title>
      </Header>

      <Content className="content">
        <Card className="input-card">
          <Space.Compact className="todo-form">
            <Input
              size="large"
              placeholder="Добавить задачу..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />

            <Button
              size="large"
              type="primary"
              onClick={addTodo}
            >
              Добавить
            </Button>
          </Space.Compact>
        </Card>

        <List
          dataSource={todos}
          locale={{ emptyText: "Пока задач нет 😎" }}
          renderItem={(todo) => (
            <Card className="todo-card" key={todo.id}>
              <div className="todo-item">
                <Checkbox
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                >
                  <span
                    className={
                      todo.completed
                        ? "todo-text completed"
                        : "todo-text"
                    }
                  >
                    {todo.title}
                  </span>
                </Checkbox>

                <Button
                  danger
                  shape="round"
                  onClick={() => deleteTodo(todo.id)}
                >
                  Удалить
                </Button>
              </div>
            </Card>
          )}
        />
      </Content>
    </Layout>
  );
}

export default App