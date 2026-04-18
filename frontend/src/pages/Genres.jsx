import { Alert, Card, Modal, Stack, TextInput, Title } from "@mantine/core";
import { useEffect, useState } from "react";
import GenreForm from "../components/GenreForm";
import GenreList from "../components/GenreList";
import api from "../services/api";

export default function Genres() {
  const [genres, setGenres] = useState([]);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  const fetchGenres = async () => {
    try {
      const res = await api.get("/genres", { params: search ? { search } : {} });
      setGenres(res.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch genres");
    }
  };

  useEffect(() => {
    fetchGenres();
  }, [search]);

  const createGenre = async (payload) => {
    if (!payload.name) {
      setError("Genre name is required");
      return;
    }
    await api.post("/genres", payload);
    await fetchGenres();
  };

  const updateGenre = async (payload) => {
    if (!editing) return;
    await api.put(`/genres/${editing._id}`, payload);
    setEditing(null);
    await fetchGenres();
  };

  const deleteGenre = async (id) => {
    await api.delete(`/genres/${id}`);
    await fetchGenres();
  };

  return (
    <Stack>
      <Title order={2}>🎭 Genres</Title>
      {error ? <Alert color="red">{error}</Alert> : null}
      <Card withBorder style={{ background: "#25262B", borderColor: "#373A40" }}>
        <GenreForm onSubmit={createGenre} submitLabel="Create Genre" />
      </Card>
      <TextInput
        label="Search genres"
        placeholder="action"
        value={search}
        onChange={(e) => setSearch(e.currentTarget.value)}
      />
      <GenreList genres={genres} onEdit={setEditing} onDelete={deleteGenre} />

      <Modal opened={Boolean(editing)} onClose={() => setEditing(null)} title="Edit Genre">
        {editing ? <GenreForm key={editing._id} initialValue={editing} onSubmit={updateGenre} submitLabel="Update Genre" /> : null}
      </Modal>
    </Stack>
  );
}
