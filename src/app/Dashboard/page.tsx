"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import {
  Users,
  CheckCircle2,
  Clock,
  Briefcase,
  AlertTriangle,
  ClipboardCheck,
  RadioTower,
  Filter,
  ThumbsUp,
  User as UserIcon,
  Search, // Import the Search icon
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input"; // Import the Input component
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { cn } from "@/lib/utils";

// Import Leaflet and MarkerCluster CSS
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";

// Import the shared Issue type
import { Issue } from "@/types";

import {
  //... other icons
  ArrowUp,
  ArrowDown,
} from "lucide-react";

// --- Mock Data ---
const issuesData: Issue[] = [
  {
    id: "ISSUE-001",
    position: [23.168, 79.932],
    title: "Pothole on Main Street",
    location: "Near City Park Entrance",
    category: "Roads",
    status: "In Progress",
    priority: "High",
    upvotes: 12,
    reporter: { name: "Ravi Kumar", type: "Citizen" },
    creationTimestamp: "2024-09-13 10:30 AM",
    photoUrl: "https://placehold.co/600x400/dbeafe/4c6ef5?text=Pothole",
    description:
      "A large pothole has formed on the main road near the city park entrance, causing traffic delays and potential vehicle damage.",
    department: "Public Works",
    statusUpdates: [
      {
        status: "Reported",
        by: "Ravi Kumar",
        timestamp: "2024-09-13 10:30 AM",
      },
      {
        status: "Under Review",
        by: "Admin User",
        timestamp: "2024-09-13 02:15 PM",
      },
    ],
  },
  {
    id: "ISSUE-002",
    position: [23.175, 79.945],
    title: "Street Light Outage",
    location: "Corner of 5th and Elm",
    category: "Electrical",
    status: "In Progress",
    priority: "Medium",
    upvotes: 5,
    reporter: { name: "WhatsApp Bot", type: "Bot" },
    creationTimestamp: "2024-09-12 08:00 AM",
    photoUrl: "https://placehold.co/600x400/fef9c3/f59e0b?text=No+Light",
    description:
      "The street light on the corner of 5th and Elm has been out for three days.",
    department: "Electrical",
    statusUpdates: [
      {
        status: "Reported",
        by: "WhatsApp Bot",
        timestamp: "2024-09-12 08:00 AM",
      },
      {
        status: "Assigned",
        by: "Admin User",
        timestamp: "2024-09-12 09:00 AM",
      },
    ],
  },
  {
    id: "ISSUE-003",
    position: [23.16, 79.938],
    title: "Waste Collection Missed",
    location: "Bluebell Apartments",
    category: "Sanitation",
    status: "Resolved",
    priority: "Low",
    upvotes: 2,
    reporter: { name: "Anita Desai", type: "Citizen" },
    creationTimestamp: "2024-09-11 09:00 AM",
    photoUrl: "https://placehold.co/600x400/dcfce7/22c55e?text=Waste",
    description:
      "Waste bins were not collected on the scheduled day for our neighborhood.",
    department: "Sanitation",
    statusUpdates: [
      {
        status: "Reported",
        by: "Anita Desai",
        timestamp: "2024-09-11 09:00 AM",
      },
      {
        status: "Resolved",
        by: "Admin User",
        timestamp: "2024-09-11 11:00 AM",
      },
    ],
  },
  {
    id: "ISSUE-004",
    position: [23.171, 79.952],
    title: "Leaking Water Pipe",
    location: "Sadar Bazaar Main Road",
    category: "Water Supply",
    status: "Open",
    priority: "High",
    upvotes: 25,
    reporter: { name: "Vikram Singh", type: "Citizen" },
    creationTimestamp: "2024-09-13 11:00 AM",
    photoUrl: "https://placehold.co/600x400/dbeafe/4c6ef5?text=Leak",
    description:
      "Major water leak on the main road in Sadar Bazaar, causing significant waterlogging.",
    department: "Water Department",
    statusUpdates: [
      {
        status: "Reported",
        by: "Vikram Singh",
        timestamp: "2024-09-13 11:00 AM",
      },
    ],
  },
  {
    id: "ISSUE-005",
    position: [23.155, 79.925],
    title: "Broken Park Bench",
    location: "Rani Durgavati Park",
    category: "Public Parks",
    status: "In Progress",
    priority: "Low",
    upvotes: 3,
    reporter: { name: "Telegram Bot", type: "Bot" },
    creationTimestamp: "2024-09-12 03:45 PM",
    photoUrl: "https://placehold.co/600x400/dcfce7/22c55e?text=Broken+Bench",
    description:
      "A bench near the fountain in Rani Durgavati Park is broken and poses a safety risk.",
    department: "Public Works",
    statusUpdates: [
      {
        status: "Reported",
        by: "Telegram Bot",
        timestamp: "2024-09-12 03:45 PM",
      },
    ],
  },
  {
    id: "ISSUE-006",
    position: [23.18, 79.93],
    title: "Faded Road Markings",
    location: "Gorakhpur Crossing",
    category: "Roads",
    status: "Open",
    priority: "Medium",
    upvotes: 8,
    reporter: { name: "Priya Gupta", type: "Citizen" },
    creationTimestamp: "2024-09-14 09:20 AM",
    photoUrl: "https://placehold.co/600x400/fef9c3/f59e0b?text=Faded+Lines",
    description:
      "Lane markings and zebra crossings are faded completely at the Gorakhpur crossing, making it unsafe for pedestrians.",
    department: "Public Works",
    statusUpdates: [
      {
        status: "Reported",
        by: "Priya Gupta",
        timestamp: "2024-09-14 09:20 AM",
      },
    ],
  },
  {
    id: "ISSUE-007",
    position: [23.165, 79.928],
    title: "Garbage Overflow",
    location: "Civic Center Bus Stop",
    category: "Sanitation",
    status: "Open",
    priority: "Medium",
    upvotes: 15,
    reporter: { name: "Sunita Sharma", type: "Citizen" },
    creationTimestamp: "2024-09-14 11:00 AM",
    photoUrl: "https://placehold.co/600x400/dcfce7/22c55e?text=Overflow",
    description:
      "The public dustbin at the Civic Center bus stop is overflowing.",
    department: "Sanitation",
    statusUpdates: [
      {
        status: "Reported",
        by: "Sunita Sharma",
        timestamp: "2024-09-14 11:00 AM",
      },
    ],
  },
  {
    id: "ISSUE-008",
    position: [23.178, 79.955],
    title: "Faulty Traffic Signal",
    location: "Teen Patti Chowk",
    category: "Electrical",
    status: "Open",
    priority: "High",
    upvotes: 30,
    reporter: { name: "Traffic Police Bot", type: "Bot" },
    creationTimestamp: "2024-09-14 01:00 PM",
    photoUrl: "https://placehold.co/600x400/dbeafe/4c6ef5?text=Signal+Fail",
    description: "The traffic signal at Teen Patti Chowk is stuck on red.",
    department: "Electrical",
    statusUpdates: [
      {
        status: "Reported",
        by: "Traffic Police Bot",
        timestamp: "2024-09-14 01:00 PM",
      },
    ],
  },
  {
    id: "ISSUE-009",
    position: [23.159, 79.948],
    title: "Stray Animal Menace",
    location: "Community Park Sector C",
    category: "Public Parks",
    status: "Open",
    priority: "Low",
    upvotes: 4,
    reporter: { name: "Karan Verma", type: "Citizen" },
    creationTimestamp: "2024-09-13 10:00 AM",
    photoUrl: "https://placehold.co/600x400/dcfce7/22c55e?text=Strays",
    description: "Stray dogs are causing a nuisance in the community park.",
    department: "Public Works",
    statusUpdates: [
      {
        status: "Reported",
        by: "Karan Verma",
        timestamp: "2024-09-13 10:00 AM",
      },
    ],
  },
  {
    id: "ISSUE-010",
    position: [23.182, 79.95],
    title: "Illegal Parking",
    location: "Outside Empress Mall",
    category: "Roads",
    status: "Open",
    priority: "Medium",
    upvotes: 18,
    reporter: { name: "Rohan Patel", type: "Citizen" },
    creationTimestamp: "2024-09-14 02:00 PM",
    photoUrl: "https://placehold.co/600x400/fef9c3/f59e0b?text=Parking",
    description:
      "Cars are parked illegally on the main road, causing traffic jams.",
    department: "Public Works",
    statusUpdates: [
      {
        status: "Reported",
        by: "Rohan Patel",
        timestamp: "2024-09-14 02:00 PM",
      },
    ],
  },
  {
    id: "ISSUE-011",
    position: [23.162, 79.935],
    title: "Damaged Playground Swing",
    location: "Children's Park",
    category: "Public Parks",
    status: "Open",
    priority: "Low",
    upvotes: 1,
    reporter: { name: "Priya Singh", type: "Citizen" },
    creationTimestamp: "2024-09-14 03:00 PM",
    photoUrl: "https://placehold.co/600x400/dcfce7/22c55e?text=Swing",
    description:
      "One of the swings in the playground is damaged and unsafe for children.",
    department: "Public Works",
    statusUpdates: [
      {
        status: "Reported",
        by: "Priya Singh",
        timestamp: "2024-09-14 03:00 PM",
      },
    ],
  },
];

