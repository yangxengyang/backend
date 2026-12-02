import { ValueTransformer } from 'typeorm';

export const bitBooleanTransformer: ValueTransformer = {
  to(value?: boolean): Buffer | undefined {
    if (value === undefined || value === null) {
      return undefined;
    }
    return Buffer.from([value ? 1 : 0]);
  },
  from(value: Buffer | number | boolean | null): boolean {
    if (Buffer.isBuffer(value)) {
      return value[0] === 1;
    }
    return Boolean(value);
  },
};
