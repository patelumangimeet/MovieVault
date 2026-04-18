import { Button, Card, Group, Text, Title } from "@mantine/core";

export default function GenreItem({ genre, onEdit, onDelete }) {
  return (
    <Card
      withBorder
      radius="md"
      p="md"
      style={{ background: "#25262B", borderColor: "#373A40" }}
    >
      <Group justify="space-between" align="start">
        <div>
          <Title order={5}>🎭 {genre.name}</Title>
          <Text size="sm" c="dimmed" mt={4}>
            {genre.description || "No description"}
          </Text>
        </div>
        <Group>
          <Button size="xs" variant="light" color="teal" onClick={() => onEdit(genre)}>
            Edit
          </Button>
          <Button size="xs" color="red" variant="light" onClick={() => onDelete(genre._id)}>
            Delete
          </Button>
        </Group>
      </Group>
    </Card>
  );
}
