import { Button, Group, NumberInput, Select, Stack, Textarea, TextInput } from "@mantine/core";
import { useEffect, useMemo, useState } from "react";

export default function MovieForm({ genres, onSubmit, initialValue, submitLabel = "Save" }) {
  const [title, setTitle] = useState(initialValue?.title || "");
  const [description, setDescription] = useState(initialValue?.description || "");
  const [releaseYear, setReleaseYear] = useState(initialValue?.releaseYear || "");
  const [status, setStatus] = useState(initialValue?.status || "watchlist");
  const [rating, setRating] = useState(initialValue?.rating || 1);
  const [genre, setGenre] = useState(initialValue?.genre?._id || initialValue?.genre || "");

  useEffect(() => {
    setTitle(initialValue?.title || "");
    setDescription(initialValue?.description || "");
    setReleaseYear(initialValue?.releaseYear || "");
    setStatus(initialValue?.status || "watchlist");
    setRating(initialValue?.rating || 1);
    setGenre(initialValue?.genre?._id || initialValue?.genre || "");
  }, [initialValue]);

  const genreOptions = useMemo(
    () => genres.map((g) => ({ value: g._id, label: g.name })),
    [genres]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit({ title, description, releaseYear, status, rating, genre });
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack>
        <TextInput label="Title" value={title} onChange={(e) => setTitle(e.currentTarget.value)} required />
        <Textarea
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.currentTarget.value)}
        />
        <NumberInput
          label="Release year"
          value={releaseYear}
          onChange={setReleaseYear}
          allowDecimal={false}
          required
        />
        <Select
          label="Status"
          data={[
            { value: "watchlist", label: "watchlist" },
            { value: "watched", label: "watched" },
          ]}
          value={status}
          onChange={(value) => setStatus(value || "watchlist")}
          required
        />
        <NumberInput
          label="Rating"
          min={1}
          max={5}
          value={rating}
          onChange={setRating}
          required
        />
        <Select
          label="Genre"
          data={genreOptions}
          value={genre}
          onChange={(value) => setGenre(value || "")}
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
