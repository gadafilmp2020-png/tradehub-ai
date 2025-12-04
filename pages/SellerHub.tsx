import React, { useState, useRef } from 'react';
import { useStore } from '../store/context';
import { generateListingFromImage } from '../services/gemini';
import { Upload, Loader2, DollarSign, BarChart2, CheckCircle, Image as ImageIcon } from 'lucide-react';
import { Page } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export const SellerHub: React.FC = () => {
  const { addProduct, setCurrentPage, products } = useStore();
  
  // Form State
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: 'Other'
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Analytics Data (Mock derived from products)
  const chartData = products.map((p, i) => ({
    name: p.title.substring(0, 10) + '...',
    views: p.views,
  })).slice(0, 5);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      setImagePreview(base64);
      
      // Auto-analyze with AI
      setIsAnalyzing(true);
      try {
        // Strip data:image/xyz;base64, prefix for API
        const base64Data = base64.split(',')[1];
        const suggestion = await generateListingFromImage(base64Data);
        
        setFormData({
          title: suggestion.title || '',
          description: suggestion.description || '',
          price: suggestion.estimatedPrice?.toString() || '',
          category: suggestion.category || 'Other'
        });
      } catch (error) {
        console.error("AI Analysis failed", error);
        alert("Could not analyze image. Please fill details manually.");
      } finally {
        setIsAnalyzing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imagePreview || !formData.title || !formData.price) return;

    addProduct({
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      price: parseFloat(formData.price),
      category: formData.category,
      imageUrl: imagePreview,
      sellerId: 'currentUser',
      views: 0,
      createdAt: Date.now()
    });

    setCurrentPage(Page.MARKETPLACE);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Analytics Sidebar */}
        <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <div className="flex items-center space-x-2 mb-4">
                    <BarChart2 className="w-5 h-5 text-indigo-600" />
                    <h2 className="text-lg font-bold text-slate-800">Your Performance</h2>
                </div>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} />
                            <YAxis fontSize={10} tickLine={false} axisLine={false} />
                            <Tooltip 
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                cursor={{ fill: '#f1f5f9' }}
                            />
                            <Bar dataKey="views" fill="#6366f1" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <p className="text-xs text-center text-slate-400 mt-2">Product Views (Last 7 Days)</p>
            </div>

            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-6 rounded-xl shadow-lg text-white">
                <h3 className="font-bold text-xl mb-1">$1,240.50</h3>
                <p className="text-indigo-100 text-sm mb-4">Total Sales this month</p>
                <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white w-3/4 rounded-full"></div>
                </div>
                <p className="text-xs text-indigo-100 mt-2">75% of your goal reached</p>
            </div>
        </div>

        {/* Listing Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50">
                <h1 className="text-2xl font-bold text-slate-900">List New Item</h1>
                <p className="text-slate-500">Upload a photo and let our AI helper fill in the details.</p>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
                
                {/* Image Upload */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">Product Image</label>
                    <div 
                        onClick={() => fileInputRef.current?.click()}
                        className={`relative border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition-colors ${
                            imagePreview ? 'border-indigo-500 bg-indigo-50' : 'border-slate-300 hover:border-indigo-400 hover:bg-slate-50'
                        }`}
                    >
                        {imagePreview ? (
                            <div className="relative w-full max-w-xs aspect-video">
                                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover rounded-lg shadow-md" />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition-opacity rounded-lg">
                                    <span className="text-white font-medium flex items-center"><Upload className="w-4 h-4 mr-2"/> Change</span>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="p-4 bg-indigo-100 rounded-full mb-3">
                                    <ImageIcon className="w-6 h-6 text-indigo-600" />
                                </div>
                                <p className="text-sm font-medium text-slate-700">Click to upload image</p>
                                <p className="text-xs text-slate-500">JPG, PNG up to 5MB</p>
                            </>
                        )}
                        <input 
                            ref={fileInputRef}
                            type="file" 
                            className="hidden" 
                            accept="image/*"
                            onChange={handleImageUpload}
                        />
                    </div>
                </div>

                {/* AI Loading State */}
                {isAnalyzing && (
                    <div className="flex items-center p-4 bg-blue-50 text-blue-700 rounded-lg animate-pulse">
                        <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                        Analyzing image with Gemini to generate listing details...
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-slate-700">Title</label>
                        <input
                            type="text"
                            required
                            className="block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            value={formData.title}
                            onChange={e => setFormData({...formData, title: e.target.value})}
                            placeholder="e.g. Vintage Camera"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-slate-700">Price ($)</label>
                        <div className="relative rounded-md shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="text-slate-500 sm:text-sm">$</span>
                            </div>
                            <input
                                type="number"
                                step="0.01"
                                required
                                className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-7 pr-12 sm:text-sm border-slate-300 rounded-md py-2"
                                value={formData.price}
                                onChange={e => setFormData({...formData, price: e.target.value})}
                                placeholder="0.00"
                            />
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">Category</label>
                    <select
                        className="block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        value={formData.category}
                        onChange={e => setFormData({...formData, category: e.target.value})}
                    >
                        <option>Electronics</option>
                        <option>Fashion</option>
                        <option>Home</option>
                        <option>Sports</option>
                        <option>Toys</option>
                        <option>Other</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">Description</label>
                    <textarea
                        required
                        rows={4}
                        className="block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        value={formData.description}
                        onChange={e => setFormData({...formData, description: e.target.value})}
                        placeholder="Detailed description of your item..."
                    />
                </div>

                <div className="pt-4">
                    <button
                        type="submit"
                        disabled={isAnalyzing || !imagePreview}
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {isAnalyzing ? 'Processing...' : 'Publish Listing'}
                    </button>
                </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
