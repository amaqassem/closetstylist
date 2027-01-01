'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function AdminDashboardPage() {
    const [activeTab, setActiveTab] = useState('overview');
    const [totalUsers, setTotalUsers] = useState(125);
    const [totalItems, setTotalItems] = useState(847);
    const [avgRating, setAvgRating] = useState(4.2);

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
            {/* Admin-only Navbar */}
            <Navbar isAdmin={true} />
            
            <div className="container mx-auto px-4 py-12 max-w-7xl">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">لوحة التحكم - إدارتي</h1>

                {/* Stats Overview */}
                <div className="grid md:grid-cols-4 gap-6 mb-12">
                    {[{
                        title: 'المستخدمين',
                        value: totalUsers,
                        icon: '👥'
                    }, {
                        title: 'قطع الملابس',
                        value: totalItems,
                        icon: '👔'
                    }, {
                        title: 'التقييمات المتوسطة',
                        value: `${avgRating}/5`,
                        icon: '⭐'
                    }, {
                        title: 'المشاركات العامة',
                        value: '12',
                        icon: '🔗'
                    }].map((stat, i) => (
                        <div key={i} className="bg-white rounded-2xl shadow-xl p-6">
                            <p className="text-gray-700 mb-2">{stat.title}</p>
                            <p className="text-4xl font-bold text-emerald-600">{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* Navigation Tabs */}
                <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
                    <div className="flex gap-4 border-b border-gray-200 mb-6">
                        {[{
                            label: 'Overview',
                            icon: '📊'
                        }, {
                            label: 'Users',
                            icon: '👥'
                        }, {
                            label: 'Items',
                            icon: '👔'
                        }, {
                            label: 'Reports',
                            icon: '📈'
                        }].map((tab) => (
                            <button
                                key={tab.label}
                                onClick={() => setActiveTab(tab.label)}
                                className={`px-4 py-3 font-semibold transition-all ${
                                    activeTab === tab.label ? 
                                        'bg-emerald-600 text-white' : 
                                        'text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                <span className="text-xl">{tab.icon}</span> {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tab Content */}
                {activeTab === 'overview' && (
                    <div className="bg-white rounded-2xl shadow-xl p-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">نظرة عامة</h2>
                        <p className="text-gray-700 leading-relaxed">
                            مرحباً بك في لوحة تحكم {"خزانتي"}. هذه الإحصائيات تعكس حالة المنصة حالياً.
                        </p>
                    </div>
                )}

                {/* Recent Users Table */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">المستخدمون最近的</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="text-left py-3">الاسم</th>
                                    <th className="text-left py-3">الانضمام</th>
                                    <th className="text-left py-3">قطع الملابس</th>
                                    <th className="text-left py-3">تقييم المتوسط</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[{
                                    name: 'أحمد محمد',
                                    joined: '2024-01-15',
                                    items: '8',
                                    rating: 4.5
                                }, {
                                    name: 'سارة علي',
                                    joined: '2024-02-20',
                                    items: '12',
                                    rating: 4.8
                                }].map((user, i) => (
                                    <tr key={i} className="border-b border-gray-100">
                                        <td className="py-3 font-semibold text-gray-900">{user.name}</td>
                                        <td className="py-3 text-gray-600">{user.joined}</td>
                                        <td className="py-3 text-gray-700">{user.items}</td>
                                        <td className="py-3">{user.rating}/5</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
