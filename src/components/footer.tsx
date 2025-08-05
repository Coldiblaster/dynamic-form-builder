export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-f border-border/40 border-t px-4 py-6">
      <div className="text-muted-foreground container mx-auto flex items-center justify-center text-center text-sm">
        <p>© {currentYear} | Desenvolvido por Vinícius Bastazin Araújo</p>
      </div>
    </footer>
  );
};
