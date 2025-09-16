"use client";

import * as React from "react";
import { 
  Area, 
  AreaChart, 
  Bar, 
  BarChart, 
  Legend, 
  Line, 
  LineChart, 
  ReferenceLine, 
  ResponsiveContainer, 
  Tooltip, 
  XAxis, 
  YAxis 
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertTriangle, ArrowDown, ArrowUp, Briefcase, CheckCircle, Clock, Star, Trophy, UserCheck, TrendingUp } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

// --- Mock Data ---

// Broker Data
const brokerPerformanceData = [
  { name: "Anita Patel", issuesResolved: 35, avgRating: 4.9 },
  { name: "Rajesh Kumar", issuesResolved: 28, avgRating: 4.8 },
  { name: "Priya Sharma", issuesResolved: 22, avgRating: 4.5 },
  { name: "Mohammad Ali", issuesResolved: 15, avgRating: 4.2 },
];
const brokerWeeklyTrends = [ { week: "Week 1", reports: 15, resolutions: 12 }, { week: "Week 2", reports: 18, resolutions: 16 }, { week: "Week 3", reports: 14, resolutions: 13 }, { week: "Week 4", reports: 22, resolutions: 20 }, ];
const brokerResponseTimes = [ { month: "Jan", time: 2.2 }, { month: "Feb", time: 2.1 }, { month: "Mar", time: 1.8 }, { month: "Apr", time: 2.0 }, { month: "May", time: 1.9 }, { month: "Jun", time: 1.6 }, ];

// Employee Data
const employeePerformanceData = [
    { name: "Sanjay Gupta", department: "Public Works", issuesResolved: 42, avgRating: 4.7 },
    { name: "Meera Reddy", department: "Electrical", issuesResolved: 38, avgRating: 4.6 },
    { name: "Amit Kumar", department: "Sanitation", issuesResolved: 31, avgRating: 4.4 },
    { name: "Sunita Rao", department: "Water Dept.", issuesResolved: 25, avgRating: 4.3 },
];
const employeeWeeklyTrends = [ { week: "Week 1", reports: 30, resolutions: 24 }, { week: "Week 2", reports: 32, resolutions: 28 }, { week: "Week 3", reports: 28, resolutions: 26 }, { week: "Week 4", reports: 38, resolutions: 35 }, ];
const employeeResponseTimes = [ { month: "Jan", time: 4.2 }, { month: "Feb", time: 4.1 }, { month: "Mar", time: 3.8 }, { month: "Apr", time: 4.1 }, { month: "May", time: 3.9 }, { month: "Jun", time: 3.6 }, ];


// --- Reusable Helper Components ---

