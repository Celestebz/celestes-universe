import { describe, expect, it } from 'vitest';
import { layoutProjects } from './layoutProjects';

describe('layoutProjects', () => {
  it('creates deterministic unique orbit slots for every project', () => {
    const input = [{ id: 'a' }, { id: 'b' }] as never;
    const slots = layoutProjects(input);
    expect(slots).toHaveLength(2);
    expect(slots[0].position).not.toEqual(slots[1].position);
    expect(layoutProjects([{ id: 'a' }] as never)[0]).toEqual(layoutProjects([{ id: 'a' }] as never)[0]);
  });
});
