import { Stack } from "@mantine/core";
import ReviewItem from "./ReviewItem";

export default function ReviewList({ reviews, onEdit, onDelete }) {
  return (
    <Stack>
      {reviews.map((review) => (
        <ReviewItem key={review._id} review={review} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </Stack>
  );
}
