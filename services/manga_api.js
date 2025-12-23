const axios = import("axios");

const creds = {
  grant_type: "password",
  username: "patrick_orange",
  password: "duckduckgoose",
  client_id: "personal-client-ef306a33-46c4-44df-b69f-96db842243e2-deae5da1",
  client_secret: "aAJZnMwMnwC4DJYtt88Ueo08XTvvUhOC",
};

const resp = await axios({
  method: "POST",
  url: `https://auth.mangadex.org/realms/mangadex/protocol/openid-connect/token`,
  data: creds,
});

const { access_token, refresh_token } = resp.data;
console.log(access_token, refresh_token);
