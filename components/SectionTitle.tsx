interface SectionTitleProps {
  title: string;
}

export default function SectionTitle({ title }: SectionTitleProps) {
  return (
    <div className="flex items-center justify-center mb-8 md:mb-12">
      <div className="h-px w-20 bg-gray-600"></div>
      <h2 className="text-3xl md:text-4xl font-bold mx-4">{title}</h2>
      <div className="h-px w-20 bg-gray-600"></div>
    </div>
  );
}
