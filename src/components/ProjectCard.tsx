import { Project } from "src/constants/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="border border-slate-200 p-6 rounded-xl hover:shadow-lg transition-shadow bg-white">
      <h3 className="text-xl font-bold mb-2 text-slate-800">{project.title}</h3>
      <p className="text-slate-600 mb-4 text-sm leading-relaxed">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span 
            key={tag} 
            className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}