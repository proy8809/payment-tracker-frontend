<script setup lang="ts">
import { ref } from 'vue'
import { Line, Pie } from 'vue-chartjs'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js'
import {
    Wallet,
    LayoutDashboard,
    BookOpen,
    Settings,
    LogOut,
    Menu,
    TrendingUp,
    TrendingDown,
    Bell,
    AlertTriangle,
    X,
} from '@lucide/vue'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend, Filler)

const sidebarOpen = ref(false)

const period = ref<'week' | 'pay-period' | 'month'>('week')

const COLORS = {
    teal: '#0d9488',
    green: '#16a34a',
    red: '#dc2626',
    blue: '#2563eb',
    purple: '#7c3aed',
    orange: '#ea580c',
    slate: '#64748b',
}

const trendData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
        {
            label: 'Income',
            data: [3850, 4100, 3780, 4230, 4450, 4100, 3980, 4560, 4230, 4780, 4450, 4230],
            borderColor: COLORS.green,
            backgroundColor: 'rgba(22, 163, 74, 0.08)',
            fill: true,
            tension: 0.35,
            pointRadius: 4,
            pointBackgroundColor: COLORS.green,
        },
        {
            label: 'Expenses',
            data: [1850, 2100, 1950, 2150, 2400, 2200, 2050, 2350, 2150, 2500, 2300, 2150],
            borderColor: COLORS.red,
            backgroundColor: 'rgba(220, 38, 38, 0.08)',
            fill: true,
            tension: 0.35,
            pointRadius: 4,
            pointBackgroundColor: COLORS.red,
        },
    ],
}

const trendOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            labels: { usePointStyle: true, padding: 16, boxWidth: 8 },
        },
    },
    scales: {
        x: { grid: { display: false } },
        y: {
            grid: { color: 'rgba(0,0,0,0.05)' },
            ticks: {
                callback: (value: string | number) => '$' + Number(value).toLocaleString(),
            },
        },
    },
    interaction: { intersect: false, mode: 'index' as const },
}

const pieWeekData = {
    labels: ['Groceries', 'Dining Out', 'Transport', 'Entertainment', 'Utilities'],
    datasets: [
        {
            data: [180, 98, 65, 45, 82],
            backgroundColor: [COLORS.teal, COLORS.orange, COLORS.blue, COLORS.purple, COLORS.slate],
        },
    ],
}

const pieMonthData = {
    labels: ['Groceries', 'Dining Out', 'Transport', 'Entertainment', 'Utilities'],
    datasets: [
        {
            data: [720, 345, 260, 210, 320],
            backgroundColor: [COLORS.teal, COLORS.orange, COLORS.blue, COLORS.purple, COLORS.slate],
        },
    ],
}

const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            labels: { usePointStyle: true, padding: 16, boxWidth: 8 },
        },
    },
}

const alerts = [
    {
        level: 'red' as const,
        title: 'Groceries exceeded limit',
        description: 'Spent $345.00 of $300.00 budget — exceeded by $45.00 this month',
        date: 'Today',
    },
    {
        level: 'amber' as const,
        title: 'Dining Out exceeded limit',
        description: 'Spent $98.50 of $75.00 budget — exceeded by $23.50 this week',
        date: 'Yesterday',
    },
    {
        level: 'amber' as const,
        title: 'Entertainment exceeded limit',
        description: 'Spent $210.00 of $150.00 budget — exceeded by $60.00 this month',
        date: '2 days ago',
    },
]
</script>

