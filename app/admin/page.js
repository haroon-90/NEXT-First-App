'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import InputField from '@/components/ui/InputField';
import CTAButton from '@/components/ui/CTAButton';
import SectionHeader from '@/components/ui/SectionHeader';

export default function AdminLoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      if (response.ok) {
        router.push('/admin/dashboard');
      } else {
        setError('رازداری غلط ہے');
      }
    } catch (err) {
      setError('خرابی کا سامنا کرنا پڑا');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-4">
      <div className="w-full max-w-md">
        <SectionHeader title="منتظم کے طور پر لاگ ان کریں" />
        
        <div className="bg-forest/50 border border-gold/25 rounded-card p-8">
          <form onSubmit={handleSubmit}>
            <InputField
              label="رازداری"
              type="password"
              value={password}
              onChange={setPassword}
              required
            />
            
            {error && (
              <div className="mb-4 p-4 bg-crimson/20 border border-crimson rounded-lg">
                <p className="font-serif text-crimson text-sm">{error}</p>
              </div>
            )}
            
            <CTAButton
              type="submit"
              variant="primary"
              className="w-full text-center"
              onClick={handleSubmit}
            >
              {loading ? 'لاگ ان ہو رہے ہیں...' : 'لاگ ان کریں'}
            </CTAButton>
          </form>
        </div>
      </div>
    </div>
  );
}
