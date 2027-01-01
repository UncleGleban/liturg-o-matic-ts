import { shared } from '../../src/lib/shared.js';

describe('shared', () => {
  it('should work', () => {
    expect(shared()).toEqual('shared');
  });
});
