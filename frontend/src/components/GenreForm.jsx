import { Button, Group, Stack, TextInput } from "@mantine/core";
import { useEffect, useState } from "react";

export default function GenreForm({ onSubmit, initialValue, submitLabel = "Save" }) {
  const [name, setName] = useState(initialValue?.name || "");
  const [description, setDescription] = useState(initialValue?.description || "");

  useEffect(() => {
    setName(initialValue?.name || "");
    setDescription(initialValue?.description || "");
  }, [initialValue]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit({ name, description });
    if (!initialValue) {
      setName("");
      setDescription("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack>
        <TextInput
          label="Genre name"
          value={name}
          onChange={(e) => setName(e.currentTarget.value)}
          required
        />
        <TextInput
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.currentTarget.value)}
        />
        <Group justify="flex-end">
          <Button type="submit" color="teal">{submitLabel}</Button>
        </Group>
      </Stack>
    </form>
  );
}
