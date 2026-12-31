import type { RequestListener } from 'node:http';
import type { AddressInfo } from 'node:net';
import { api } from '../src/main.ts';
import { createServer } from 'node:http';

it('responds on /', async () => {
  const server = createServer(api as unknown as RequestListener).listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const { port } = server.address() as AddressInfo;
  try {
    const res = await fetch(`http://localhost:${port}/`);
    expect(await res.json()).toEqual({ message: 'Hello API' });
  } finally {
    server.close();
  }
});
