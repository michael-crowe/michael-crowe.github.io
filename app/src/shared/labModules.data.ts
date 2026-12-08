import { IconDefinition, faUser, faShieldHalved, faServer, faFolderOpen, faSpaceShuttle } from "@fortawesome/free-solid-svg-icons";

export interface LabModule {
  id: string;
  img: string;
  title: string;
  icon: IconDefinition;
  description: string;
  tech: string[];
  status: string;
}

export const labModules: LabModule[] = [
  {
    id: '1',
    img: 'About Image',
    icon: faUser,
    title: 'About',
    description: 'Details about myself and what MicroLabs is to me.',
    tech: ['Angular', 'Node JS', 'SASS'],
    status: 'In Progress'
  },
  {
    id: '2',
    img: 'Mod 2 Image',
    title: 'CyberSecurity Stuff',
    icon: faShieldHalved,
    description: 'Cyber Tools and Info',
    tech: ['HTML', 'CSS', 'Javascript'],
    status: 'Not Started'
  },
  {
    id: '3',
    img: 'Mod 3 Image',
    title: 'SYSTEM STATUS',
    icon: faServer,
    description: 'This will show cool status stuff about my website!',
    tech: ['React', 'SCSS', 'Python'],
    status: 'Not Started'
  },
  {
    id: '4',
    img: 'Mod 4 Image',
    title: 'Projects',
    icon: faFolderOpen,
    description: 'A list of Projects that I have worked, working or hoping to work on!',
    tech: ['Canvas', 'CSS', 'Javascript'],
    status: 'Not Started'
  },
  {
    id: '5',
    img: 'Mod 5 Image',
    title: 'STFC Tracker',
    icon: faSpaceShuttle,
    description: 'Officer, building and other cool stuff to track on StarTrek Fleet Command',
    tech: ['Python', 'SOAR', 'Connectors'],
    status: 'Not Started'
  },
];