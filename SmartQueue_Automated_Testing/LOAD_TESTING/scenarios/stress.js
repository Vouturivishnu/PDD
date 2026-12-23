import 'dotenv/config';
import http from 'k6/http';
import { check, sleep } from 'k6';

// Conservative starter profile. Increase only with explicit authorization
// and after checking the staging environment's capacity.
export const options = {
  stages: [
    { duration: '30s', target: 2 },
    { duration: '30s', target: 5 },
    { duration: '30s', target: 8 },
    { duration: '30s', target: 0 }
  ],
  thresholds: {
    http_req_failed: ['rate<0.10']
  }
};

export default function () {
  if (!__ENV.BASE_URL || __ENV.BASE_URL.includes('YOUR_')) {
    throw new Error('Configure a real authorized BASE_URL in .env');
  }
  const res = http.get(__ENV.BASE_URL);
  check(res, { 'request returned a response': r => r.status > 0 });
  sleep(1);
}
