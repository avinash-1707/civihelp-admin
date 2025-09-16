"use client";

import * as React from "react";
import {
  Users,
  CheckCircle2,
  Clock,
  XCircle,
  Search,
  Filter,
  Eye,
  FilePenLine,
  Trash2,
  MoreHorizontal,
  ArrowUp,
  ArrowDown
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

// --- Mock Data ---
const brokerApplicationsData = [
  { name: "Rajesh Kumar", age: 34, qualification: "Civil Engineering Diploma", specialization: "Road Construction", kycStatus: "verified", approvalStatus: "approved", submitted: "1/15/2024", },
  { name: "Priya Sharma", age: 29, qualification: "B.Tech Civil Engineering", specialization: "Water Management", kycStatus: "verified", approvalStatus: "pending", submitted: "1/20/2024", },
  { name: "Mohammad Ali", age: 42, qualification: "ITI Electrical", specialization: "Street Lighting", kycStatus: "pending", approvalStatus: "pending", submitted: "1/22/2024", },
  { name: "Anita Patel", age: 31, qualification: "Diploma in Public Health", specialization: "Waste Management", kycStatus: "verified", approvalStatus: "rejected", submitted: "1/10/2024", },
  { name: "Suresh Gupta", age: 38, qualification: "Masters in Urban Planning", specialization: "Road Construction", kycStatus: "verified", approvalStatus: "approved", submitted: "2/05/2024", },
  { name: "Deepika Singh", age: 26, qualification: "B.Arch", specialization: "Waste Management", kycStatus: "pending", approvalStatus: "pending", submitted: "2/12/2024", },
];

// --- Helper Components ---

const StatCard = ({ title, value, change, changeType, icon: Icon, iconColor }: {
  title: string; value: string; change: string; changeType: 'positive' | 'negative'; icon: React.ElementType; iconColor?: string;
}) => (
  <Card className="bg-card/60 backdrop-blur-sm border hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-lg font-medium">{title}</CardTitle>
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

const statusStyles = {
  verified: "bg-blue-100 text-blue-800 border-blue-200",
  pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  approved: "bg-green-100 text-green-800 border-green-200",
  rejected: "bg-red-100 text-red-800 border-red-200",
};

// --- Main Page Component ---
export default function BrokerManagementPage() {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");

  const filteredBrokers = React.useMemo(() => {
    let brokers = brokerApplicationsData;
    if (statusFilter !== "all") {
      brokers = brokers.filter(b => b.approvalStatus === statusFilter);
    }
    if (searchTerm) {
      brokers = brokers.filter(b => b.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    return brokers;
  }, [searchTerm, statusFilter]);
  
  const stats = React.useMemo(() => ({
      total: brokerApplicationsData.length,
      approved: brokerApplicationsData.filter(b => b.approvalStatus === 'approved').length,
      pending: brokerApplicationsData.filter(b => b.approvalStatus === 'pending').length,
      rejected: brokerApplicationsData.filter(b => b.approvalStatus === 'rejected').length,
  }), []);


  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-br from-blue-700 to-green-500 bg-clip-text text-transparent">Broker Management</h1>
        <p className="text-muted-foreground">Manage and approve contractor applications</p>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Applications" value={stats.total.toString()} change="+15 this month" changeType="positive" icon={Users} iconColor="text-primary"/>
        <StatCard title="Approved" value={stats.approved.toString()} change="+10 this month" changeType="positive" icon={CheckCircle2} iconColor="text-green-500"/>
        <StatCard title="Pending" value={stats.pending.toString()} change="-2 this month" changeType="negative" icon={Clock} iconColor="text-yellow-500"/>
        <StatCard title="Rejected" value={stats.rejected.toString()} change="+3 this month" changeType="negative" icon={XCircle} iconColor="text-red-500"/>
      </div>

      {/* Broker Applications Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <CardTitle className="text-xl font-bold">Broker Applications</CardTitle>
              <CardDescription>Review and manage contractor applications.</CardDescription>
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="relative flex-grow">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input type="search" placeholder="Search by name..." className="pl-8 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="h-9 gap-1 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2">
                    <Filter className="h-3.5 w-3.5" />
                    <span>Filter</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuRadioGroup value={statusFilter} onValueChange={setStatusFilter}>
                    <DropdownMenuRadioItem value="all">All</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="approved">Approved</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="pending">Pending</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="rejected">Rejected</DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-lg font-semibold ">Name</TableHead>
                <TableHead className="text-lg font-semibold ">Qualification</TableHead>
                <TableHead className="text-lg font-semibold ">Specialization</TableHead>
                <TableHead className="text-lg font-semibold ">KYC Status</TableHead>
                <TableHead className="text-lg font-semibold ">Approval Status</TableHead>
                <TableHead className="text-lg font-semibold ">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBrokers.map((app) => (
                <TableRow key={app.name}>
                  <TableCell className="font-medium">{app.name}</TableCell>
                  <TableCell>{app.qualification}</TableCell>
                  <TableCell>{app.specialization}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn(statusStyles[app.kycStatus as keyof typeof statusStyles])}>{app.kycStatus}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn(statusStyles[app.approvalStatus as keyof typeof statusStyles])}>{app.approvalStatus}</Badge>
                  </TableCell>
                  <TableCell>
                     <DropdownMenu>
                        <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                           <DropdownMenuItem><Eye className="mr-2 h-4 w-4" />View Details</DropdownMenuItem>
                           <DropdownMenuItem><FilePenLine className="mr-2 h-4 w-4" />Edit Application</DropdownMenuItem>
                           <DropdownMenuSeparator />
                           <DropdownMenuItem className="text-red-600"><Trash2 className="mr-2 h-4 w-4" />Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                     </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

