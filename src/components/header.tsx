import { Logo } from './logo';

export function Header() {
  return (
    <header className="py-4 px-6 md:px-8 border-b bg-card no-print">
      <div className="container mx-auto">
        <Logo />
      </div>
    </header>
  );
}
