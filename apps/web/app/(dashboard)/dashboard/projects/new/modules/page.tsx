'use client';

import React, { useCallback, useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import type { ModuleDependencyResolution, PlatformModuleSummary, Template } from '@repo/types';
import { getErrorMessage } from '@repo/utils';
import { apiRequest } from '../../../../../../lib/api';

function ModuleMarketplaceContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const templateSlug = searchParams.get('template');
  const projectName = searchParams.get('name');
  const projectDesc = searchParams.get('desc') || '';

  const [template, setTemplate] = useState<Template | null>(null);
  const [modules, setModules] = useState<PlatformModuleSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Selection states
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [resolvedKeys, setResolvedKeys] = useState<string[]>([]);
  const [autoAddedKeys, setAutoAddedKeys] = useState<string[]>([]);
  const [isResolving, setIsResolving] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect if missing template slug or name
  useEffect(() => {
    if (!templateSlug || !projectName) {
      router.push('/dashboard/projects/new');
    }
  }, [templateSlug, projectName, router]);

  const triggerDependencyResolution = useCallback(async (keys: string[]) => {
    if (keys.length === 0) {
      setResolvedKeys([]);
      setAutoAddedKeys([]);
      return;
    }
    setIsResolving(true);
    try {
      const res = await apiRequest('/v1/modules/resolve-dependencies', {
        method: 'POST',
        body: JSON.stringify({ moduleKeys: keys }),
      });

      if (res.success && res.data) {
        const data = res.data as ModuleDependencyResolution;
        setResolvedKeys(data.resolvedKeys || []);
        setAutoAddedKeys(data.autoAddedKeys || []);
      }
    } catch (err) {
      console.error('Dependency resolution error:', err);
    } finally {
      setIsResolving(false);
    }
  }, []);

  // Initial Fetch: Template Details + Modules List
  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!templateSlug) return;
        const [tplRes, modRes] = await Promise.all([
          apiRequest(`/v1/templates/${templateSlug}`),
          apiRequest('/v1/modules'),
        ]);

        if (tplRes.success && modRes.success) {
          const tpl = tplRes.data as Template;
          const modList = modRes.data as PlatformModuleSummary[];
          setTemplate(tpl);
          setModules(modList);

          const recommendedKeys: string[] = tpl.recommendedModuleIds || [];
          setSelectedKeys(recommendedKeys);
          await triggerDependencyResolution(recommendedKeys);
        } else {
          throw new Error('Failed to load project details');
        }
      } catch (err: unknown) {
        setError(getErrorMessage(err, 'Something went wrong fetching marketplace resources.'));
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [templateSlug, triggerDependencyResolution]);

  const handleToggleModule = async (moduleKey: string) => {
    let newSelected: string[];
    
    if (selectedKeys.includes(moduleKey)) {
      // User is deselecting
      newSelected = selectedKeys.filter((k) => k !== moduleKey);
      
      // Also deselect any modules that depend on this one
      const modulesDependingOnThis = modules.filter(m => m.dependencies.includes(moduleKey));
      for (const m of modulesDependingOnThis) {
        newSelected = newSelected.filter(k => k !== m.moduleKey);
      }
    } else {
      // User is selecting
      newSelected = [...selectedKeys, moduleKey];
    }

    setSelectedKeys(newSelected);
    await triggerDependencyResolution(newSelected);
  };

  const handleCheckout = async () => {
    if (!template || !projectName) return;
    setIsSubmitting(true);
    try {
      // Find database IDs for all resolved keys
      const selectedDbIds = modules
        .filter((m) => resolvedKeys.includes(m.moduleKey))
        .map((m) => m.id);

      const res = await apiRequest('/v1/projects', {
        method: 'POST',
        body: JSON.stringify({
          name: projectName,
          description: projectDesc,
          templateId: template.id,
          moduleIds: selectedDbIds,
        }),
      });

      if (res.success) {
        router.push('/dashboard');
      } else {
        throw new Error(res.message || 'Assembly registration failed.');
      }
    } catch (err: unknown) {
      alert(getErrorMessage(err, 'Checkout failed. Please try again.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  // Group modules by Category
  const categories = ['core', 'payment', 'communication', 'analytics'];
  const groupedModules = categories.reduce((acc, cat) => {
    acc[cat] = modules.filter((m) => m.category === cat);
    return acc;
  }, {} as Record<string, PlatformModuleSummary[]>);

  // Pricing calculations
  const templatePrice = template ? Number(template.basePrice) : 0;
  const activeSelectedModules = modules.filter((m) => resolvedKeys.includes(m.moduleKey));
  const modulesOneTimeTotal = activeSelectedModules.reduce((sum, m) => sum + Number(m.price), 0);
  const modulesMonthlyTotal = activeSelectedModules.reduce((sum, m) => sum + Number(m.monthlyPrice || 0), 0);
  const assemblyFee = 49.00;
  const initialTotal = templatePrice + modulesOneTimeTotal + assemblyFee;

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-t-zinc-400 border-zinc-800 rounded-full animate-spin mb-4" />
        <p className="text-zinc-400 text-sm">Loading modules marketplace...</p>
      </div>
    );
  }

  if (error || !template) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center p-6 bg-[#18181b]/30 border border-zinc-800 rounded-2xl max-w-xl mx-auto">
        <div className="w-12 h-12 bg-red-950/20 border border-red-900 rounded-2xl flex items-center justify-center text-red-400 mb-4 font-bold text-xl">
          !
        </div>
        <h3 className="text-zinc-200 font-bold mb-1">Error Loading Marketplace</h3>
        <p className="text-zinc-500 text-sm mb-6">{error || 'Template details could not be retrieved.'}</p>
        <Link
          href="/dashboard/projects/new"
          className="py-2.5 px-5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 font-medium rounded-lg text-sm transition-colors"
        >
          Return to Templates
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      {/* Breadcrumbs */}
      <div className="flex items-center space-x-2 text-xs text-zinc-500">
        <Link href="/dashboard" className="hover:text-zinc-300">Dashboard</Link>
        <span>/</span>
        <Link href="/dashboard/projects/new" className="hover:text-zinc-300">New Project</Link>
        <span>/</span>
        <span className="text-zinc-300">Marketplace Modules</span>
      </div>

      {/* Heading */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-zinc-100 to-zinc-400 bg-clip-text text-transparent">
            Configure &ldquo;{projectName}&rdquo;
          </h1>
          <p className="text-zinc-400 text-sm mt-1.5">
            Step 2 of 2: Snap modules together on top of the <strong className="text-zinc-300">{template.name}</strong> layout.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Module categories and lists */}
        <div className="lg:col-span-2 space-y-8">
          {categories.map((catKey) => {
            const list = groupedModules[catKey] || [];
            if (list.length === 0) return null;

            return (
              <div key={catKey} className="space-y-4">
                <h3 className="text-zinc-300 text-xs font-bold uppercase tracking-widest border-b border-zinc-800 pb-2">
                  {catKey === 'core' && 'Core Infrastructure'}
                  {catKey === 'payment' && 'Payments & Cashflows'}
                  {catKey === 'communication' && 'Communications & Realtime'}
                  {catKey === 'analytics' && 'Analytics & AI Intelligence'}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {list.map((m) => {
                    const isChecked = resolvedKeys.includes(m.moduleKey);
                    const isAutoAdded = autoAddedKeys.includes(m.moduleKey);
                    const isRecommended = template.recommendedModuleIds.includes(m.moduleKey);
                    const dependenciesList = m.dependencies;

                    return (
                      <div
                        key={m.id}
                        onClick={() => handleToggleModule(m.moduleKey)}
                        className={`bg-[#18181b]/30 border rounded-xl p-5 hover:border-zinc-700 transition-all flex flex-col justify-between select-none relative cursor-pointer ${
                          isChecked
                            ? 'border-zinc-100/50 shadow-sm ring-1 ring-zinc-500/5 bg-[#18181b]/60'
                            : 'border-zinc-800/80'
                        }`}
                      >
                        <div>
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center space-x-2">
                              {/* Custom Styled Checkbox */}
                              <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                                isChecked
                                  ? 'bg-zinc-100 border-zinc-100 text-zinc-950'
                                  : 'border-zinc-700'
                              }`}>
                                {isChecked && (
                                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                  </svg>
                                )}
                              </div>
                              <span className="text-zinc-200 text-sm font-semibold">{m.name}</span>
                            </div>
                            <span className="text-zinc-300 text-xs font-mono font-semibold">
                              {Number(m.price) === 0 ? 'Free' : `$${Number(m.price)}`}
                              {m.monthlyPrice ? ` + $${m.monthlyPrice}/mo` : ''}
                            </span>
                          </div>

                          <p className="text-zinc-400 text-xs leading-relaxed mt-2 line-clamp-3">
                            {m.description}
                          </p>
                        </div>

                        {/* Badges and dependencies footer */}
                        <div className="mt-5 pt-3 border-t border-zinc-800/50 flex flex-wrap items-center justify-between gap-2 text-[10px]">
                          <div className="flex items-center space-x-1.5">
                            {isRecommended && (
                              <span className="text-indigo-400 bg-indigo-950/20 border border-indigo-900/50 px-1.5 py-0.5 rounded font-medium">
                                Recommended
                              </span>
                            )}
                            {isAutoAdded && (
                              <span className="text-amber-400 bg-amber-950/20 border border-amber-900/50 px-1.5 py-0.5 rounded font-medium">
                                Auto-Required
                              </span>
                            )}
                          </div>

                          {dependenciesList.length > 0 && (
                            <span className="text-zinc-500">
                              Requires: {dependenciesList.join(', ')}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Checkout summary panel */}
        <div className="lg:col-span-1">
          <div className="bg-[#18181b]/50 border border-zinc-800 rounded-2xl p-6 sticky top-6 space-y-6 shadow-xl backdrop-blur-md">
            <div>
              <h3 className="text-zinc-200 font-bold text-lg">Assembly Summary</h3>
              <p className="text-zinc-500 text-xs mt-1">Review itemized project setup costs.</p>
            </div>

            {/* Template base price */}
            <div className="space-y-3 pb-4 border-b border-zinc-800/80 text-sm">
              <div className="flex justify-between items-center text-zinc-400">
                <span>Base Template ({template.name})</span>
                <span className="text-zinc-200 font-mono">${templatePrice.toFixed(2)}</span>
              </div>
              
              {/* Modules list costs */}
              {activeSelectedModules.length > 0 && (
                <div className="space-y-2 pt-2">
                  <span className="block text-zinc-500 text-xs font-semibold uppercase tracking-wider">
                    Feature Modules ({activeSelectedModules.length})
                  </span>
                  {activeSelectedModules.map((m) => (
                    <div key={m.id} className="flex justify-between items-center text-zinc-400 text-xs pl-2 border-l border-zinc-800">
                      <span className="truncate pr-4">{m.name}</span>
                      <span className="text-zinc-300 font-mono">
                        ${Number(m.price).toFixed(2)}
                        {m.monthlyPrice ? ` (+$${Number(m.monthlyPrice).toFixed(2)}/mo)` : ''}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Assembly fee */}
              <div className="flex justify-between items-center text-zinc-400 pt-2">
                <span>Code Assembly Fee</span>
                <span className="text-zinc-200 font-mono">${assemblyFee.toFixed(2)}</span>
              </div>
            </div>

            {/* Total calculation panel */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-end">
                <div>
                  <span className="block text-zinc-500 text-xs font-semibold uppercase tracking-wider">
                    One-Time Cost
                  </span>
                  <span className="text-2xl font-extrabold text-zinc-100 font-mono">
                    ${initialTotal.toFixed(2)}
                  </span>
                </div>
                {modulesMonthlyTotal > 0 && (
                  <div className="text-right">
                    <span className="block text-zinc-500 text-xs font-semibold uppercase tracking-wider">
                      Monthly Server Subs
                    </span>
                    <span className="text-sm font-bold text-zinc-300 font-mono">
                      +${modulesMonthlyTotal.toFixed(2)}/mo
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Submit checkout button */}
            <button
              onClick={handleCheckout}
              disabled={isSubmitting || isResolving}
              className={`w-full py-3 px-5 rounded-xl text-sm font-semibold transition-all shadow-md flex items-center justify-center space-x-2 ${
                isSubmitting || isResolving
                  ? 'bg-zinc-800 text-zinc-600 border border-zinc-900 cursor-not-allowed'
                  : 'bg-gradient-to-r from-zinc-100 to-zinc-300 hover:from-zinc-200 hover:to-zinc-400 text-zinc-950 cursor-pointer'
              }`}
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-t-zinc-950 border-zinc-400 rounded-full animate-spin" />
                  <span>Assembling code structure...</span>
                </>
              ) : (
                <span>Assemble & Generate Code &rarr;</span>
              )}
            </button>
            
            <p className="text-center text-[10px] text-zinc-500 leading-normal px-2">
              By assembling, your database tables, endpoints, and frontend components will be generated instantly and ready for VPS provisioning.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ModuleMarketplacePage() {
  return (
    <Suspense fallback={
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-t-zinc-400 border-zinc-800 rounded-full animate-spin mb-4" />
        <p className="text-zinc-400 text-sm">Preparing configuration parameters...</p>
      </div>
    }>
      <ModuleMarketplaceContent />
    </Suspense>
  );
}
