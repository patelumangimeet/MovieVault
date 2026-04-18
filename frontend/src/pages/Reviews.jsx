import { Alert, Card, Modal, Stack, Title } from "@mantine/core";
import { useEffect, useState } from "react";
import ReviewForm from "../components/ReviewForm";
import ReviewList from "../components/ReviewList";
import api from "../services/api";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [movies, setMovies] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      const [reviewsRes, moviesRes] = await Promise.all([api.get("/reviews"), api.get("/movies")]);
      setReviews(reviewsRes.data);
      setMovies(moviesRes.data.data || []);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch reviews");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const createReview = async (payload) => {
    if (!payload.content) {
      setError("Content is required");
      return;
    }
    if (Number(payload.score) < 1 || Number(payload.score) > 5) {
      setError("Score must be between 1 and 5");
      return;
    }
    await api.post("/reviews", payload);
    await fetchData();
  };

  const updateReview = async (payload) => {
    if (!editing) return;
    await api.put(`/reviews/${editing._id}`, payload);
    setEditing(null);
    await fetchData();
  };

  const deleteReview = async (id) => {
    await api.delete(`/reviews/${id}`);
    await fetchData();
  };

  return (
    <Stack>
      <Title order={2}>⭐ Reviews</Title>
      {error ? <Alert color="red">{error}</Alert> : null}

      <Card withBorder style={{ background: "#25262B", borderColor: "#373A40" }}>
        <ReviewForm movies={movies} onSubmit={createReview} submitLabel="Create Review" />
      </Card>

      <ReviewList reviews={reviews} onEdit={setEditing} onDelete={deleteReview} />

      <Modal opened={Boolean(editing)} onClose={() => setEditing(null)} title="Edit Review">
        {editing ? (
          <ReviewForm key={editing._id} movies={movies} initialValue={editing} onSubmit={updateReview} submitLabel="Update Review" />
        ) : null}
      </Modal>
    </Stack>
  );
}
