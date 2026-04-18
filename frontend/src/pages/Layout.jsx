import { AppShell, Button, Group, Text, Title } from "@mantine/core";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <AppShell
      padding="md"
      header={{ height: 70 }}
      styles={{
        main: {
          background: "linear-gradient(180deg, #1A1B1E 0%, #141517 100%)",
          minHeight: "100vh",
        },
        header: {
          background: "linear-gradient(90deg, #1A1B1E 0%, #25262B 50%, #1A1B1E 100%)",
          borderBottom: "2px solid #373A40",
        },
      }}
    >
      <AppShell.Header p="md">
        <Group justify="space-between" align="center">
          <Group gap="xs">
            <Text size="xl">🎬</Text>
            <Title order={4} c="teal">MovieVault</Title>
          </Group>
          <Group>
            <Button component={NavLink} to="/" variant="subtle" color="gray">
              Home
            </Button>
            <Button component={NavLink} to="/genres" variant="subtle" color="gray">
              Genres
            </Button>
            <Button component={NavLink} to="/movies" variant="subtle" color="gray">
              Movies
            </Button>
            <Button component={NavLink} to="/reviews" variant="subtle" color="gray">
              Reviews
            </Button>
            {!isAuthenticated ? (
              <>
                <Button component={Link} to="/login" variant="light" color="teal">
                  Login
                </Button>
                <Button component={Link} to="/register" color="teal">Register</Button>
              </>
            ) : (
              <Button color="red" onClick={logout}>
                Logout
              </Button>
            )}
          </Group>
        </Group>
      </AppShell.Header>
      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}
