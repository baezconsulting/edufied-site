export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8 text-sm text-muted">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img src="/edufied-logo.png" alt="Edufied" className="h-7 w-auto" />
          <span>© {new Date().getFullYear()} All Rights Reserved.</span>
        </div>
        <a href="https://edufied.com/privacy-policy/" className="hover:text-indigo">
          Privacy Policy
        </a>
      </div>
    </footer>
  )
}
