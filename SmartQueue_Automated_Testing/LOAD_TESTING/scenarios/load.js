import 'dotenv/config';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 2 },
    { duration: '1m', target: 5 },
    { duration: '30s', target: 0 }
  ],
  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<2000']
  }
};

export default function () {
  if (!__ENV.BASE_URL || __ENV.BASE_URL.includes('YOUR_')) {
    throw new Error('Configure a real authorized BASE_URL in .env');
  }
  const res = http.get(__ENV.BASE_URL);
  check(res, { 'HTTP status is 2xx': r => r.status >= 200 && r.status < 300 });
  sleep(1);
}
