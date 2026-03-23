import fs from "fs/promises";
import path from "path";
import type {
  Portfolio,
  Queue,
  QueueItem,
  Engagement,
  Project,
  Idea,
  DevlogEntry,
} from "./types";

const ROOT = process.env.DATA_ROOT || path.resolve(process.cwd(), "..");

async function readJSON<T>(filePath: string): Promise<T> {
  const raw = await fs.readFile(path.join(ROOT, filePath), "utf-8");
  return JSON.parse(raw);
}

async function readJSONL<T>(filePath: string): Promise<T[]> {
  try {
    const raw = await fs.readFile(path.join(ROOT, filePath), "utf-8");
    return raw
      .split("\n")
      .filter((line) => line.trim())
      .map((line) => JSON.parse(line));
  } catch {
    return [];
  }
}

async function listDirs(dirPath: string): Promise<string[]> {
  try {
    const entries = await fs.readdir(path.join(ROOT, dirPath), {
      withFileTypes: true,
    });
    return entries.filter((e) => e.isDirectory()).map((e) => e.name);
  } catch {
    return [];
  }
}

export async function getPortfolio(): Promise<Portfolio> {
  return readJSON<Portfolio>("data/portfolio.json");
}

export async function getQueue(): Promise<QueueItem[]> {
  const queue = await readJSON<Queue>("data/queue.json");
  return queue.items;
}

export async function getEngagements(): Promise<Engagement[]> {
  return readJSONL<Engagement>("data/engagements.jsonl");
}

export async function getProjects(): Promise<Project[]> {
  const dirs = await listDirs("projects");
  const projects: Project[] = [];
  for (const dir of dirs) {
    try {
      const p = await readJSON<Project>(`projects/${dir}/project.json`);
      projects.push(p);
    } catch {
      // skip invalid
    }
  }
  return projects;
}

export async function getIdeas(): Promise<Idea[]> {
  const dirs = await listDirs("ideas");
  const ideas: Idea[] = [];
  for (const dir of dirs) {
    try {
      const idea = await readJSON<Idea>(`ideas/${dir}/idea.json`);
      ideas.push(idea);
    } catch {
      // skip invalid
    }
  }
  return ideas;
}

export async function getGraveyard(): Promise<Project[]> {
  const dirs = await listDirs("graveyard");
  const projects: Project[] = [];
  for (const dir of dirs) {
    try {
      const p = await readJSON<Project>(`graveyard/${dir}/project.json`);
      projects.push(p);
    } catch {
      // skip invalid
    }
  }
  return projects;
}

export async function getProject(id: string): Promise<Project | null> {
  // Check projects/ first, then graveyard/
  const dirs = await listDirs("projects");
  for (const dir of dirs) {
    try {
      const p = await readJSON<Project>(`projects/${dir}/project.json`);
      if (p.id === id) return p;
    } catch {
      continue;
    }
  }
  const graveDirs = await listDirs("graveyard");
  for (const dir of graveDirs) {
    try {
      const p = await readJSON<Project>(`graveyard/${dir}/project.json`);
      if (p.id === id) return p;
    } catch {
      continue;
    }
  }
  return null;
}

export async function getDevlog(projectDir: string): Promise<DevlogEntry[]> {
  return readJSONL<DevlogEntry>(`projects/${projectDir}/devlog.jsonl`);
}

export async function getProjectEngagements(
  projectId: string
): Promise<Engagement[]> {
  const all = await getEngagements();
  return all.filter((e) => e.project_id === projectId);
}
