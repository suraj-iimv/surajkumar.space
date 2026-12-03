import Tag from "@/components/ui/Tag";

export default function EstimateTag({ className = "" }: { className?: string }) {
  return (
    <Tag className={`!px-2 !py-0.5 uppercase tracking-wider text-[10px] ${className}`}>
      Estimate
    </Tag>
  );
}
