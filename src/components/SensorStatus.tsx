import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Wifi, Clock, Activity, MapPin } from "lucide-react";

interface SensorStatusProps {
  sensorId: string;
  lastUpdate: Date;
  status: 'online' | 'offline' | 'error';
  location: string;
  batteryLevel?: number;
}

export function SensorStatus({ 
  sensorId, 
  lastUpdate, 
  status, 
  location, 
  batteryLevel 
}: SensorStatusProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'online':
        return 'water-safe';
      case 'offline':
        return 'muted';
      case 'error':
        return 'water-critical';
      default:
        return 'muted';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'online':
        return <Wifi className="h-4 w-4" />;
      case 'offline':
        return <Wifi className="h-4 w-4 opacity-50" />;
      case 'error':
        return <Activity className="h-4 w-4" />;
      default:
        return <Wifi className="h-4 w-4" />;
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  return (
    <Card className="shadow-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Sensor Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Sensor Status */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {getStatusIcon()}
            <span className="font-medium">Status</span>
          </div>
          <Badge 
            variant="secondary" 
            className={`bg-${getStatusColor()} text-${getStatusColor()}-foreground border-0`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Badge>
        </div>

        <Separator />

        {/* Sensor Details */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Activity className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-sm font-medium">Sensor ID</div>
              <div className="text-sm text-muted-foreground font-mono">{sensorId}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-sm font-medium">Location</div>
              <div className="text-sm text-muted-foreground">{location}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-sm font-medium">Last Update</div>
              <div className="text-sm text-muted-foreground">
                {lastUpdate.toLocaleString()} ({formatTimeAgo(lastUpdate)})
              </div>
            </div>
          </div>

          {batteryLevel !== undefined && (
            <div className="flex items-center gap-3">
              <div className="h-4 w-4 flex items-center justify-center">
                <div className="w-3 h-2 border border-muted-foreground rounded-sm relative">
                  <div 
                    className={`h-full rounded-sm ${batteryLevel > 20 ? 'bg-water-safe' : 'bg-water-critical'}`}
                    style={{ width: `${batteryLevel}%` }}
                  />
                  <div className="absolute -right-0.5 top-0.5 w-0.5 h-1 bg-muted-foreground rounded-r-sm" />
                </div>
              </div>
              <div>
                <div className="text-sm font-medium">Battery</div>
                <div className="text-sm text-muted-foreground">{batteryLevel}%</div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}