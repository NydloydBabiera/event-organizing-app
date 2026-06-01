interface SectionLayoutProps {
  left: React.ReactNode;
  right: React.ReactNode;
}

export default function SectionLayout({
  left,
  right,
}: SectionLayoutProps) {
  return (
    <section className="container mx-auto px-8 py-12 border justify-center items-center">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10  items-center">
        <div>{left}</div>
        <div>{right}</div>
      </div>
    </section>
  );
}