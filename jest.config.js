/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/__tests__'], 
  collectCoverage: true,
  coverageDirectory: 'coverage',
  collectCoverageFrom: [
    'type/**/*.ts',      
    'app.ts',            
    '!**/*.d.ts',        
    '!**/__tests__/**',  
  ],
  testMatch: ['**/__tests__/**/*.test.ts'],
  moduleFileExtensions: ['ts', 'js', 'json', 'node'],
  modulePaths: ['<rootDir>'],
  verbose: true,
};
