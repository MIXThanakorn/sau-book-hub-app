import NavBarUser from "@/components/NavBarUser";

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <NavBarUser />
      {children}
    </div>
  );
}
