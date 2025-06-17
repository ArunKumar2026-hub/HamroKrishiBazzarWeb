export default function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground py-6 text-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} HamroKrishiBazzar. All rights reserved.
        </p>
        <p className="text-xs mt-1">Empowering Nepali Agriculture.</p>
      </div>
    </footer>
  );
}
