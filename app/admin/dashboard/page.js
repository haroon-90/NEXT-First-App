'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import InputField from '@/components/ui/InputField';
import TextArea from '@/components/ui/TextArea';
import CTAButton from '@/components/ui/CTAButton';
import { Trash2, Edit2, Plus } from 'lucide-react';

export default function AdminDashboard() {
  const [works, setWorks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    date: new Date().toISOString().split('T')[0],
  });
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchWorks();
    // Check authentication
    const checkAuth = async () => {
      const response = await fetch('/api/admin/check', { method: 'GET' });
      if (!response.ok) {
        router.push('/admin');
      }
    };
    checkAuth();
  }, [router]);

  const fetchWorks = async () => {
    try {
      const response = await fetch('/api/works');
      if (response.ok) {
        const data = await response.json();
        setWorks(data);
      }
    } catch (error) {
      console.error('Error fetching works:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const endpoint = editingId ? `/api/works/${editingId}` : '/api/works';
      const method = editingId ? 'PUT' : 'POST';

      const response = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_ADMIN_API_KEY}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({
          title: '',
          description: '',
          imageUrl: '',
          date: new Date().toISOString().split('T')[0],
        });
        setEditingId(null);
        fetchWorks();
      }
    } catch (error) {
      console.error('Error saving work:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('کیا آپ اس کام کو حذف کرنا چاہتے ہیں؟')) return;

    try {
      const response = await fetch(`/api/works/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_ADMIN_API_KEY}`,
        },
      });

      if (response.ok) {
        fetchWorks();
      }
    } catch (error) {
      console.error('Error deleting work:', error);
    }
  };

  const handleEdit = (work) => {
    setFormData({
      title: work.title,
      description: work.description,
      imageUrl: work.imageUrl,
      date: new Date(work.date).toISOString().split('T')[0],
    });
    setEditingId(work._id);
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin');
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="font-serif text-4xl text-gold">منتظم ڈیش بورڈ</h1>
          <button
            onClick={handleLogout}
            className="px-6 py-2 bg-crimson text-white rounded-lg hover:bg-crimson-light transition-colors"
          >
            لاگ آؤٹ
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-1">
            <div className="bg-forest/50 border border-gold/25 rounded-card p-6">
              <h2 className="font-serif text-2xl text-gold mb-6">
                {editingId ? 'ترمیم کریں' : 'نیا کام شامل کریں'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <InputField
                  label="عنوان"
                  value={formData.title}
                  onChange={(v) => setFormData({ ...formData, title: v })}
                  required
                />
                <TextArea
                  label="تفصیل"
                  value={formData.description}
                  onChange={(v) => setFormData({ ...formData, description: v })}
                  required
                  rows={4}
                />
                <InputField
                  label="تصویر کا URL"
                  type="url"
                  value={formData.imageUrl}
                  onChange={(v) => setFormData({ ...formData, imageUrl: v })}
                  required
                />
                <InputField
                  label="تاریخ"
                  type="date"
                  value={formData.date}
                  onChange={(v) => setFormData({ ...formData, date: v })}
                  required
                />
                <div className="flex gap-2">
                  <CTAButton type="submit" variant="primary" className="flex-1">
                    {submitting ? 'محفوظ ہو رہا ہے...' : 'محفوظ کریں'}
                  </CTAButton>
                  {editingId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setFormData({
                          title: '',
                          description: '',
                          imageUrl: '',
                          date: new Date().toISOString().split('T')[0],
                        });
                      }}
                      className="px-4 py-2 bg-forest/50 border border-gold/25 text-cream rounded-lg hover:bg-forest transition-colors"
                    >
                      منسوخ کریں
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Works List */}
          <div className="lg:col-span-2">
            <div className="bg-forest/50 border border-gold/25 rounded-card p-6">
              <h2 className="font-serif text-2xl text-gold mb-6">موجودہ کام ({works.length})</h2>
              {loading ? (
                <p className="text-cream/60">لوڈ ہو رہا ہے...</p>
              ) : works.length === 0 ? (
                <p className="text-cream/60">کوئی کام نہیں ہے</p>
              ) : (
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {works.map((work) => (
                    <div key={work._id} className="p-4 bg-forest/50 border border-gold/10 rounded-lg">
                      <h3 className="font-serif text-cream font-semibold truncate">{work.title}</h3>
                      <p className="text-cream/60 text-sm line-clamp-2">{work.description}</p>
                      <p className="text-gold/70 text-xs mt-2">
                        {new Date(work.date).toLocaleDateString('ur-PK')}
                      </p>
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => handleEdit(work)}
                          className="flex items-center gap-1 px-3 py-1 bg-gold/20 text-gold rounded hover:bg-gold/30 transition-colors text-sm"
                        >
                          <Edit2 className="w-4 h-4" />
                          ترمیم
                        </button>
                        <button
                          onClick={() => handleDelete(work._id)}
                          className="flex items-center gap-1 px-3 py-1 bg-crimson/20 text-crimson rounded hover:bg-crimson/30 transition-colors text-sm"
                        >
                          <Trash2 className="w-4 h-4" />
                          حذف
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
