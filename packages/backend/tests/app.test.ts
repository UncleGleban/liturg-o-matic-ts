import type { AddressInfo } from 'node:net';
import { app } from '../src/app.ts';

it('responds on /', async () => {
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const { port } = server.address() as AddressInfo;
  try {
    const res = await fetch(`http://localhost:${port}/`);
    expect(await res.json()).toEqual({ message: 'Hello API' });
  } finally {
    server.close();
  }
});
