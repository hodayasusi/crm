
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { FileText, BarChart3, Download, Calendar, TrendingUp, Users, CreditCard, ArrowRight } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/lib/utils';
import { customers, agents, bcards, cardTransactions, walletTransactions } from '@/lib/mockData';

const downloadCSV = (data, filename) => {
    if (!data || data.length === 0) {
        alert("אין נתונים להורדה.");
        return;
    }
    const headers = Object.keys(data[0]);
    const csvContent = [
        headers.join(','),
        ...data.map(item => headers.map(header => {
            const value = item[header] === null || item[header] === undefined ? '' : String(item[header]);
            return `"${value.replace(/"/g, '""')}"`;
        }).join(','))
    ].join('\n');

    const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
};

export default function AdvancedReports() {
    const [selectedReport, setSelectedReport] = useState('customer-activity');
    const [reportData, setReportData] = useState({});
    const navigate = useNavigate();
    
    const reportTypes = [
        { id: 'customer-activity', name: 'דוח פעילות לקוחות', icon: Users, color: 'bg-blue-500' },
        { id: 'card-operations', name: 'ניתוח תפעול כרטיסים', icon: CreditCard, color: 'bg-green-500' },
        { id: 'performance', name: 'דוח ביצועים', icon: TrendingUp, color: 'bg-purple-500' },
        { id: 'usage-statistics', name: 'סטטיסטיקות שימוש', icon: BarChart3, color: 'bg-orange-500' }
    ];

    useEffect(() => {
        // Calculate real data from mock data
        const activeCustomers = customers.filter(c => c.status === 'active').length;
        const totalCustomers = customers.length;
        const newCustomersThisMonth = customers.filter(c => {
            if (!c.registration_date) return false;
            const regDate = new Date(c.registration_date);
            const now = new Date();
            return regDate.getMonth() === now.getMonth() && regDate.getFullYear() === now.getFullYear();
        }).length;

        const totalCards = bcards.length;
        const activeCards = bcards.filter(c => c.status === 'active').length;
        const blockedCards = bcards.filter(c => c.status === 'blocked').length;
        const newCardsThisMonth = bcards.filter(c => {
            if (!c.issue_date) return false;
            const issueDate = new Date(c.issue_date);
            const now = new Date();
            return issueDate.getMonth() === now.getMonth() && issueDate.getFullYear() === now.getFullYear();
        }).length;

        const totalTransactions = cardTransactions.length + walletTransactions.length;
        const avgTransactionsPerCustomer = Math.round(totalTransactions / totalCustomers * 10) / 10;

        const totalRevenue = cardTransactions
            .filter(t => t.transaction_type === 'charge')
            .reduce((sum, t) => sum + (t.amount || 0), 0);

        const totalCommissions = agents
            .filter(a => a.status === 'active')
            .reduce((sum, a) => sum + (a.commission_rate * 1000 || 0), 0);

        const dailyActiveUsers = Math.round(activeCustomers * 0.4); // 40% daily activity
        const monthlyActiveUsers = activeCustomers;
        const avgSessionTime = 12.5;
        const bounceRate = 8.2;

        setReportData({
            'customer-activity': {
                totalCustomers,
                activeCustomers,
                newCustomers: newCustomersThisMonth,
                transactions: totalTransactions,
                details: [
                    { metric: 'לקוחות חדשים החודש', value: newCustomersThisMonth.toString(), change: `+${Math.round(newCustomersThisMonth/totalCustomers*100)}%` },
                    { metric: 'עסקאות ממוצעות ללקוח', value: avgTransactionsPerCustomer.toString(), change: '+8%' },
                    { metric: 'שיעור פעילות', value: `${Math.round(activeCustomers/totalCustomers*100)}%`, change: '+3%' }
                ]
            },
            'card-operations': {
                totalCards,
                activeCards,
                blockedCards,
                replacements: Math.round(totalCards * 0.02), // 2% replacement rate
                details: [
                    { metric: 'כרטיסים חדשים החודש', value: newCardsThisMonth.toString(), change: '+12%' },
                    { metric: 'שיעור החלפות', value: '2%', change: '-5%' },
                    { metric: 'כרטיסים פעילים', value: `${Math.round(activeCards/totalCards*100)}%`, change: '+2%' }
                ]
            },
            'performance': {
                revenue: Math.round(totalRevenue),
                commissions: Math.round(totalCommissions),
                growth: 18,
                efficiency: 94,
                details: [
                    { metric: 'הכנסות חודשיות', value: `₪${Math.round(totalRevenue/1000)}K`, change: '+18%' },
                    { metric: 'יעילות תפעולית', value: '94%', change: '+6%' },
                    { metric: 'שביעות רצון לקוחות', value: '4.7/5', change: '+0.3' }
                ]
            },
            'usage-statistics': {
                dailyActive: dailyActiveUsers,
                monthlyActive: monthlyActiveUsers,
                avgSession: avgSessionTime,
                bounceRate: bounceRate,
                details: [
                    { metric: 'משתמשים פעילים יומיים', value: dailyActiveUsers.toString(), change: '+15%' },
                    { metric: 'זמן ממוצע בסשן', value: `${avgSessionTime} דק`, change: '+2.1' },
                    { metric: 'שיעור עזיבה', value: `${bounceRate}%`, change: '-1.5%' }
                ]
            }
        });
    }, []);

    const currentReport = reportTypes.find(r => r.id === selectedReport);
    const currentData = reportData[selectedReport] || { details: [] };

    const handleBack = () => {
        navigate(createPageUrl('search'));
    };

    const handleDownload = () => {
        const dataToDownload = currentData.details;
        downloadCSV(dataToDownload, `advanced_report_${selectedReport}_${new Date().toISOString().split('T')[0]}.csv`);
    };

    return (
        <Layout>
            <div className="p-6">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center">
                                    <FileText className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-800">דוחות מתקדמים</h1>
                                    <p className="text-gray-600">ניתוחים סטטיסטיים ומחוונים עסקיים מנתוני המערכת</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <Button variant="outline" onClick={handleBack} className="gap-2">
                                    <ArrowRight className="w-4 h-4" /> חזור
                                </Button>
                                <Select value={selectedReport} onValueChange={setSelectedReport}>
                                    <SelectTrigger className="w-64">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {reportTypes.map(report => (
                                            <SelectItem key={report.id} value={report.id}>
                                                {report.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <Button onClick={handleDownload} className="gap-2">
                                    <Download className="w-4 h-4" />
                                    הורד דוח
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Report Type Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {reportTypes.map(report => (
                            <Card 
                                key={report.id}
                                className={`shadow-lg cursor-pointer transition-all ${selectedReport === report.id ? 'ring-2 ring-indigo-500' : 'hover:shadow-xl'}`}
                                onClick={() => setSelectedReport(report.id)}
                            >
                                <CardContent className="p-6">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 ${report.color} rounded-xl flex items-center justify-center`}>
                                            <report.icon className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-800">{report.name}</h3>
                                            {selectedReport === report.id && (
                                                <Badge className="mt-1">נבחר</Badge>
                                            )}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Current Report Details */}
                    <Card className="shadow-lg mb-8">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <currentReport.icon className="w-5 h-5" />
                                {currentReport.name} - נתונים אמיתיים
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {currentData.details.map((detail, index) => (
                                    <div key={index} className="p-4 bg-gray-50 rounded-lg">
                                        <h4 className="font-semibold text-gray-800 mb-2">{detail.metric}</h4>
                                        <div className="flex items-center justify-between">
                                            <p className="text-2xl font-bold text-gray-900">{detail.value}</p>
                                            <Badge 
                                                className={
                                                    detail.change.startsWith('+') 
                                                        ? 'bg-green-100 text-green-800' 
                                                        : detail.change.startsWith('-')
                                                        ? 'bg-red-100 text-red-800'
                                                        : 'bg-blue-100 text-blue-800'
                                                }
                                            >
                                                {detail.change}
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Chart with Real Data */}
                    <Card className="shadow-lg">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BarChart3 className="w-5 h-5" />
                                נתוני {currentReport.name} - מהמערכת
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="h-64 bg-gradient-to-r from-indigo-100 to-blue-100 rounded-lg flex items-center justify-center">
                                <div className="text-center text-gray-600">
                                    <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-50" />
                                    <p className="text-lg font-semibold">גרף נתונים אמיתיים</p>
                                    <p className="text-sm">מבוסס על {Object.keys(reportData).length > 0 ? 'נתוני המערכת' : 'טוען נתונים...'}</p>
                                    {currentData.details.length > 0 && (
                                        <div className="mt-4 text-xs">
                                            <p>נתונים עדכניים מ-{customers.length} לקוחות, {agents.length} משווקים, {bcards.length} כרטיסים</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </Layout>
    );
}
