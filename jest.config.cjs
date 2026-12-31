/** CI runs the unit tests in server/__tests__/unit. */
module.exports = {
  testEnvironment: 'node',
  testMatch: ['<rootDir>/server/__tests__/unit/**/*.test.ts'],
  transform: {
    '^.+\\.ts$': ['ts-jest', { diagnostics: false, tsconfig: { module: 'commonjs', esModuleInterop: true, target: 'es2022' } }],
  },
  moduleNameMapper: { '^@shared/(.*)$': '<rootDir>/shared/$1' },
};