const MapWithNoSSR = dynamic(() => import("@/components/MapComponent"), {
  ssr: false,
});

const PriorityBadge = ({ priority }: { priority: Issue["priority"] }) => {
  const variants = {
    High: "bg-red-100 text-red-800 border-red-200 hover:bg-red-100",
    Medium:
      "bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100",
    Low: "bg-green-100 text-green-800 border-green-200 hover:bg-green-100",
  };
  return (
    <Badge variant="outline" className={variants[priority]}>
      {priority}
    </Badge>
  );
};

const StatusTimeline = ({ updates }: { updates: Issue["statusUpdates"] }) => (
  <div>
    {updates.map((update, index) => (
      <div key={index} className="flex gap-4">
        <div className="flex flex-col items-center">
          <div
            className={cn(
              "h-3 w-3 rounded-full",
              update.status === "Resolved"
                ? "bg-green-500"
                : update.status === "Under Review" ||
                    update.status === "Assigned" ||
                    update.status === "In Progress"
                  ? "bg-yellow-500"
                  : "bg-primary"
            )}
          ></div>
          {index < updates.length - 1 && (
            <div className="w-0.5 flex-grow bg-border my-1"></div>
          )}
        </div>
        <div className="pb-6">
          <p className="text-sm font-semibold">{update.status}</p>
          <p className="text-xs text-muted-foreground">
            by {update.by} on {update.timestamp}
          </p>
        </div>
      </div>
    ))}
  </div>
);

