import { useState } from "react";
import styled, {
  ThemeProvider,
  createGlobalStyle,
} from "styled-components";

const lightTheme = {
  background: "#f5f5f5",
  card: "#ffffff",
  text: "#222",
  primary: "#4f46e5",
};

const darkTheme = {
  background: "#1e1e1e",
  card: "#2d2d2d",
  text: "#ffffff",
  primary: "#6366f1",
};

const GlobalStyle = createGlobalStyle`
  *{
    margin:0;
    padding:0;
    box-sizing:border-box;
  }

  body{
    font-family: Arial, sans-serif;
    background:${({ theme }) => theme.background};
    color:${({ theme }) => theme.text};
    transition:0.3s;
  }
`;

const Container = styled.div`
  max-width: 700px;
  margin: 40px auto;
  padding: 20px;
`;

const Header = styled.div`
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-bottom:20px;
`;

const Title = styled.h1`
  font-size: 28px;
`;

const Button = styled.button`
  border:none;
  padding:10px 15px;
  border-radius:8px;
  background:${({ theme }) => theme.primary};
  color:white;
  cursor:pointer;
`;

const Form = styled.form`
  display:flex;
  gap:10px;
  margin-bottom:20px;
`;

const Input = styled.input`
  flex:1;
  padding:10px;
  border:1px solid #ccc;
  border-radius:8px;
`;

const Filters = styled.div`
  display:flex;
  gap:10px;
  margin-bottom:20px;
`;

const TaskCard = styled.div`
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:15px;
  margin-top:10px;
  border-radius:8px;
  background:${({ theme }) => theme.card};
`;

const TaskText = styled.span`
  text-decoration:${props =>
    props.done ? "line-through" : "none"};
  opacity:${props => (props.done ? 0.6 : 1)};
`;

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("todas");
  const [darkMode, setDarkMode] = useState(false);

  const addTask = (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text,
        done: false,
      },
    ]);

    setText("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  };

  const removeTask = (id) => {
    setTasks(
      tasks.filter(task => task.id !== id)
    );
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "ativas") return !task.done;
    if (filter === "concluidas") return task.done;
    return true;
  });

  return (
    <ThemeProvider
      theme={darkMode ? darkTheme : lightTheme}
    >
      <GlobalStyle />

      <Container>
        <Header>
          <Title>Lista de Tarefas</Title>

          <Button
            onClick={() =>
              setDarkMode(!darkMode)
            }
          >
            {darkMode
              ? "☀️ Tema Claro"
              : "🌙 Tema Escuro"}
          </Button>
        </Header>

        <Form onSubmit={addTask}>
          <Input
            type="text"
            placeholder="Digite uma tarefa"
            value={text}
            onChange={(e) =>
              setText(e.target.value)
            }
          />

          <Button type="submit">
            Adicionar
          </Button>
        </Form>

        <Filters>
          <Button
            onClick={() =>
              setFilter("todas")
            }
          >
            Todas
          </Button>

          <Button
            onClick={() =>
              setFilter("ativas")
            }
          >
            Ativas
          </Button>

          <Button
            onClick={() =>
              setFilter("concluidas")
            }
          >
            Concluídas
          </Button>
        </Filters>

        {filteredTasks.map(task => (
          <TaskCard key={task.id}>
            <TaskText done={task.done}>
              {task.text}
            </TaskText>

            <div>
              <Button
                onClick={() =>
                  toggleTask(task.id)
                }
              >
                ✔
              </Button>

              <Button
                style={{
                  marginLeft: "10px",
                }}
                onClick={() =>
                  removeTask(task.id)
                }
              >
                ❌
              </Button>
            </div>
          </TaskCard>
        ))}
      </Container>
    </ThemeProvider>
  );
}

export default App;