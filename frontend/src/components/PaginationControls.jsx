import { Button, Group, Text } from "@mantine/core";

export default function PaginationControls({ page, totalPages, onPrev, onNext }) {
  return (
    <Group justify="space-between">
      <Button variant="light" color="teal" onClick={onPrev} disabled={page <= 1}>
        Previous
      </Button>
      <Text>
        Page {page} of {totalPages}
      </Text>
      <Button variant="light" color="teal" onClick={onNext} disabled={page >= totalPages}>
        Next
      </Button>
    </Group>
  );
}
