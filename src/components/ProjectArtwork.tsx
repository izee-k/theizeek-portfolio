import { useState } from 'react';
import { ProjectItem } from '../data/projects';

interface ProjectArtworkProps {
  project: ProjectItem;
  fit?: 'natural' | 'contain' | 'cover';
  className?: string;
  imgClassName?: string;
}

export function ProjectArtwork({
  project,
  fit = 'natural',
  className = '',
  imgClassName = '',
}: ProjectArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const bgClass = fit === 'contain' ? 'bg-[#0A0A0A]' : 'bg-[#141414]';

  if (!imgFailed) {
    const imgClasses =
      fit === 'contain'
        ? `h-auto w-auto max-h-full max-w-full object-contain transition-transform duration-500 ease-editorial group-hover:scale-[1.02] ${imgClassName}`
        : fit === 'cover'
          ? `h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03] ${imgClassName}`
          : `block h-auto w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.025] ${imgClassName}`;

    return (
      <div
        className={`relative overflow-hidden ${bgClass} ${
          fit === 'contain' ? 'flex items-center justify-center' : ''
        } ${className}`}
      >
        <img
          src={project.imageUrl}
          alt={`${project.title} — ${project.client} by @theizeek`}
          width={project.width}
          height={project.height}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={imgClasses}
        />
      </div>
    );
  }

  return (
    <div
      className={`flex min-h-[260px] flex-col items-start justify-end ${bgClass} p-6 ${className}`}
    >
      <p className="font-mono text-xs text-[#E2FF00]">{project.client}</p>
      <p className="mt-1 font-display text-lg font-bold text-[#F5F5F5]">
        {project.title}
      </p>
    </div>
  );
}
