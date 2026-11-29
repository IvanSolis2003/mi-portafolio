import Image from "next/image";

export default function AvatarAsistente({ className }: { className: string }) {
  return (
    <span className={`relative flex flex-shrink-0 ${className}`}>
      <Image
        src="/avatar.jpg"
        alt=""
        width={104}
        height={104}
        sizes="52px"
        className="h-full w-full rounded-full border-2 border-cyan-400 object-cover"
      />
      <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500 dark:border-slate-900" />
    </span>
  );
}