const StatCard = ({ title, value, change, changeType, icon: Icon, iconColor }: {
  title: string; value: string; change: string; changeType: 'positive' | 'negative'; icon: React.ElementType; iconColor?: string;
}) => (
  <Card className="bg-card/60 backdrop-blur-sm border hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className={cn("h-4 w-4 text-muted-foreground", iconColor)} />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className={cn("text-xs flex items-center gap-1", changeType === 'positive' ? 'text-green-500' : 'text-red-500')}>
        {changeType === 'positive' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
        {change}
      </p>
    </CardContent>
  </Card>
);

const TopPerformerCard = ({ performer }: { performer: { name: string, issuesResolved: number, avgRating: number } }) => (
    <Card className="lg:col-span-1 bg-card/80">
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-yellow-500 text-xl"><Trophy className="h-6 w-6 text-yellow-500" />Top Performer !</CardTitle>
            <CardDescription>This month's most valuable contributor.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4 text-center">
            <Avatar className="h-24 w-24"><AvatarFallback className="text-3xl">{performer.name.charAt(0)}</AvatarFallback></Avatar>
            <h3 className="text-2xl font-bold">{performer.name}</h3>
            <div className="flex gap-6">
                <div className="text-center"><p className="text-2xl font-bold">{performer.issuesResolved}</p><p className="text-xs text-muted-foreground">Issues Resolved</p></div>
                <div className="text-center"><p className="text-2xl font-bold flex items-center justify-center gap-1">{performer.avgRating}<Star className="h-5 w-5 text-yellow-400" /></p><p className="text-xs text-muted-foreground">Avg. Rating</p></div>
            </div>
        </CardContent>
    </Card>
);

const PerformanceTable = ({ data, userType }: { data: any[], userType: 'Broker' | 'Employee' }) => (
    <Card className="lg:col-span-2 bg-card/80">
        <CardHeader>
            {/* START: MODIFIED CardTitle */}
            <CardTitle className="flex items-center gap-2 text-green-500 text-xl">
                <TrendingUp className="h-5 w-5" />
                {userType} Performance Leaderboard
            </CardTitle>
            {/* END: MODIFIED CardTitle */}
            <CardDescription>Ranking based on issues resolved and ratings.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader><TableRow><TableHead>Rank</TableHead><TableHead>Name</TableHead>{userType === 'Employee' && <TableHead>Department</TableHead>}<TableHead className="text-right">Issues Resolved</TableHead><TableHead className="text-right">Avg. Rating</TableHead></TableRow></TableHeader>
                <TableBody>
                    {data.map((item, index) => (
                        <TableRow key={item.name}>
                            <TableCell className="font-bold">#{index + 1}</TableCell>
                            <TableCell>{item.name}</TableCell>
                            {userType === 'Employee' && <TableCell>{item.department}</TableCell>}
                            <TableCell className="text-right">{item.issuesResolved}</TableCell>
                            <TableCell className="text-right flex justify-end items-center gap-1">{item.avgRating.toFixed(1)} <Star className="h-4 w-4 text-yellow-400" /></TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
    </Card>
);

// --- Main Page Component ---
export default function AnalyticsPage() {
  const sortedBrokers = [...brokerPerformanceData].sort((a, b) => b.issuesResolved - a.issuesResolved);
  const topBroker = sortedBrokers[0];
  const sortedEmployees = [...employeePerformanceData].sort((a, b) => b.issuesResolved - a.issuesResolved);
  const topEmployee = sortedEmployees[0];

  return (
    <div className="flex flex-col gap-8">
      <Tabs defaultValue="brokers" className="w-full">
        {/* === START: REPLACE THIS ENTIRE DIV === */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-br from-blue-700 to-green-500 bg-clip-text text-transparent">Data Insights</h1>
            <p className="text-muted-foreground">
              Performance insights for brokers and municipal employees.
            </p>
          </div>
          <TabsList className="grid w-full grid-cols-2 md:w-[400px] bg-green-100/50 dark:bg-green-900/20 p-1 rounded-full h-10">
            <TabsTrigger 
              value="brokers" 
              className="rounded-full data-[state=active]:bg-background data-[state=active]:text-green-600 data-[state=active]:shadow-md text-muted-foreground"
            >
              <UserCheck className="mr-2 h-4 w-4"/> Broker Analytics
            </TabsTrigger>
            <TabsTrigger 
              value="employees"
              className="rounded-full data-[state=active]:bg-background data-[state=active]:text-green-600 data-[state=active]:shadow-md text-muted-foreground"
            >
              <Briefcase className="mr-2 h-4 w-4"/> Employee Analytics
            </TabsTrigger>
          </TabsList>
        </div>
        {/* === END: REPLACE THIS ENTIRE DIV === */}

        <TabsContent value="brokers" className="mt-6 space-y-8">
            {/* Broker KPI Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard title="Active Brokers" value="4" change="+1 this month" changeType="positive" icon={UserCheck} iconColor="text-green-500" />
                <StatCard title="Avg. Broker Response" value="28 hrs" change="-2 hrs" changeType="positive" icon={Clock} iconColor="text-blue-500" />
                <StatCard title="Avg. Broker Rating" value="4.6/5.0" change="+0.1" changeType="positive" icon={Star} iconColor="text-yellow-500" />
                <StatCard title="Pending Applications" value="47" change="+5" changeType="negative" icon={AlertTriangle} iconColor="text-orange-500" />
            </div>
            {/* Broker Gamification */}
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <TopPerformerCard performer={topBroker} />
                <PerformanceTable data={sortedBrokers} userType="Broker" />
            </div>
             {/* Broker Trend Charts */}
            <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
                <Card className="bg-card/60 backdrop-blur-sm border hover:shadow-lg hover:-translate-y-1 transition-all duration-300"><CardHeader><CardTitle>Broker Weekly Trends</CardTitle><CardDescription>Reports vs resolutions handled by brokers.</CardDescription></CardHeader><CardContent><ResponsiveContainer width="100%" height={300}><AreaChart data={brokerWeeklyTrends}><XAxis dataKey="week" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} /><YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} /><Tooltip /><Legend /><Area type="monotone" dataKey="reports" name="Reports" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} /><Area type="monotone" dataKey="resolutions" name="Resolutions" stroke="#22c55e" fill="#22c55e" fillOpacity={0.4} /></AreaChart></ResponsiveContainer></CardContent></Card>
                <Card className="bg-card/60 backdrop-blur-sm border hover:shadow-lg hover:-translate-y-1 transition-all duration-300"><CardHeader><CardTitle>Broker Response Time</CardTitle><CardDescription>Average response time vs target goal.</CardDescription></CardHeader><CardContent><ResponsiveContainer width="100%" height={300}><LineChart data={brokerResponseTimes}><XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} /><YAxis domain={[0, 5]} stroke="#888888" fontSize={12} tickLine={false} axisLine={false} /><Tooltip /><Legend /><Line type="monotone" dataKey="time" name="Avg Time (hrs)" stroke="#3b82f6" /><ReferenceLine y={2} label="Target" stroke="red" strokeDasharray="3 3" /></LineChart></ResponsiveContainer></CardContent></Card>
            </div>
        </TabsContent>

        <TabsContent value="employees" className="mt-6 space-y-8">
            {/* Employee KPI Cards */}
             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard title="Active Employees" value="42" change="+3 this month" changeType="positive" icon={UserCheck} iconColor="text-green-500" />
                <StatCard title="Avg. Employee Response" value="4.1 hrs" change="-0.2 hrs" changeType="positive" icon={Clock} iconColor="text-blue-500" />
                <StatCard title="Avg. Employee Rating" value="4.5/5.0" change="+0.1" changeType="positive" icon={Star} iconColor="text-yellow-500" />
                <StatCard title="Overdue Tasks" value="12" change="+2" changeType="negative" icon={AlertTriangle} iconColor="text-orange-500" />
            </div>
            {/* Employee Gamification */}
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <TopPerformerCard performer={topEmployee} />
                <PerformanceTable data={sortedEmployees} userType="Employee" />
            </div>
             {/* Employee Trend Charts */}
            <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
                <Card className="bg-card/60 backdrop-blur-sm border hover:shadow-lg hover:-translate-y-1 transition-all duration-300"><CardHeader><CardTitle>Employee Weekly Trends</CardTitle><CardDescription>Reports vs resolutions handled by employees.</CardDescription></CardHeader><CardContent><ResponsiveContainer width="100%" height={300}><AreaChart data={employeeWeeklyTrends}><XAxis dataKey="week" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} /><YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} /><Tooltip /><Legend /><Area type="monotone" dataKey="reports" name="Reports" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} /><Area type="monotone" dataKey="resolutions" name="Resolutions" stroke="#22c55e" fill="#22c55e" fillOpacity={0.4} /></AreaChart></ResponsiveContainer></CardContent></Card>
                <Card className="bg-card/60 backdrop-blur-sm border hover:shadow-lg hover:-translate-y-1 transition-all duration-300"><CardHeader><CardTitle>Employee Response Time</CardTitle><CardDescription>Average response time vs target goal.</CardDescription></CardHeader><CardContent><ResponsiveContainer width="100%" height={300}><LineChart data={employeeResponseTimes}><XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} /><YAxis domain={[0, 8]} stroke="#888888" fontSize={12} tickLine={false} axisLine={false} /><Tooltip /><Legend /><Line type="monotone" dataKey="time" name="Avg Time (hrs)" stroke="#3b82f6" /><ReferenceLine y={4} label="Target" stroke="red" strokeDasharray="3 3" /></LineChart></ResponsiveContainer></CardContent></Card>
            </div>
        </TabsContent>
      </Tabs>
      
    </div>
  );
}
