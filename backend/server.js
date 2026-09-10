const http = require("http");

const PORT = 8080;
const ALLOWED_ORIGIN = "http://localhost:4200";
const MIN_DELAY_MS = 200;
const MAX_DELAY_MS = 1500;

// Each request randomly gets one of these fixed outcomes.
const OUTCOMES = [
  {
    status: 200,
    body: [
      {
        "account-number": "NL01BANK0123456789",
        balance: 1250.75,
        "custom-name": "Savings",
      },
      {
        "account-number": "NL02BANK0987654321",
        balance: 320.0,
        "custom-name": "Checking",
      },
    ],
  },
  {
    status: 200,
    body: [
      {
        "account-number": "NL03BANK0192837465",
        balance: 5000.5,
        "custom-name": "Vacation Fund",
      },
    ],
  },
  { status: 500, body: { status: "error", message: "Something went wrong" } },
];

function randomDelayMs() {
  return MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS);
}

function randomOutcome() {
  return OUTCOMES[Math.floor(Math.random() * OUTCOMES.length)];
}

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", ALLOWED_ORIGIN);
  res.setHeader("Content-Type", "application/json");

  if (req.url !== "/exp-api/accounts") {
    res.writeHead(404);
    res.end(JSON.stringify({ status: "error", message: "Not found" }));
    return;
  }

  const outcome = randomOutcome();
  setTimeout(() => {
    res.writeHead(outcome.status);
    res.end(JSON.stringify(outcome.body));
  }, randomDelayMs());
});

server.listen(PORT, () => {
  console.log(`Listening on http://localhost:${PORT}`);
});
