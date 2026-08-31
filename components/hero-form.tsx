'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function HeroForm() {
  const [domain, setDomain] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domain || domain.trim() === '') return;
    
    // Redirect to the form page with the domain prefilled in the query
    const encodedDomain = encodeURIComponent(domain.trim());
    router.push(`/form?domain=${encodedDomain}`);
  };

  return (
    <div className="w-full max-w-xl mx-auto mt-2 mb-6">
      {/* Label/Instruction text with premium styles */}
      <p
        className="mb-4 text-center"
        style={{
          fontSize: '14px',
          fontWeight: 400,
          lineHeight: 1.4,
          color: '#533afd',
          fontFeatureSettings: '"ss01"',
        }}
      >
        Enter your domain to get started with finding customers on autopilot:
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row items-center gap-3 p-1.5 bg-white border border-[#a8c3de] rounded-[12px] shadow-[rgba(0,55,112,0.08)_0_4px_12px] transition-[border-color,box-shadow] duration-150 focus-within:border-[#533afd] focus-within:ring-2 focus-within:ring-[#533afd]/20"
      >
        <div className="relative flex-1 w-full">
          <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-[#64748d]">
            <Globe className="w-4 h-4" />
          </span>
          <Input
            type="text"
            placeholder="yourcompany.com"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            className="w-full pl-9 border-0 shadow-none focus:ring-0 focus:border-0 h-11"
            style={{ fontSize: '15px', fontWeight: 300 }}
          />
        </div>

        <Button
          type="submit"
          className="w-full sm:w-auto h-11 px-6 rounded-[8px] bg-[#533afd] hover:bg-[#4434d4] active:bg-[#2e2b8c] text-white flex items-center justify-center gap-2 shrink-0 font-normal"
        >
          <span>Find Customers</span>
          <ArrowRight className="w-4 h-4" />
        </Button>
      </form>
    </div>
  );
}
