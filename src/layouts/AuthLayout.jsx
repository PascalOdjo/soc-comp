import { CheckCircle2, Handshake, Shield, Sparkles } from 'lucide-react';

export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-1/2 flex-col justify-center bg-gradient-to-br from-slate-900 via-society-800 to-company-900 p-12 text-white lg:flex">
        <div className="max-w-md">
          <div className="mb-8 text-2xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-violet-300 to-rose-300 bg-clip-text text-transparent">
              Soc-Comp
            </span>
          </div>
          <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight">
            Where societies and companies collaborate
          </h2>
          <p className="mb-8 text-slate-300 leading-relaxed">
            Post events, run campaigns, negotiate contracts, and manage escrow payments — all
            on one trusted platform.
          </p>
          <ul className="space-y-4">
            {[
              { Icon: Shield, text: 'Verified work-email registration' },
              { Icon: Handshake, text: 'Restricted messaging until collaboration completes' },
              { Icon: Sparkles, text: 'AI-assisted contracts & escrow payments' },
            ].map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-slate-200">
                <CheckCircle2 size={18} className="shrink-0 text-violet-300" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </aside>
      <div className="flex flex-1 items-center justify-center bg-slate-50 p-6">{children}</div>
    </div>
  );
}
