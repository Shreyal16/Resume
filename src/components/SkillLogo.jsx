"use client";

import {
  SiPython,
  SiJavascript,
  SiHtml5,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiDjango,
  SiMongodb,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiGit,
  SiGithub,
  SiDocker,
} from "react-icons/si";
import { FaCss3Alt } from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";
import {
  BarChart3,
  BrainCircuit,
  LineChart,
  Network,
  Sparkles,
  Webhook,
  Cpu,
} from "lucide-react";

const ICON_MAP = {
  python: { Icon: SiPython, color: "#3776AB" },
  javascript: { Icon: SiJavascript, color: "#F7DF1E" },
  html5: { Icon: SiHtml5, color: "#E34F26" },
  css3: { Icon: FaCss3Alt, color: "#1572B6" },
  react: { Icon: SiReact, color: "#61DAFB" },
  nextjs: { Icon: SiNextdotjs, color: "#FAFAF9" },
  tailwindcss: { Icon: SiTailwindcss, color: "#06B6D4" },
  nodejs: { Icon: SiNodedotjs, color: "#5FA04E" },
  express: { Icon: SiExpress, color: "#E4E4E7" },
  django: { Icon: SiDjango, color: "#44B78B" },
  restapi: { Icon: Webhook, color: "#22D3EE" },
  mongodb: { Icon: SiMongodb, color: "#47A248" },
  numpy: { Icon: SiNumpy, color: "#4DABCF" },
  pandas: { Icon: SiPandas, color: "#8B5CF6" },
  matplotlib: { Icon: LineChart, color: "#60A5FA" },
  seaborn: { Icon: BarChart3, color: "#38BDF8" },
  scikitlearn: { Icon: SiScikitlearn, color: "#F7931E" },
  ml: { Icon: BrainCircuit, color: "#A78BFA" },
  genai: { Icon: Sparkles, color: "#C084FC" },
  rag: { Icon: Network, color: "#22D3EE" },
  llm: { Icon: Cpu, color: "#8B5CF6" },
  git: { Icon: SiGit, color: "#F05032" },
  github: { Icon: SiGithub, color: "#FAFAF9" },
  vscode: { Icon: VscVscode, color: "#007ACC" },
  docker: { Icon: SiDocker, color: "#2496ED" },
};

export default function SkillLogo({ iconKey, className = "h-8 w-8" }) {
  const entry = ICON_MAP[iconKey] || { Icon: Cpu, color: "#A1A1AA" };
  const { Icon, color } = entry;

  return (
    <Icon
      className={className}
      style={{ color }}
      aria-hidden="true"
    />
  );
}
