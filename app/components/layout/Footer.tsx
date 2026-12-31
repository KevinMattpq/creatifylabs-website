export default function Footer() {
    return (
      <footer className="bg-foreground px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 text-background md:flex-row md:items-center md:justify-between">
          <p className="text-lg font-extrabold text-brand">Creatify Labs</p>
  
          <div className="flex flex-col gap-1 text-sm text-background/70 md:items-end">
            <p>Provo, Utah</p>
            <p>
              <a href="mailto:info@creatifylabs.studio" className="hover:text-brand">
                info@creatifylabs.studio
              </a>
            </p>
          </div>
        </div>
      </footer>
    );
  }