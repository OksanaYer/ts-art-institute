import { ArtworkSchema } from "../schemas/artwork";
import {z} from "zod";



const Api_Url = "https://api.artic.edu/api/v1/artworks?page=1&limit=8&fields=id,title,artist_title,image_id"


export async function fetchArtworks() {
  const response = await fetch(Api_Url);

  if (!response.ok) {
    throw new Error("Failed to fetch artworks");
  }

  const json = await response.json();
  const parced = z.array(ArtworkSchema).parse(json.data)
  return parced;
}