const IssueDetailDialog = ({
  issue,
  open,
  onOpenChange,
}: {
  issue: Issue | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  if (!issue) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader className="border-b pb-4">
          <DialogTitle className="text-2xl ">Issue Details</DialogTitle>
          <div className="flex items-center text-sm text-muted-foreground pt-2 gap-4">
            <span>{issue.id}</span>
            <span className="flex items-center gap-1.5">
              <UserIcon className="h-4 w-4" /> {issue.reporter.name}
            </span>
            <span className="flex items-center gap-1.5">
              <ThumbsUp className="h-4 w-4" /> {issue.upvotes} Upvotes
            </span>
          </div>
        </DialogHeader>
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-6 py-4">
          <div className="flex flex-col gap-4">
            <div className="space-y-2">
              <Label>Photo</Label>
              <Card className="overflow-hidden aspect-video">
                <img
                  src={issue.photoUrl}
                  alt="Issue"
                  className="w-full h-full object-cover"
                />
              </Card>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <p className="text-sm text-muted-foreground p-3 bg-accent rounded-md min-h-[100px]">
                {issue.description}
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Category</Label>
                <Badge variant="secondary">{issue.category}</Badge>
              </div>
              <div className="space-y-2">
                <Label>Priority</Label>
                <PriorityBadge priority={issue.priority} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Assigned Department</Label>
              <p className="font-semibold">{issue.department}</p>
            </div>
            <div className="space-y-2">
              <Label>Status Timeline</Label>
              <div className="mt-1">
                <StatusTimeline updates={issue.statusUpdates} />
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const StatCard = ({
  title,
  value,
  change,
  changeType,
  icon: Icon,
}: {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative";
  icon: React.ElementType;
}) => (
  <Card className="bg-card/60 backdrop-blur-sm border hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      {/* This keeps your original icons */}
      <Icon
        className={cn(
          "h-4 w-4",
          changeType === "positive" && change.includes("+")
            ? "text-green-500"
            : changeType === "negative"
              ? "text-red-500"
              : "text-primary"
        )}
      />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p
        className={cn(
          "text-xs flex items-center gap-1",
          changeType === "positive" ? "text-green-500" : "text-red-500"
        )}
      >
        {changeType === "positive" ? (
          <ArrowUp className="h-3 w-3" />
        ) : (
          <ArrowDown className="h-3 w-3" />
        )}
        {change}
      </p>
    </CardContent>
  </Card>
);
// --- Main Page Component ---
export default function DashboardPage() {
  const [dialogIssue, setDialogIssue] = React.useState<Issue | null>(null);
  const [isDialogOpen, setDialogOpen] = React.useState(false);
  const [priorityFilter, setPriorityFilter] = React.useState<
    "all" | Issue["priority"]
  >("all");
  const [searchTerm, setSearchTerm] = React.useState(""); // State for search input
  const [currentPage, setCurrentPage] = React.useState(1);
  const issuesPerPage = 10;

  const filteredIssues = React.useMemo(() => {
    let issues = issuesData;
    // Apply priority filter
    if (priorityFilter !== "all") {
      issues = issues.filter((issue) => issue.priority === priorityFilter);
    }
    // Apply search filter
    if (searchTerm) {
      issues = issues.filter(
        (issue) =>
          issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          issue.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    return issues;
  }, [priorityFilter, searchTerm]);

  const totalPages = Math.ceil(filteredIssues.length / issuesPerPage);
  const paginatedIssues = filteredIssues.slice(
    (currentPage - 1) * issuesPerPage,
    currentPage * issuesPerPage
  );

  const handleIssueClick = (issue: Issue) => {
    setDialogIssue(issue);
    setDialogOpen(true);
  };

  const stats = React.useMemo(
    () => ({
      total: issuesData.length,
      open: issuesData.filter((i) => i.status === "Open").length,
      inProgress: issuesData.filter((i) => i.status === "In Progress").length,
      resolved: issuesData.filter((i) => i.status === "Resolved").length,
    }),
    []
  );

  React.useEffect(() => {
    if (filteredIssues.length > 0 && currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [
    priorityFilter,
    searchTerm,
    currentPage,
    totalPages,
    filteredIssues.length,
  ]);

  return (
    <>
      <div className="flex flex-col gap-8">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-br from-blue-700 to-green-500 bg-clip-text text-transparent tracking-tight">
              Welcome back!
            </h1>
            <p className="text-muted-foreground">
              Here’s what’s happening in your city.
            </p>
          </div>
          <Button variant="outline" size="sm" className="gap-1">
            <RadioTower className="h-4 w-4" />
            Live Updates
          </Button>
        </div>

        {/* Stat Cards Grid */}
        <div className="grid gap-4 grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
          <StatCard
            title="Total Brokers"
            value="234"
            change="-12%"
            changeType="negative"
            icon={Users}
          />
          <StatCard
            title="Approved"
            value="187"
            change="+6%"
            changeType="positive"
            icon={CheckCircle2}
          />
          <StatCard
            title="Pending"
            value="47"
            change="-5%"
            changeType="negative"
            icon={Clock}
          />
          <StatCard
            title="Total Issues"
            value="1,429"
            change="+18%"
            changeType="positive"
            icon={Briefcase}
          />
          <StatCard
            title="Resolved"
            value="1,147"
            change="+22%"
            changeType="positive"
            icon={ClipboardCheck}
          />
          <StatCard
            title="Open Issues"
            value="282"
            change="-3%"
            changeType="negative"
            icon={AlertTriangle}
          />
        </div>

        {/* Main Content: Map and Issues List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Card className="flex-grow">
              <CardContent className="p-2 h-[500px] md:h-[600px]">
                <MapWithNoSSR
                  issues={issuesData}
                  onMarkerClick={handleIssueClick}
                />
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 pt-0 pb-0">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center md:text-left">
                  <div className="font-semibold text-sm">Map Legend:</div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="h-3 w-3 rounded-full bg-red-500"></span>
                    <span>High Priority</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="h-3 w-3 rounded-full bg-yellow-500"></span>
                    <span>Medium Priority</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="h-3 w-3 rounded-full bg-green-500"></span>
                    <span>Low Priority</span>
                  </div>
                </div>
                <hr className="my-4" />
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center md:text-left text-sm">
                  <div className="font-semibold">Statistics:</div>
                  <span>
                    Open: <span className="font-bold">{stats.open}</span>
                  </span>
                  <span>
                    In Progress:{" "}
                    <span className="font-bold">{stats.inProgress}</span>
                  </span>
                  <span>
                    Resolved:{" "}
                    <span className="font-bold">{stats.resolved}</span>
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="lg:col-span-1">
            <CardHeader>
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-xl">Issues List</CardTitle>
                  <Select
                    value={priorityFilter}
                    onValueChange={(value: "all" | Issue["priority"]) =>
                      setPriorityFilter(value)
                    }
                  >
                    <SelectTrigger className="w-[150px] h-8">
                      <Filter className="h-3 w-3 mr-2" />
                      <SelectValue placeholder="Filter by priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Priorities</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {/* New Search Bar */}
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search by title or ID..."
                    className="w-full pl-8 h-9 focus-visible:ring-1 focus-visible:ring-offset-0 focus-visible:ring-blue-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="space-y-2 h-[450px] md:h-[550px] overflow-y-auto pr-2">
                {paginatedIssues.map((issue) => (
                  <div
                    key={issue.id}
                    className="flex items-center gap-4 hover:bg-accent p-2 rounded-lg cursor-pointer transition-colors"
                    onClick={() => handleIssueClick(issue)}
                  >
                    <div className="flex-grow">
                      <p className="font-semibold text-sm">{issue.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {issue.id} • {issue.category}
                      </p>
                    </div>
                    <PriorityBadge priority={issue.priority} />
                  </div>
                ))}
              </div>
              <Pagination className="mt-auto pt-4">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrentPage((p) => Math.max(1, p - 1));
                      }}
                    />
                  </PaginationItem>
                  {[...Array(totalPages)].map((_, i) => (
                    <PaginationItem key={i}>
                      <PaginationLink
                        href="#"
                        isActive={currentPage === i + 1}
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage(i + 1);
                        }}
                      >
                        {i + 1}
                      </PaginationLink>
                    </PaginationItem>
                  ))}
                  <PaginationItem>
                    <PaginationNext
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrentPage((p) => Math.min(totalPages, p + 1));
                      }}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </CardContent>
          </Card>
        </div>
      </div>
      <IssueDetailDialog
        issue={dialogIssue}
        open={isDialogOpen}
        onOpenChange={setDialogOpen}
      />
    </>
  );
}
