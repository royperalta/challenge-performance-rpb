import http from 'k6/http';
import { check, sleep } from 'k6';
import { Options } from 'k6/options';

export const options: Options = {
  scenarios: {
    tps_50: {
      executor: 'constant-arrival-rate',
      rate: 50,
      timeUnit: '1s',
      duration: '1m',
      preAllocatedVUs: 100, // Aumentamos para tener margen
      maxVUs: 200,          // Permitimos que k6 use más si el servidor es lento
    },
    tps_100: {
      executor: 'constant-arrival-rate',
      rate: 100,
      timeUnit: '1s',
      duration: '1m',
      startTime: '1m',
      preAllocatedVUs: 200, // Aumentamos para cubrir los 100 TPS
      maxVUs: 400,
    },
  },
};

interface LoginResponse {
  token: string;
}

export default function () {
  const loginRes = http.post(
    'https://dummyjson.com/auth/login',
    JSON.stringify({
      username: 'emilys',
      password: 'emilyspass',
    }),
    { headers: { 'Content-Type': 'application/json' } }
  );

  // Manejo de error si el login falla (ej: por rate limit o servidor caído)
  if (loginRes.status !== 200) {
    console.error(`Login failed with status ${loginRes.status}: ${loginRes.body}`);
    return;
  }

  let token: string;
  try {
    const loginData = loginRes.json() as unknown as LoginResponse;
    token = loginData.token;
  } catch (e) {
    console.error(`Failed to parse login JSON: ${loginRes.body}`);
    return;
  }

  // En k6 puro, __VU e __ITER están disponibles globalmente.
  // @ts-ignore
  const vu = __VU;
  // @ts-ignore
  const iter = __ITER;

  const payload = JSON.stringify({
    title: `product-${vu}-${iter}`,
    price: Math.random() * 100,
  });

  const res = http.post(
    'https://dummyjson.com/products/add',
    payload,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    }
  );

  check(res, {
    'status is 200 or 201': (r) => r.status === 200 || r.status === 201,
  });

  sleep(1);
}


