import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  BarChart3,
  Users,
  Clock,
  TrendingUp,
  TrendingDown,
  Activity,
  Calendar,
  Star,
  AlertCircle,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Progress } from "../../components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";

interface AnalyticsProps {
  onBack: () => void;
}

interface MetricData {
  label: string;
  value: number;
  change: number;
  trend: "up" | "down" | "stable";
}

interface ServiceMetrics {
  category: string;
  totalCustomers: number;
  averageWaitTime: number;
  satisfactionScore: number;
  completionRate: number;
  peakHours: string[];
}

const Analytics: React.FC<AnalyticsProps> = ({ onBack }) => {
  const [selectedPeriod, setSelectedPeriod] = useState("today");
  const [selectedBranch, setSelectedBranch] = useState("all");

  const overviewMetrics: MetricData[] = [
    { label: "Total Customers", value: 2847, change: 12.5, trend: "up" },
    { label: "Avg Wait Time", value: 8.3, change: -5.2, trend: "down" },
    { label: "Service Rate", value: 94.2, change: 2.1, trend: "up" },
    { label: "Satisfaction", value: 4.6, change: 0.3, trend: "up" },
  ];

  const serviceMetrics: ServiceMetrics[] = [
    {
      category: "Teller Services",
      totalCustomers: 1250,
      averageWaitTime: 5.2,
      satisfactionScore: 4.5,
      completionRate: 97.8,
      peakHours: ["10:00-11:00", "13:00-14:00"],
    },
    {
      category: "Customer Service",
      totalCustomers: 890,
      averageWaitTime: 12.5,
      satisfactionScore: 4.3,
      completionRate: 92.1,
      peakHours: ["09:00-10:00", "14:00-15:00"],
    },
    {
      category: "Priority Banking",
      totalCustomers: 456,
      averageWaitTime: 18.7,
      satisfactionScore: 4.8,
      completionRate: 96.5,
      peakHours: ["11:00-12:00", "15:00-16:00"],
    },
    {
      category: "Corporate Banking",
      totalCustomers: 251,
      averageWaitTime: 35.2,
      satisfactionScore: 4.7,
      completionRate: 94.2,
      peakHours: ["09:00-11:00", "13:00-15:00"],
    },
  ];

  const hourlyData = [
    { hour: "08:00", customers: 45, waitTime: 3.2 },
    { hour: "09:00", customers: 125, waitTime: 8.5 },
    { hour: "10:00", customers: 189, waitTime: 12.3 },
    { hour: "11:00", customers: 234, waitTime: 15.7 },
    { hour: "12:00", customers: 156, waitTime: 9.2 },
    { hour: "13:00", customers: 198, waitTime: 11.8 },
    { hour: "14:00", customers: 167, waitTime: 8.9 },
    { hour: "15:00", customers: 134, waitTime: 6.1 },
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case "down":
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  const getChangeColor = (change: number) => {
    if (change > 0) return "text-green-600";
    if (change < 0) return "text-red-600";
    return "text-gray-600";
  };

  const getScoreColor = (score: number) => {
    if (score >= 4.5) return "text-green-600";
    if (score >= 4.0) return "text-yellow-600";
    return "text-red-600";
  };

  const getCompletionColor = (rate: number) => {
    if (rate >= 95) return "bg-green-500";
    if (rate >= 90) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Kembali
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Analytics Dashboard
              </h1>
              <p className="text-gray-600">
                Comprehensive bank operations insights
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">This Quarter</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedBranch} onValueChange={setSelectedBranch}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Branch" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Branches</SelectItem>
                <SelectItem value="main">Main Branch</SelectItem>
                <SelectItem value="thamrin">Thamrin Branch</SelectItem>
                <SelectItem value="sudirman">Sudirman Branch</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Overview Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {overviewMetrics.map((metric, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      {metric.label}
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {metric.label.includes("Time")
                        ? `${metric.value}m`
                        : metric.label.includes("Rate") ||
                            metric.label.includes("Satisfaction")
                          ? `${metric.value}%`
                          : metric.value.toLocaleString()}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      {getTrendIcon(metric.trend)}
                      <span
                        className={`text-sm font-medium ${getChangeColor(metric.change)}`}
                      >
                        {metric.change > 0 ? "+" : ""}
                        {metric.change}%
                      </span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <BarChart3 className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Hourly Traffic */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Hourly Customer Traffic
            </CardTitle>
            <CardDescription>
              Customer volume and wait times throughout the day
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {hourlyData.map((hour, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-16 text-sm font-medium text-gray-600">
                    {hour.hour}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-700">
                        {hour.customers} customers
                      </span>
                      <span className="text-sm text-gray-500">
                        {hour.waitTime}m avg wait
                      </span>
                    </div>
                    <Progress
                      value={(hour.customers / 250) * 100}
                      className="h-2"
                    />
                  </div>
                  <div className="w-16 text-right">
                    <Badge
                      variant={
                        hour.waitTime > 10
                          ? "destructive"
                          : hour.waitTime > 7
                            ? "secondary"
                            : "default"
                      }
                    >
                      {hour.waitTime}m
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Service Category Performance */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {serviceMetrics.map((service, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-lg">{service.category}</CardTitle>
                <CardDescription>
                  {service.totalCustomers} customers served
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Satisfaction Score */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    Satisfaction Score
                  </span>
                  <div className="flex items-center gap-2">
                    <Star
                      className={`h-4 w-4 ${getScoreColor(service.satisfactionScore)}`}
                    />
                    <span
                      className={`font-semibold ${getScoreColor(service.satisfactionScore)}`}
                    >
                      {service.satisfactionScore}/5.0
                    </span>
                  </div>
                </div>

                {/* Average Wait Time */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Avg Wait Time</span>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="font-semibold">
                      {service.averageWaitTime} minutes
                    </span>
                  </div>
                </div>

                {/* Completion Rate */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">
                      Completion Rate
                    </span>
                    <span className="font-semibold">
                      {service.completionRate}%
                    </span>
                  </div>
                  <Progress
                    value={service.completionRate}
                    className={`h-2 ${getCompletionColor(service.completionRate)}`}
                  />
                </div>

                {/* Peak Hours */}
                <div>
                  <span className="text-sm text-gray-600 block mb-2">
                    Peak Hours
                  </span>
                  <div className="flex gap-2">
                    {service.peakHours.map((hour, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {hour}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Performance Insights */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Top Performing Service */}
          <Card className="border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="text-green-800 flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Top Performer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="font-semibold text-green-900">Teller Services</p>
                <p className="text-sm text-green-700">
                  Highest completion rate at 97.8% with fastest average service
                  time
                </p>
                <div className="flex gap-2 mt-3">
                  <Badge className="bg-green-600">Fast Service</Badge>
                  <Badge className="bg-green-600">High Satisfaction</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Improvement Opportunity */}
          <Card className="border-yellow-200 bg-yellow-50">
            <CardHeader>
              <CardTitle className="text-yellow-800 flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Needs Attention
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="font-semibold text-yellow-900">
                  Corporate Banking
                </p>
                <p className="text-sm text-yellow-700">
                  Longest wait times averaging 35.2 minutes, consider
                  appointment optimization
                </p>
                <div className="flex gap-2 mt-3">
                  <Badge
                    variant="outline"
                    className="border-yellow-600 text-yellow-700"
                  >
                    Long Wait
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border-yellow-600 text-yellow-700"
                  >
                    Schedule More
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Customer Satisfaction Leader */}
          <Card className="border-purple-200 bg-purple-50">
            <CardHeader>
              <CardTitle className="text-purple-800 flex items-center gap-2">
                <Star className="h-5 w-5" />
                Satisfaction Leader
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="font-semibold text-purple-900">
                  Priority Banking
                </p>
                <p className="text-sm text-purple-700">
                  Highest customer satisfaction at 4.8/5.0 with personalized
                  service approach
                </p>
                <div className="flex gap-2 mt-3">
                  <Badge className="bg-purple-600">Premium Service</Badge>
                  <Badge className="bg-purple-600">Excellent Rating</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Quick Actions & Reports</CardTitle>
            <CardDescription>
              Generate detailed reports and take immediate actions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                Generate Daily Report
              </Button>
              <Button variant="outline" size="sm">
                <Users className="h-4 w-4 mr-2" />
                Export Customer Data
              </Button>
              <Button variant="outline" size="sm">
                <BarChart3 className="h-4 w-4 mr-2" />
                Performance Analysis
              </Button>
              <Button variant="outline" size="sm">
                <Star className="h-4 w-4 mr-2" />
                Satisfaction Survey
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
