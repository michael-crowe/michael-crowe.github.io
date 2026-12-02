export interface LabModule {
  id: string;
  title: string;
  description: string;
  tech: string[];
}

export const labModules: LabModule[] = [
  {
    id: '1',
    title: 'Title 1',
    description: 'Description 1',
    tech: ['Angular', 'Node JS', 'SASS'],
  },
  {
    id: '2',
    title: 'Title 2',
    description: 'Description 2',
    tech: ['HTML', 'CSS', 'Javascript'],
  },
  {
    id: '3',
    title: 'Title 3',
    description: 'Description 3',
    tech: ['React', 'SCSS', 'Python'],
  },
  {
    id: '4',
    title: 'Title 4',
    description: 'Description 4',
    tech: ['Canvas', 'CSS', 'Javascript'],
  },
  {
    id: '5',
    title: 'Title 5',
    description: 'Description 5',
    tech: ['Python', 'SOAR', 'Connectors'],
  },
];