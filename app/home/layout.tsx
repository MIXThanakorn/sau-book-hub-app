import NavBarHome from "@/components/NavBarHome";

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <NavBarHome />
      {children}
    </div>
  );
}
