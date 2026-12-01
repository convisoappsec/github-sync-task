// File: src/tests/actionMetadata.test.ts
import { readFileSync } from 'fs';
import { join } from 'path';
import { describe, expect, it } from 'vitest';

const actionYml = readFileSync(join(__dirname, '..', '..', 'action.yml'), 'utf8');

describe('action.yml', () => {
    // The runner evaluates `${{ }}` anywhere in action.yml while loading it, descriptions
    // included, and `secrets` is not available there: a documentation example such as
    // `${{ secrets.CONVISO_API_KEY }}` fails the step before the action runs. CI never loads
    // the action through a runner, so this is the only check that catches it.
    it('contains no workflow expression', () => {
        expect(actionYml).not.toContain('${{');
    });
});
