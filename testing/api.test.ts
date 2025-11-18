import axios from 'axios';
import https from 'https';

describe('API Endpoints', () => {
  const agent = new https.Agent({ rejectUnauthorized: false });
const config = { httpsAgent: agent } as any;  
  const endpoints = [
    'https://localhost/game/users',
    'https://localhost/blockchain/topWinners/10',

  ];
  
  endpoints.forEach((url) => {
    test(`${url} should return 200 and not null`, async () => {
      const response = await axios.get(url, config);
      expect(response.status).toBe(200);
      expect(response.data).not.toBeNull();
    });
  });
});

describe("Protected API Endpoints", () => {
  const agent = new https.Agent({ rejectUnauthorized: false });
  const config = { httpsAgent: agent };
  let jwtToken: string;

  test("POST /verify-2fa should return a JWT token", async () => {
    const response = await axios.post(
      "https://localhost/auth/verify-2fa",
      {
        email: "test@example.com",
        code: "123456", // our mocked valid code
      },
      config
    );

    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty("token");
    jwtToken = response.data.token;
  });

  test("POST /save-score should succeed with JWT", async () => {
    const response = await axios.post(
      "https://localhost/auth/save-score",
      {
        username: "player1",
        score: 100,
      },
      {
        ...config,
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      }
    );

    expect(response.status).toBe(200);
    expect(response.data).toEqual({ status: "success" });
  });
});