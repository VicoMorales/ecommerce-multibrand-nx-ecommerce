import nx from '@nx/eslint-plugin';

export default [
  ...nx.configs['flat/base'],
  ...nx.configs['flat/typescript'],
  ...nx.configs['flat/javascript'],
  {
    ignores: ['**/dist', '**/out-tsc', '**/coverage', '**/.angular', '**/.nx'],
  },
  {
    files: ['**/*.ts', '**/*.js'],
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          allow: [],
          depConstraints: [
            {
              sourceTag: 'scope:shared',
              onlyDependOnLibsWithTags: ['scope:shared'],
            },
            {
              sourceTag: 'scope:mifarma',
              onlyDependOnLibsWithTags: ['scope:mifarma', 'scope:shared'],
            },
            {
              sourceTag: 'scope:inkafarma',
              onlyDependOnLibsWithTags: ['scope:inkafarma', 'scope:shared'],
            },
            {
              sourceTag: 'scope:mia',
              onlyDependOnLibsWithTags: ['scope:mia', 'scope:shared'],
            },
            {
              sourceTag: 'scope:max',
              onlyDependOnLibsWithTags: ['scope:max', 'scope:shared'],
            },
          ],
        },
      ],
    },
  },
];

