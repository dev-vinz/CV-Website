export type Project = {
  title: string;
  description: string;
  technicalStack: string;
  githubUrl?: string | undefined;
  projectUrl?: string | undefined;
};

export function projectImageUrl(title: string): string {
  const slug = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ /g, '-')
    .toLowerCase();

  return `images/projects/${slug}.webp`;
}
