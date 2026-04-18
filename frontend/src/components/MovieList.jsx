import { Stack } from "@mantine/core";
import MovieCard from "./MovieCard";

export default function MovieList({ movies, onEdit, onDelete }) {
  return (
    <Stack>
      {movies.map((movie) => (
        <MovieCard key={movie._id} movie={movie} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </Stack>
  );
}
