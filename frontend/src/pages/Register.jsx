import { Alert, Button, Card, PasswordInput, Stack, Text, TextInput, Title } from "@mantine/core";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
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
      await register(username, password);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Register failed");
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
          <Title order={3} ta="center">🎬 Register</Title>
          <Text size="sm" c="dimmed" ta="center">
            Create an account to start tracking movies
          </Text>
          {error ? <Alert color="red">{error}</Alert> : null}
          <TextInput
            label="Username"
            placeholder="Choose a username"
            value={username}
            onChange={(e) => setUsername(e.currentTarget.value)}
            required
          />
          <PasswordInput
            label="Password"
            placeholder="Choose a password"
            value={password}
            onChange={(e) => setPassword(e.currentTarget.value)}
            required
          />
          <Button type="submit" color="teal" fullWidth>Register</Button>
          <Text size="sm" ta="center" c="dimmed">
            Already have an account?{" "}
            <Text component={Link} to="/login" c="teal" inherit>
              Login here
            </Text>
          </Text>
        </Stack>
      </form>
    </Card>
  );
}
