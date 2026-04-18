import { Alert, Card, Modal, Select, Stack, Title } from "@mantine/core";
import { useEffect, useState } from "react";
import MovieForm from "../components/MovieForm";
import MovieList from "../components/MovieList";
import MovieSearchBar from "../components/MovieSearchBar";
import PaginationControls from "../components/PaginationControls";
import api from "../services/api";

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState("asc");
  const [status, setStatus] = useState("");
  const [genreFilter, setGenreFilter] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [totalPages, setTotalPages] = useState(1);

  const fetchGenres = async () => {
    const res = await api.get("/genres");
    setGenres(res.data);
  };

  const fetchMovies = async () => {
    try {
      const params = { page, limit, sortBy, order };
      if (search) params.search = search;
      if (status) params.status = status;
      if (genreFilter) params.genre = genreFilter;

      const res = await api.get("/movies", { params });
      setMovies(res.data.data || []);
      setTotalPages(res.data.totalPages || 1);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch movies");
    }
  };

  useEffect(() => {
    fetchGenres();
  }, []);

  useEffect(() => {
    fetchMovies();
  }, [page, limit, sortBy, order, status, genreFilter]);

  const createMovie = async (payload) => {
    if (!payload.title) {
      setError("Title is required");
      return;
    }
    if (Number(payload.releaseYear) <= 0 || Number.isNaN(Number(payload.releaseYear))) {
      setError("Release year must be a valid number");
      return;
    }
    if (Number(payload.rating) < 1 || Number(payload.rating) > 5) {
      setError("Rating must be between 1 and 5");
      return;
    }
    try {
      await api.post("/movies", payload);
      setError("");
      await fetchMovies();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create movie");
    }
  };

  const updateMovie = async (payload) => {
    if (!editing) return;
    try {
      await api.put(`/movies/${editing._id}`, payload);
      setEditing(null);
      setError("");
      await fetchMovies();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update movie");
    }
  };

  const deleteMovie = async (id) => {
    await api.delete(`/movies/${id}`);
    await fetchMovies();
  };

  const genreOptions = genres.map((g) => ({ value: g._id, label: g.name }));

  return (
    <Stack>
      <Title order={2}>🎥 Movies</Title>
      {error ? <Alert color="red">{error}</Alert> : null}

      <Card withBorder style={{ background: "#25262B", borderColor: "#373A40" }}>
        <MovieForm genres={genres} onSubmit={createMovie} submitLabel="Create Movie" />
      </Card>

      <MovieSearchBar
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        sortBy={sortBy}
        setSortBy={setSortBy}
        order={order}
        setOrder={setOrder}
        onApply={() => {
          setPage(1);
          fetchMovies();
        }}
      />

      <Select
        label="Filter by genre"
        placeholder="All genres"
        clearable
        data={genreOptions}
        value={genreFilter}
        onChange={(value) => {
          setGenreFilter(value || "");
          setPage(1);
        }}
      />

      <MovieList movies={movies} onEdit={setEditing} onDelete={deleteMovie} />

      <PaginationControls
        page={page}
        totalPages={totalPages}
        onPrev={() => setPage((p) => Math.max(1, p - 1))}
        onNext={() => setPage((p) => Math.min(totalPages, p + 1))}
      />

      <Modal opened={Boolean(editing)} onClose={() => setEditing(null)} title="Edit Movie" size="lg">
        {editing ? (
          <MovieForm
            key={editing._id}
            genres={genres}
            initialValue={editing}
            onSubmit={updateMovie}
            submitLabel="Update Movie"
          />
        ) : null}
      </Modal>
    </Stack>
  );
}
