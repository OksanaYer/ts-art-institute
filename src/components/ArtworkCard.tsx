import type { z } from "zod";
import { ArtworkSchema } from "../schemas/artwork";

type Artwork = z.infer<typeof ArtworkSchema>;

type ArtworkCardProps = {
  art: Artwork;
};

export function ArtworkCard({ art }: ArtworkCardProps) {
  const imageUrl = art.image_id
    ? `https://www.artic.edu/iiif/2/${art.image_id}/full/400,/0/default.jpg`
    : null;

  return (
    <div
      style={{
        backgroundColor: "#ffffff", // КАРТОЧКА — белая
        borderRadius: "10px",
        padding: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.06)",
      }}
    >
      {imageUrl && (
        <img
          src={imageUrl}
          alt={art.title}
          style={{
            width: "100%",
            borderRadius: "8px",
            marginBottom: "12px",
          }}
        />
      )}

      <h3 style={{ color: "#3d2b56", fontWeight: "normal" }}>{art.title}</h3>

      <p style={{ color: "#3d2b56", opacity: 0.9 }}>
        {art.artist_title || "Unknown artist"}
      </p>

      <button
        style={{
          marginTop: "10px",
          padding: "8px 12px",
          backgroundColor: "#ffffff",
          color: "#3d2b56",
          border: "2px solid #3d2b56",
          borderRadius: "6px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        Add to User Gallery
      </button>
    </div>
  );
}