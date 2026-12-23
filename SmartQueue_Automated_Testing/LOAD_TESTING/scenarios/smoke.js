import 'dotenv/config';
import http from 'k6/http';
import { check } from 'k6';

export const options = {
  vus: 1,
  iterations: 5,
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<2000']
  }
};

export default function () {
  if (!__ENV.BASE_URL || __ENV.BASE_URL.includes('YOUR_')) {
    throw new Error('Configure a real authorized BASE_URL in .env');
  }

  const response = http.get(__ENV.BASE_URL, {
    tags: { scenario: 'smoke-health-check' }
  });

  check(response, {
    'endpoint responds with 2xx': (r) => r.status >= 200 && r.status < 300
  });
}
