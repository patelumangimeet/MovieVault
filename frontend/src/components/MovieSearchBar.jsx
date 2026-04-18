import { Button, Group, Select, TextInput } from "@mantine/core";

export default function MovieSearchBar({
  search,
  setSearch,
  status,
  setStatus,
  sortBy,
  setSortBy,
  order,
  setOrder,
  onApply,
}) {
  return (
    <Group align="end" wrap="wrap">
      <TextInput
        label="Search"
        placeholder="Search by title"
        value={search}
        onChange={(e) => setSearch(e.currentTarget.value)}
      />
      <Select
        label="Status"
        value={status}
        onChange={(value) => setStatus(value || "")}
        clearable
        data={[
          { value: "watchlist", label: "watchlist" },
          { value: "watched", label: "watched" },
        ]}
      />
      <Select
        label="Sort by"
        value={sortBy}
        onChange={(value) => setSortBy(value || "createdAt")}
        data={[
          { value: "title", label: "title" },
          { value: "releaseYear", label: "releaseYear" },
          { value: "rating", label: "rating" },
          { value: "createdAt", label: "createdAt" },
        ]}
      />
      <Select
        label="Order"
        value={order}
        onChange={(value) => setOrder(value || "asc")}
        data={[
          { value: "asc", label: "Ascending" },
          { value: "desc", label: "Descending" },
        ]}
      />
      <Button onClick={onApply} color="teal">Apply</Button>
    </Group>
  );
}
