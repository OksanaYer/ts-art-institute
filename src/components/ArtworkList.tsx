import { useEffect, useState } from "react";
import { fetchArtworks } from "../api/fetchArts";
import type { z } from "zod";
import { ArtworkSchema } from "../schemas/artwork";
import { ArtworkCard } from "./ArtworkCard";

type Artwork = z.infer<typeof ArtworkSchema>;

export function ArtworkList() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const result = await fetchArtworks();
        setArtworks(result);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "20px",
        padding: "24px",
      }}
    >
      {artworks.map((art) => (
        <ArtworkCard key={art.id} art={art} />
      ))}
    </div>
  );
}