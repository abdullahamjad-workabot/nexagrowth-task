const express = require("express");
const axios = require("axios");
require("dotenv").config();

const app = express();

app.use(express.json());

const API_TOKEN = process.env.API_KEY;

const headers = {
  Authorization: `Bearer ${API_TOKEN}`,
  "Content-Type": "application/json",
};

const BASE_URL = "https://api.hubapi.com";

app.get("/contacts", async (req, res) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/crm/v3/objects/contacts`,
      { headers }
    );

    res.status(200).json({
      success: true,
      total: response.data.results.length,
      contacts: response.data.results,
    });

  } catch (error) {
    res.status(error.response?.status || 500).json({
      success: false,
      message: error.response?.data || error.message,
    });
  }
});

app.get("/deals", async (req, res) => {
  const response = await axios.get(
    `${BASE_URL}/crm/v3/objects/deals`,
    { headers }
  );

  res.json(response.data);
});

app.get("/notes", async (req, res) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/crm/objects/2026-03/0-46`,
      {
        headers,
        params: {
          limit: 100,
          properties: "hs_note_body,hs_createdate,hs_lastmodifieddate"
        },
      }
    );

    res.json({
      success: true,
      data: response.data.results,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.response?.data || error.message,
    });
  }
});

app.listen(3000, () => {
  console.log("Listening on http://localhost:3000");
});