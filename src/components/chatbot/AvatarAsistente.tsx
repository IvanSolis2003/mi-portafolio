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
      <span
        aria-hidden="true"
        className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full border border-white/70 bg-slate-900 text-[9px] leading-none text-white"
      >
        ✦
      </span>
    </span>
  );
}
