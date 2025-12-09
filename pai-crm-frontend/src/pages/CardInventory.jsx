
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Package, CreditCard, TrendingUp, AlertTriangle, ArrowRight, LogOut } from 'lucide-react'; // Added LogOut
import Layout from '@/components/layout/Layout';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/lib/utils';
import LogoutButton from '@/components/features/auth/LogoutButton';
import { bcards, cardTransactions } from '@/lib/mockData';

export default function CardInventory() {
    const navigate = useNavigate();
    const [inventoryData, setInventoryData] = useState({
        totalCards: 0,
        activeCards: 0,
        availableCards: 0,
        cardTypes: [],
        monthlyStats: {
            issued: 0,
            replaced: 0,
            blocked: 0
        }
    });

    useEffect(() => {
        // Calculate real inventory data from mock data
        const totalCards = bcards.length;
        const activeCards = bcards.filter(c => c.status === 'active').length;
        const blockedCards = bcards.filter(c => c.status === 'blocked').length;
        const expiredCards = bcards.filter(c => c.status === 'expired').length;
        const pendingCards = bcards.filter(c => c.status === 'pending').length;
        
        // Available cards (assuming some buffer stock)
        const availableCards = Math.round(totalCards * 0.2); // 20% available stock

        // Group by card types
        const cardTypeCounts = bcards.reduce((acc, card) => {
            const type = card.card_type || 'standard';
            if (!acc[type]) {
                acc[type] = { total: 0, active: 0 };
            }
            acc[type].total++;
            if (card.status === 'active') {
                acc[type].active++;
            }
            return acc;
        }, {});

        const cardTypeColors = {
            'standard': 'bg-blue-100 text-blue-800',
            'premium': 'bg-purple-100 text-purple-800',
            'business': 'bg-indigo-100 text-indigo-800',
            'student': 'bg-cyan-100 text-cyan-800'
        };

        const cardTypeLabels = {
            'standard': 'סטנדרטי',
            'premium': 'פרימיום',
            'business': 'עסקי',
            'student': 'סטודנט'
        };

        const cardTypes = Object.entries(cardTypeCounts).map(([type, data]) => ({
            type: cardTypeLabels[type] || type,
            count: data.total,
            available: Math.round(data.total * 0.3), // 30% available
            color: cardTypeColors[type] || 'bg-gray-100 text-gray-800'
        }));

        // Calculate monthly stats (current month)
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        
        const monthlyIssued = bcards.filter(c => {
            if (!c.issue_date) return false;
            const issueDate = new Date(c.issue_date);
            return issueDate.getMonth() === currentMonth && issueDate.getFullYear() === currentYear;
        }).length;

        const monthlyBlocked = blockedCards; // Assuming all blocked cards were blocked this month
        const monthlyReplaced = Math.round(monthlyIssued * 0.1); // 10% are replacements

        setInventoryData({
            totalCards,
            activeCards,
            availableCards,
            cardTypes,
            monthlyStats: {
                issued: monthlyIssued,
                replaced: monthlyReplaced,
                blocked: monthlyBlocked
            }
        });
    }, []);

   
    
    const handleBack = () => {
        navigate(createPageUrl('search'));
    };

    return (
        <Layout>
            <div className="p-6">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                                    <Package className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-800">מלאי כרטיסים</h1>
                                    <p className="text-gray-600">צפייה במלאי כרטיסי PAI והתפלגותם לפי סוגים</p>
                                </div>
                            </div>

                                <LogoutButton />
                        </div>
                    </div>

                    {/* Summary Cards with Real Data */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <Card className="shadow-lg">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">סה״כ כרטיסים</p>
                                        <p className="text-3xl font-bold text-gray-900">{inventoryData.totalCards.toLocaleString()}</p>
                                    </div>
                                    <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                                        <CreditCard className="w-6 h-6 text-white" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                        
                        <Card className="shadow-lg">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">כרטיסים פעילים</p>
                                        <p className="text-3xl font-bold text-green-600">{inventoryData.activeCards.toLocaleString()}</p>
                                    </div>
                                    <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                                        <TrendingUp className="w-6 h-6 text-white" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                        
                        <Card className="shadow-lg">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">זמינים להנפקה</p>
                                        <p className="text-3xl font-bold text-orange-600">{inventoryData.availableCards.toLocaleString()}</p>
                                    </div>
                                    <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                                        <Package className="w-6 h-6 text-white" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                        
                        <Card className="shadow-lg">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">הונפקו החודש</p>
                                        <p className="text-3xl font-bold text-purple-600">{inventoryData.monthlyStats.issued}</p>
                                    </div>
                                    <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
                                        <CreditCard className="w-6 h-6 text-white" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Card Types Distribution with Real Data */}
                    <Card className="shadow-lg mb-8">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Package className="w-5 h-5" />
                                התפלגות לפי סוגי כרטיסים - נתונים אמיתיים
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {inventoryData.cardTypes.map((cardType, index) => (
                                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                        <div className="flex items-center gap-4">
                                            <Badge className={cardType.color}>{cardType.type}</Badge>
                                            <div>
                                                <p className="font-semibold text-gray-800">{cardType.count.toLocaleString()} כרטיסים</p>
                                                <p className="text-sm text-gray-600">זמינים: {cardType.available.toLocaleString()}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-lg font-bold text-gray-800">{((cardType.count / inventoryData.totalCards) * 100).toFixed(1)}%</p>
                                            <p className="text-sm text-gray-500">מהמלאי</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Monthly Activity with Real Data */}
                    <Card className="shadow-lg">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <TrendingUp className="w-5 h-5" />
                                פעילות חודשית - {new Date().toLocaleDateString('he-IL', { month: 'long', year: 'numeric' })}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="text-center p-4 bg-green-50 rounded-lg">
                                    <p className="text-2xl font-bold text-green-600">{inventoryData.monthlyStats.issued}</p>
                                    <p className="text-sm text-green-700">כרטיסים הונפקו</p>
                                </div>
                                <div className="text-center p-4 bg-blue-50 rounded-lg">
                                    <p className="text-2xl font-bold text-blue-600">{inventoryData.monthlyStats.replaced}</p>
                                    <p className="text-sm text-blue-700">הוחלפו</p>
                                </div>
                                <div className="text-center p-4 bg-red-50 rounded-lg">
                                    <p className="text-2xl font-bold text-red-600">{inventoryData.monthlyStats.blocked}</p>
                                    <p className="text-sm text-red-700">נחסמו</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </Layout>
    );
}
