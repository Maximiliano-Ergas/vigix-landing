import { Shield } from "lucide-react";
import ChileFlag from "./ChileFlag";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-bg-deep border-t border-surface px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-brand" />
            <span className="text-lg font-bold">
              Vigix<span className="text-brand">.AI</span>
            </span>
          </div>

          <p className="text-ink-muted text-sm text-center flex items-center gap-1.5">
            Seguridad inteligente para PyMEs en Chile · Hecho en Santiago
            <ChileFlag size={16} />
          </p>

          {site.contactEmail && (
            <div className="flex items-center gap-4 text-sm text-ink-muted">
              <a href={`mailto:${site.contactEmail}`} className="hover:text-brand transition-colors">
                {site.contactEmail}
              </a>
            </div>
          )}
        </div>

        <div className="mt-8 pt-8 border-t border-surface text-center text-xs text-ink-faint">
          © {new Date().getFullYear()} Vigix.AI — Todos los derechos reservados
        </div>
      </div>
    </footer>
  );
}
