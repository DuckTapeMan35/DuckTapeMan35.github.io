export interface CvLink {
  label: string;
  href: string;
}

export interface CvRole {
  title: string;
  org: string;
  orgHref?: string;
  period: string;
  location?: string;
  summary?: string;
  points: string[];
  tags?: string[];
}

export interface CvProject {
  name: string;
  href: string;
  summary: string;
  points?: string[];
  tags?: string[];
}

export interface CvSkillGroup {
  label: string;
  items: string[];
}

export interface Cv {
  name: string;
  headline: string;
  location: string;
  updated: string;
  links: CvLink[];
  profile: string[];
  experience: CvRole[];
  projects: CvProject[];
  skills: CvSkillGroup[];
  education: CvRole[];
}

export const cv: Cv = {
  name: 'Luís Nogueira',
  headline: 'Systems programmer',
  location: 'Porto, Portugal',
  updated: '2026-12-16',
  links: [
    { label: 'email', href: 'luis.tomas.nogueira@gmail.com' },
    { label: 'github', href: 'https://github.com/DuckTapeMan35' },
    { label: 'duckwm', href: 'https://github.com/DuckTapeMan35/duckwm' },
  ],
  profile: [
    'Computer Science student and systems programmer. I build flexible, extensible and maintainable systems that ensure data integrity via structure. I am looking for real world opportunities to build experience and apply these skills.',
    'Looking for an internship or junior systems-programming role where I can work on low-level software, window management or language tooling.',
  ],

  experience: [],

  projects: [
    {
      name: 'duckwm',
      href: 'https://github.com/DuckTapeMan35/duckwm',
      summary:
        'A graph-based tiling window manager for X11 and Wayland, configured in Lua.',
      points: [
        'Represent window layouts as dependency graphs and solved window geometry with a constraint solver.',
        'Implemented pluggable X11 and Wayland (river) backends in Zig.',
        'Exposed layout behaviour through a Lua (and protobuf socket) arranger API with grid and split primitives.',
      ],
      tags: ['Zig', 'Lua', 'X11', 'Wayland'],
    },
    {
      name: 'wayluck',
      href: 'https://github.com/DuckTapeMan35/wayluck',
      summary:
        'A Wayland compositor that does not own the state of position and size of windows or their logical relationships.',
      points: [
        'Keeps window geometry and logical relationships out of the compositor, leaving that state to other software.',
        'Separation of concerns allows for easier support of legacy apps by implementing parts of the X11 protocol',
      ],
      tags: ['Rust', 'Wayland'],
    },
    {
      name: 'quill',
      href: 'https://github.com/DuckTapeMan35/quill',
      summary:
        'An effects-based programming language with transactional operations.',
      points: [
        'An effects system alongside atomicity allows for a more extensive and simpler borrow checker implementation for memory safety and general program integrity',
      ],
      tags: ['Zig'],
    },
  ],

  skills: [
    { label: 'Systems', items: ['Wayland', 'X11', 'Linux'] },
    { label: 'Databases', items: ['PostgreSQL', 'TortoiseORM'] },
    { label: 'Software design', items: ['programming languages', 'display protocols'] },
  ],

  education: [
    {
      title: 'BSc Computer Science (in progress)',
      org: 'Faculdade de Ciências da Universidade do Porto',
      period: '2024 — expected 2028',
      location: 'City, Country',
      points: [],
    },
  ],
};
