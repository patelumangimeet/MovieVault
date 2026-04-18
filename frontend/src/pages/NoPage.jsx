import { Card, Stack, Text, Title } from "@mantine/core";

export default function NoPage() {
  return (
    <Card
      withBorder
      maw={420}
      mx="auto"
      mt="xl"
      p="xl"
      radius="md"
      style={{ background: "#25262B", borderColor: "#373A40", textAlign: "center" }}
    >
      <Stack>
        <Text size="50px">🎬</Text>
        <Title order={2}>404</Title>
        <Text c="dimmed">This page doesn't exist. Try navigating back to the home page.</Text>
      </Stack>
    </Card>
  );
}
