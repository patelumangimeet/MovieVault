import { Button, Group, NumberInput, Select, Stack, Textarea } from "@mantine/core";
import { useEffect, useMemo, useState } from "react";

export default function ReviewForm({ movies, onSubmit, initialValue, submitLabel = "Save" }) {
  const [content, setContent] = useState(initialValue?.content || "");
  const [score, setScore] = useState(initialValue?.score || 1);
  const [movie, setMovie] = useState(initialValue?.movie?._id || initialValue?.movie || "");

  useEffect(() => {
    setContent(initialValue?.content || "");
    setScore(initialValue?.score || 1);
    setMovie(initialValue?.movie?._id || initialValue?.movie || "");
  }, [initialValue]);

  const options = useMemo(
    () => movies.map((m) => ({ value: m._id, label: m.title })),
    [movies]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit({ content, score, movie });
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack>
        <Textarea
          label="Content"
          value={content}
          onChange={(e) => setContent(e.currentTarget.value)}
          required
        />
        <NumberInput
          label="Score"
          min={1}
          max={5}
          value={score}
          onChange={setScore}
          required
        />
        <Select
          label="Movie"
          data={options}
          value={movie}
          onChange={(value) => setMovie(value || "")}
          searchable
          required
        />
        <Group justify="flex-end">
          <Button type="submit" color="teal">{submitLabel}</Button>
        </Group>
      </Stack>
    </form>
  );
}
