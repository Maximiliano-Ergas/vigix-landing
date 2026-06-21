import { Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0D1117] border-t border-[#1F2937] px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-[#38BDF8]" />
            <span className="text-lg font-bold">
              Vigix<span className="text-[#38BDF8]">.AI</span>
            </span>
          </div>

          <p className="text-[#6B7280] text-sm text-center">
            Seguridad inteligente para PyMEs en Chile · Hecho en Santiago 🇨🇱
          </p>

          <div className="flex items-center gap-4 text-sm text-[#6B7280]">
            <a href="mailto:hola@vigix.ai" className="hover:text-[#38BDF8] transition-colors">
              hola@vigix.ai
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[#1F2937] text-center text-xs text-[#4B5563]">
          © {new Date().getFullYear()} Vigix.AI — Todos los derechos reservados
        </div>
      </div>
    </footer>
  );
}
