//things look like this because of my api: https://api.mangadex.org/docs/03-manga/search/
// i have to use a cors proxy url, or else nothing would work

import axios from "https://cdn.skypack.dev/axios";

const corsProxyUrl = "https://corsproxy.io/?";
const baseUrl = "https://api.mangadex.org";

export async function searchManga(title) {
  const response = await axios({
    method: "GET",
    url: `${corsProxyUrl}${baseUrl}/manga?`,
    params: {
      title: title,
    },
  });
  //axios makes it so that my response is already in JSON
  console.log(response.data.data);
  return response.data.data;
}
export async function displayHome() {
  const response = await axios({
    method: "GET",
    url: `${corsProxyUrl}${baseUrl}/manga?`,
    params: {
      "ids[]": [
        "801513ba-a712-498c-8f57-cae55b38cc92",
        "2725e983-81c3-4a62-8e97-5027c5996c2b",
        "d1a9fdeb-f713-407f-960c-8326b586e6fd",
        "a1c7c817-4e59-43b7-9365-09675a149a6f",
        "5d1fc77e-706a-4fc5-bea8-486c9be0145d",
        "d84b20c0-2502-4ed6-8a3a-65448e1acd46",
        "dd8a907a-3850-4f95-ba03-ba201a8399e3",
      ],
    },
  });
  console.log(response.data.data);
  return response.data.data;
}
displayHome();
