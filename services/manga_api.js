//things look like this because of my api: https://api.mangadex.org/docs/03-manga/search/
// i have to use a cors proxy url, or else nothing would work

import axios from "https://cdn.skypack.dev/axios";

const corsProxyUrl = "https://corsproxy.io/?";
const baseUrl = "https://api.mangadex.org";
const topManga = [
  "801513ba-a712-498c-8f57-cae55b38cc92",
  "2725e983-81c3-4a62-8e97-5027c5996c2b",
  "d1a9fdeb-f713-407f-960c-8326b586e6fd",
  "a1c7c817-4e59-43b7-9365-09675a149a6f",
  "5d1fc77e-706a-4fc5-bea8-486c9be0145d",
  "d84b20c0-2502-4ed6-8a3a-65448e1acd46",
  "dd8a907a-3850-4f95-ba03-ba201a8399e3",
];

export async function searchMangaByName(title) {
  const response = await axios({
    method: "GET",
    url: `${corsProxyUrl}${baseUrl}/manga?`,
    params: {
      title: title,
      limit: 5,
    },
  });
  //axios makes it so that my response is already in JSON
  console.log(response.data.data);
  const mappedManga = await response.data.data.map((manga) => {
    const title =
      manga.attributes.title.en || Object.values(manga.attributes.title)[0];
    const coverData = manga.relationships.find(
      (relationship) => relationship.type === "cover_art"
    );
    const fileName = coverData.attributes.fileName;

    return {
      title: title,
      image: `https://uploads.mangadex.org/covers/${manga.id}/${fileName}`,
      id: `${manga.id}`,
    };
  });
  return mappedManga;
}

export async function searchMangaById(id) {
  const response = await axios({
    method: "GET",
    url: `${corsProxyUrl}${baseUrl}/manga?`,
    params: {
      "ids[]": id,
      "includes[]": "cover_art",
    },
  });
  console.log(response.data.data);
  //this is ai generated, i triedd getting images but it just doesnt work
  const mappedManga = await response.data.data.map((manga) => {
    const title =
      manga.attributes.title.en || Object.values(manga.attributes.title)[0];
    const coverData = manga.relationships.find(
      (relationship) => relationship.type === "cover_art"
    );
    const fileName = coverData.attributes.fileName;

    return {
      title: title,
      image: `https://uploads.mangadex.org/covers/${manga.id}/${fileName}`,
      id: `${manga.id}`,
      description: `${manga.attributes.description.en}`,
    };
  });

  return mappedManga;
}

export async function displayTopManga() {
  const response = await searchMangaById(topManga);

  const mappedManga = await response.map((manga) => {
    return {
      title: `${manga.title}`,
      image: `${manga.image}`,
      id: `${manga.id}`,
    };
  });

  return mappedManga; // This ensures mangaHome is an Array
}