<template>
    <div class="min-h-screen bg-gray-50 flex overflow-hidden">
        <!-- Mobile sidebar backdrop -->
        <div
            v-if="sidebarOpen"
            class="fixed inset-0 bg-black/40 z-20 lg:hidden transition-opacity"
            @click="sidebarOpen = false"
        ></div>

        <!-- Mobile sidebar -->
        <aside
            v-if="sidebarOpen"
            class="fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 flex flex-col lg:hidden transition-transform duration-200"
        >
            <div class="h-16 flex items-center justify-between px-6 border-b border-gray-200">
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
                        <Wallet class="w-4 h-4 text-white" />
                    </div>
                    <span class="font-bold text-gray-900">Payment Tracker</span>
                </div>
                <button class="lg:hidden p-1 rounded text-gray-500 hover:bg-gray-100 cursor-pointer" @click="sidebarOpen = false">
                    <X class="w-5 h-5" />
                </button>
            </div>

            <nav class="flex-1 px-3 py-4 space-y-1">
                <router-link to="/dashboard" class="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-teal-50 text-teal-700 font-medium">
                    <LayoutDashboard class="w-5 h-5" />
                    Overview
                </router-link>
                <a href="#" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition">
                    <BookOpen class="w-5 h-5" />
                    Ledger
                </a>
                <a href="#" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition">
                    <Settings class="w-5 h-5" />
                    Configuration
                </a>
            </nav>

            <div class="px-3 py-4 border-t border-gray-200">
                <a href="#" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-red-50 hover:text-red-600 transition">
                    <LogOut class="w-5 h-5" />
                    Sign Out
                </a>
            </div>
        </aside>

        <!-- Desktop sidebar (always visible) -->
        <aside class="hidden lg:flex lg:flex-col w-64 bg-white border-r border-gray-200 shrink-0">
            <div class="h-16 flex items-center gap-3 px-6 border-b border-gray-200">
                <div class="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
                    <Wallet class="w-4 h-4 text-white" />
                </div>
                <span class="font-bold text-gray-900">Payment Tracker</span>
            </div>

            <nav class="flex-1 px-3 py-4 space-y-1">
                <router-link to="/dashboard" class="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-teal-50 text-teal-700 font-medium">
                    <LayoutDashboard class="w-5 h-5" />
                    Overview
                </router-link>
                <a href="#" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition">
                    <BookOpen class="w-5 h-5" />
                    Ledger
                </a>
                <a href="#" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition">
                    <Settings class="w-5 h-5" />
                    Configuration
                </a>
            </nav>

            <div class="px-3 py-4 border-t border-gray-200">
                <a href="#" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-red-50 hover:text-red-600 transition">
                    <LogOut class="w-5 h-5" />
                    Sign Out
                </a>
            </div>
        </aside>

        <!-- Main content -->
        <div class="flex-1 flex flex-col min-w-0">
            <header class="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-6 shrink-0">
                <div class="flex items-center gap-3">
                    <button class="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 cursor-pointer" @click="sidebarOpen = true">
                        <Menu class="w-5 h-5" />
                    </button>
                    <h1 class="text-lg font-semibold text-gray-900">Overview</h1>
                </div>
                <div class="flex items-center gap-3">
                    <span class="text-sm text-gray-500 hidden sm:block">Hello,</span>
                    <span class="text-sm font-medium text-gray-900">Alex Johnson</span>
                    <div class="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center text-sm font-medium">
                        AJ
                    </div>
                </div>
            </header>

            <main class="flex-1 overflow-y-auto p-4 lg:p-6 space-y-6">
                <!-- Stat cards -->
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div class="bg-white rounded-xl border border-gray-200 p-5">
                        <div class="flex items-center justify-between mb-3">
                            <span class="text-sm font-medium text-gray-500">Balance</span>
                            <div class="w-9 h-9 bg-teal-100 rounded-lg flex items-center justify-center">
                                <Wallet class="w-5 h-5 text-teal-600" />
                            </div>
                        </div>
                        <p class="text-2xl font-bold text-gray-900">$12,430.00</p>
                        <p class="text-xs text-green-600 mt-1">+2.5% from last period</p>
                    </div>

                    <div class="bg-white rounded-xl border border-gray-200 p-5">
                        <div class="flex items-center justify-between mb-3">
                            <span class="text-sm font-medium text-gray-500">Income</span>
                            <div class="w-9 h-9 bg-green-100 rounded-lg flex items-center justify-center">
                                <TrendingUp class="w-5 h-5 text-green-600" />
                            </div>
                        </div>
                        <p class="text-2xl font-bold text-gray-900">$4,230.00</p>
                        <p class="text-xs text-gray-500 mt-1">This month</p>
                    </div>

                    <div class="bg-white rounded-xl border border-gray-200 p-5">
                        <div class="flex items-center justify-between mb-3">
                            <span class="text-sm font-medium text-gray-500">Expenses</span>
                            <div class="w-9 h-9 bg-red-100 rounded-lg flex items-center justify-center">
                                <TrendingDown class="w-5 h-5 text-red-600" />
                            </div>
                        </div>
                        <p class="text-2xl font-bold text-gray-900">$2,150.00</p>
                        <p class="text-xs text-gray-500 mt-1">This month</p>
                    </div>
                </div>

                <!-- Period toggle + Line chart -->
                <div class="bg-white rounded-xl border border-gray-200 p-5">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                        <h2 class="text-base font-semibold text-gray-900">Income vs Expenses</h2>
                        <div class="flex gap-1">
                            <button
                                class="px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer"
                                :class="period === 'week' ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 transition'"
                                @click="period = 'week'"
                            >Week</button>
                            <button
                                class="px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer"
                                :class="period === 'pay-period' ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 transition'"
                                @click="period = 'pay-period'"
                            >Pay Period</button>
                            <button
                                class="px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer"
                                :class="period === 'month' ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 transition'"
                                @click="period = 'month'"
                            >Month</button>
                        </div>
                    </div>
                    <div class="relative" style="height: 280px;">
                        <Line :data="trendData" :options="trendOptions" />
                    </div>
                </div>

                <!-- Pie charts -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div class="bg-white rounded-xl border border-gray-200 p-5">
                        <h2 class="text-base font-semibold text-gray-900 mb-1">Expenses by Category</h2>
                        <p class="text-xs text-gray-500 mb-3">This week</p>
                        <div class="relative mx-auto" style="height: 240px; max-width: 320px;">
                            <Pie :data="pieWeekData" :options="chartOptions" />
                        </div>
                    </div>
                    <div class="bg-white rounded-xl border border-gray-200 p-5">
                        <h2 class="text-base font-semibold text-gray-900 mb-1">Expenses by Category</h2>
                        <p class="text-xs text-gray-500 mb-3">This month</p>
                        <div class="relative mx-auto" style="height: 240px; max-width: 320px;">
                            <Pie :data="pieMonthData" :options="chartOptions" />
                        </div>
                    </div>
                </div>

                <!-- Alerts -->
                <div class="bg-white rounded-xl border border-gray-200 p-5">
                    <div class="flex items-center gap-2 mb-4">
                        <Bell class="w-5 h-5 text-amber-500" />
                        <h2 class="text-base font-semibold text-gray-900">Alerts</h2>
                    </div>
                    <div class="space-y-3">
                        <div
                            v-for="alert in alerts"
                            :key="alert.title"
                            class="flex items-start gap-3 p-3 rounded-lg border"
                            :class="alert.level === 'red' ? 'bg-red-50 border-red-100' : 'bg-amber-50 border-amber-100'"
                        >
                            <AlertTriangle
                                class="w-5 h-5 shrink-0 mt-0.5"
                                :class="alert.level === 'red' ? 'text-red-500' : 'text-amber-500'"
                            />
                            <div class="flex-1 min-w-0">
                                <p class="text-sm font-medium" :class="alert.level === 'red' ? 'text-red-800' : 'text-amber-800'">{{ alert.title }}</p>
                                <p class="text-xs mt-0.5" :class="alert.level === 'red' ? 'text-red-600' : 'text-amber-600'">{{ alert.description }}</p>
                            </div>
                            <span class="text-xs shrink-0" :class="alert.level === 'red' ? 'text-red-500' : 'text-amber-500'">{{ alert.date }}</span>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    </div>
</template>
