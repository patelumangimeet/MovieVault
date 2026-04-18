import { Stack } from "@mantine/core";
import GenreItem from "./GenreItem";

export default function GenreList({ genres, onEdit, onDelete }) {
  return (
    <Stack>
      {genres.map((genre) => (
        <GenreItem key={genre._id} genre={genre} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </Stack>
  );
}
