import { Button, Card, Container, Group, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <Stack gap="xl">
      {/* Hero section */}
      <Card
        p="xl"
        radius="md"
        style={{
          background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
          border: "1px solid #373A40",
          textAlign: "center",
        }}
      >
        <Stack align="center" gap="md" py="xl">
          <Text size="60px">🎬</Text>
          <Title order={1} c="teal">MovieVault</Title>
          <Text size="lg" c="dimmed" maw={500}>
            Your personal movie tracker. Organise genres, track your watchlist,
            rate films and write reviews — all in one place.
          </Text>
          {!isAuthenticated ? (
            <Group mt="md">
              <Button component={Link} to="/register" size="md" color="teal">
                Get Started
              </Button>
              <Button component={Link} to="/login" size="md" variant="light" color="teal">
                Login
              </Button>
            </Group>
          ) : (
            <Button component={Link} to="/movies" size="md" color="teal" mt="md">
              Browse Movies
            </Button>
          )}
        </Stack>
      </Card>

      {/* Feature cards */}
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
        <Card
          withBorder
          radius="md"
          p="lg"
          style={{ background: "#25262B", borderColor: "#373A40" }}
        >
          <Text size="30px" mb="xs">🎭</Text>
          <Title order={4} mb="xs">Genres</Title>
          <Text size="sm" c="dimmed">
            Create and manage movie genres to keep your collection organised.
          </Text>
        </Card>

        <Card
          withBorder
          radius="md"
          p="lg"
          style={{ background: "#25262B", borderColor: "#373A40" }}
        >
          <Text size="30px" mb="xs">🎥</Text>
          <Title order={4} mb="xs">Movies</Title>
          <Text size="sm" c="dimmed">
            Add movies, set watchlist or watched status, and rate them 1 to 5.
          </Text>
        </Card>

        <Card
          withBorder
          radius="md"
          p="lg"
          style={{ background: "#25262B", borderColor: "#373A40" }}
        >
          <Text size="30px" mb="xs">⭐</Text>
          <Title order={4} mb="xs">Reviews</Title>
          <Text size="sm" c="dimmed">
            Write reviews and score movies to remember what you thought.
          </Text>
        </Card>
      </SimpleGrid>
    </Stack>
  );
}
