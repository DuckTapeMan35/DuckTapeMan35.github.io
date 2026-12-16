export type ProjectTone = 'host' | 'repo' | 'accent';

export interface Project {
  slug: string;
  name: string;
  kind: string;
  description: string;
  stack: string[];
  license: string;
  repoUrl: string;
  tone: ProjectTone;
  /** Optional path under public/, e.g. "/thumbnails/duckwm.webp". */
  thumbnail?: string;
  thumbnailAlt?: string;
}

export const projects: Project[] = [
  {
    slug: 'duckwm',
    name: 'duckwm',
    kind: 'window manager',
    description:
      'A graph-based tiling window manager for X11 and river (Wayland), configured in Lua.',
    stack: ['Zig', 'Lua', 'X11', 'Wayland'],
    license: 'GPL-3.0',
    repoUrl: 'https://github.com/DuckTapeMan35/duckwm',
    tone: 'host',
    // thumbnail: '/thumbnails/duckwm.webp',
    // thumbnailAlt: 'duckwm tiling a workspace with nested workspaces and pan and zoom',
  },
  {
    slug: 'wayluck',
    name: 'wayluck',
    kind: 'Wayland compositor',
    description:
      'A Wayland compositor that does not own the state of position and size of windows or their logical relationships. Meant as a sister project to duckwm.',
    stack: ['Rust', 'Wayland'],
    license: 'GPL-3.0',
    repoUrl: 'https://github.com/DuckTapeMan35/wayluck',
    tone: 'accent',
    // thumbnail: '/thumbnails/wayluck.webp',
    // thumbnailAlt: 'wayluck running a Wayland session',
  },
  {
    slug: 'quill',
    name: 'quill',
    kind: 'programming language',
    description: 'An effects-based programming language with transactional operations.',
    stack: ['Zig'],
    license: 'GPL-3.0',
    repoUrl: 'https://github.com/DuckTapeMan35/quill',
    tone: 'repo',
    // thumbnail: '/thumbnails/quill.webp',
    // thumbnailAlt: 'quill source code and editor support',
  },
];
