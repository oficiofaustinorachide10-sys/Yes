/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldAlert, RefreshCw, Terminal, Globe, HelpCircle } from 'lucide-react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
}

export default class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    this.setState({ errorInfo });
    // Log to console for developer inspect
    console.error("ErrorBoundary capturou uma exceção:", error, errorInfo);
  }

  handleReload = () => {
    // Clear any broken session states or items if needed, then reload
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F9F7F2] text-[#1A1A1A] font-sans flex items-center justify-center p-4 selection:bg-black selection:text-white">
          {/* Subtle newsprint dots texture */}
          <div className="absolute inset-0 bg-[radial-gradient(#1a1a1a_0.5px,transparent_0.5px)] [background-size:12px_12px] opacity-[0.03] pointer-events-none" />

          <div className="w-full max-w-xl bg-white border-2 border-black p-8 relative shadow-[8px_8px_0px_#1A1A1A] rounded-none">
            {/* Header border styling */}
            <div className="border-b-4 border-double border-black pb-4 mb-6 text-center">
              <div className="w-16 h-16 bg-[#E63946] text-white flex items-center justify-center mx-auto mb-4 border border-black shadow-[2px_2px_0px_#1A1A1A]">
                <ShieldAlert className="w-8 h-8 stroke-[2.5px]" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-black font-serif uppercase">
                ALERTA DE SISTEMA
              </h1>
              <p className="text-[10px] text-neutral-500 font-mono font-bold uppercase tracking-widest mt-1">
                Relatório de Incompatibilidade Quântica // Open MZ
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-red-50 border border-red-300 text-red-900 font-serif italic text-sm leading-relaxed">
                <span className="font-bold uppercase not-italic font-mono text-[10px] bg-red-200 text-red-800 px-1.5 py-0.5 mr-2">FALHA</span>
                Ocorreu uma interrupção inesperada na renderização da sua interface de notícias. A integridade do feed foi salvaguardada.
              </div>

              {/* Technical breakdown accordion */}
              <div className="border border-black bg-neutral-50 rounded-none overflow-hidden">
                <div className="bg-neutral-100 border-b border-black px-4 py-2 flex items-center justify-between text-[10px] font-mono font-bold text-neutral-700 uppercase">
                  <span className="flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-black" /> Detalhes Técnicos</span>
                  <span className="text-neutral-400">#E_0_M_ERR</span>
                </div>
                <div className="p-4 max-h-40 overflow-y-auto font-mono text-[11px] leading-relaxed text-neutral-600 space-y-1 divide-y divide-neutral-200 select-text">
                  <div className="pb-2 font-bold text-black text-xs">
                    Erro: {this.state.error?.message || 'Exceção não identificada'}
                  </div>
                  {this.state.errorInfo && (
                    <pre className="pt-2 text-[10px] whitespace-pre-wrap overflow-x-auto leading-normal">
                      {this.state.errorInfo.componentStack}
                    </pre>
                  )}
                </div>
              </div>

              {/* Suggestions list */}
              <div className="bg-[#FAF8F5] border border-black/40 p-4 rounded-none space-y-2">
                <span className="text-[10px] font-mono font-bold text-black uppercase tracking-wider flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-black" /> Ações Recomendadas:
                </span>
                <ul className="list-decimal list-inside text-xs text-neutral-700 space-y-1 leading-relaxed">
                  <li>Tente recarregar a conectividade usando o botão abaixo.</li>
                  <li>Limpe a cache do navegador em caso de problemas persistentes com a rede quântica local.</li>
                  <li>Verifique se possui conexões bloqueadas por extensões de anúncios.</li>
                </ul>
              </div>

              {/* Action row button */}
              <div className="pt-4">
                <button
                  onClick={this.handleReload}
                  className="w-full py-4 bg-black hover:bg-neutral-800 text-white font-bold text-xs font-mono uppercase rounded-none border border-black shadow-[4px_4px_0px_rgba(0,0,0,0.15)] flex items-center justify-center gap-2 cursor-pointer transition active:translate-y-0.5"
                >
                  <RefreshCw className="w-4.5 h-4.5 text-white" />
                  RECONECTAR PORTAL DE NOTÍCIAS
                </button>
              </div>
            </div>

            <div className="mt-8 border-t border-black/10 pt-4 flex items-center justify-between text-[8px] font-mono text-neutral-400 uppercase tracking-wider">
              <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> MAPUTO_NODE_OK</span>
              <span>CLIENT: {navigator.userAgent.slice(0, 30)}...</span>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
