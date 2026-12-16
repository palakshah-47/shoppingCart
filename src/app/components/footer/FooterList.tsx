interface FooterListProps {
  children: React.ReactNode;
}
export const FooterList: React.FC<FooterListProps> = ({ children }) => {
  return (
    <div
      className="
    w-full
    sm:w-1/2
    md:w-1/4
    lg:w-1/6
    mb-6
    flex
    flex-col
    gap-2
    [&_a]:w-fit [&_a]:transition-opacity [&_a]:duration-300 [&_a]:ease-weighted hover:[&_a]:opacity-70 [&_a]:focus-visible:ring-2 [&_a]:rounded
    "
    >
      {children}
    </div>
  );
};
