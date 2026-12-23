import http from 'k6/http';
import { check, sleep } from 'k6';

const baseUrl = __ENV.BASE_URL;
if (!baseUrl) {
  throw new Error('BASE_URL is required. Set SMARTQUEUE_STAGING_URL in GitHub Actions secrets.');
}

export const options = {
  stages: [
    { duration: '20s', target: 2 },
    { duration: '40s', target: 5 },
    { duration: '20s', target: 0 }
  ],
  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<2000']
  }
};

export default function () {
  const response = http.get(baseUrl, { redirects: 3 });
  check(response, {
    'endpoint responds with 2xx': r => r.status >= 200 && r.status < 300
  });
  sleep(1);
}
