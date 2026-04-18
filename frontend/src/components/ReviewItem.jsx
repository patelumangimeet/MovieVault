import { Badge, Button, Card, Group, Stack, Text, Title } from "@mantine/core";

export default function ReviewItem({ review, onEdit, onDelete }) {
  return (
    <Card
      withBorder
      radius="md"
      p="md"
      style={{ background: "#25262B", borderColor: "#373A40" }}
    >
      <Stack gap="sm">
        <Group justify="space-between" align="start">
          <Title order={5}>🎥 {review.movie?.title || "Movie"}</Title>
          <Badge color="teal" variant="filled" size="lg">
            ⭐ {review.score}/5
          </Badge>
        </Group>
        <Text size="sm">{review.content}</Text>
        <Group justify="flex-end">
          <Button size="xs" variant="light" color="teal" onClick={() => onEdit(review)}>
            Edit
          </Button>
          <Button size="xs" color="red" variant="light" onClick={() => onDelete(review._id)}>
            Delete
          </Button>
        </Group>
      </Stack>
    </Card>
  );
}
