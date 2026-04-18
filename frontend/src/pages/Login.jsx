import { Alert, Button, Card, PasswordInput, Stack, Text, TextInput, Title } from "@mantine/core";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!username || !password) {
        setError("Username and password are required");
        return;
      }
      await login(username, password);
      navigate("/movies");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <Card
      withBorder
      maw={420}
      mx="auto"
      mt="xl"
      p="xl"
      radius="md"
      style={{ background: "#25262B", borderColor: "#373A40" }}
    >
      <form onSubmit={handleSubmit}>
        <Stack>
          <Title order={3} ta="center">🎬 Login</Title>
          <Text size="sm" c="dimmed" ta="center">
            Sign in to manage your movie collection
          </Text>
          {error ? <Alert color="red">{error}</Alert> : null}
          <TextInput
            label="Username"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.currentTarget.value)}
            required
          />
          <PasswordInput
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.currentTarget.value)}
            required
          />
          <Button type="submit" color="teal" fullWidth>Login</Button>
          <Text size="sm" ta="center" c="dimmed">
            Don't have an account?{" "}
            <Text component={Link} to="/register" c="teal" inherit>
              Register here
            </Text>
          </Text>
        </Stack>
      </form>
    </Card>
  );
}
