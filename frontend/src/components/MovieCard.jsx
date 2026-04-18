import { Badge, Button, Card, Group, Stack, Text, Title } from "@mantine/core";

export default function MovieCard({ movie, onEdit, onDelete }) {
  return (
    <Card
      withBorder
      radius="md"
      p="md"
      style={{
        background: "linear-gradient(135deg, #25262B 0%, #2C2E33 100%)",
        borderColor: "#373A40",
      }}
    >
      <Stack gap="sm">
        <Group justify="space-between" align="start">
          <div>
            <Title order={4}>{movie.title}</Title>
            <Text size="sm" c="dimmed" mt={4}>
              {movie.description || "No description"}
            </Text>
          </div>
          <Badge
            variant="filled"
            color={movie.status === "watched" ? "green" : "orange"}
            size="lg"
          >
            {movie.status === "watched" ? "✓ Watched" : "📋 Watchlist"}
          </Badge>
        </Group>

        <Group gap="xs">
          <Badge color="blue" variant="light" size="md">
            📅 {movie.releaseYear}
          </Badge>
          <Badge color="teal" variant="light" size="md">
            ⭐ {movie.rating}/5
          </Badge>
          <Badge color="grape" variant="light" size="md">
            🎭 {movie.genre?.name || "Unknown"}
          </Badge>
        </Group>

        <Group justify="flex-end">
          <Button size="xs" variant="light" color="teal" onClick={() => onEdit(movie)}>
            Edit
          </Button>
          <Button size="xs" color="red" variant="light" onClick={() => onDelete(movie._id)}>
            Delete
          </Button>
        </Group>
      </Stack>
    </Card>
  );
}
