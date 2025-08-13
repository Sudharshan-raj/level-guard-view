import { WaterGauge } from "@/components/WaterGauge";
import { WaterChart } from "@/components/WaterChart";
import { SensorStatus } from "@/components/SensorStatus";
import { ThresholdControls } from "@/components/ThresholdControls";
import { AlertNotifications } from "@/components/AlertNotifications";
import { useWaterData } from "@/hooks/useWaterData";
import waterBg from "@/assets/water-dashboard-bg.jpg";
import { Waves } from "lucide-react";

const Index = () => {
  const {
    waterData,
    warningThreshold,
    criticalThreshold,
    historicalData,
    alerts,
    handleThresholdChange,
    handleDismissAlert
  } = useWaterData();

  return (
    <div className="min-h-screen bg-gradient-dashboard">
      {/* Hero Section with Background */}
      <div 
        className="relative h-64 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${waterBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/40" />
        <div className="relative z-10 flex items-center justify-center h-full px-6">
          <div className="text-center text-white">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Waves className="h-12 w-12 animate-water-pulse" />
              <h1 className="text-5xl font-bold tracking-tight">
                Water Level Monitor
              </h1>
            </div>
            <p className="text-xl opacity-90 max-w-2xl">
              Real-time monitoring and alerting system for water level management
            </p>
          </div>
        </div>
      </div>

      {/* Main Dashboard Content */}
      <div className="container mx-auto px-6 py-8 max-w-7xl">
        {/* Primary Metrics Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Main Water Gauge - Takes 2 columns on large screens */}
          <div className="lg:col-span-2">
            <WaterGauge
              currentLevel={waterData.currentLevel}
              maxLevel={waterData.maxLevel}
              warningThreshold={warningThreshold}
              criticalThreshold={criticalThreshold}
              unit={waterData.unit}
            />
          </div>
          
          {/* Sensor Status */}
          <div>
            <SensorStatus
              sensorId={waterData.sensorId}
              lastUpdate={waterData.lastUpdate}
              status={waterData.status}
              location={waterData.location}
              batteryLevel={waterData.batteryLevel}
            />
          </div>
        </div>

        {/* Charts and Controls Row */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
          {/* Water Chart - Takes 2 columns on xl screens */}
          <div className="xl:col-span-2">
            <WaterChart
              data={historicalData}
              warningThreshold={warningThreshold}
              criticalThreshold={criticalThreshold}
              unit={waterData.unit}
            />
          </div>
          
          {/* Threshold Controls */}
          <div>
            <ThresholdControls
              warningThreshold={warningThreshold}
              criticalThreshold={criticalThreshold}
              maxLevel={waterData.maxLevel}
              unit={waterData.unit}
              onThresholdChange={handleThresholdChange}
            />
          </div>
        </div>

        {/* Alerts Section */}
        <div className="mb-8">
          <AlertNotifications
            alerts={alerts}
            onDismissAlert={handleDismissAlert}
          />
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-muted-foreground border-t pt-8">
          <p>Water Level Guard View • Real-time Environmental Monitoring System</p>
          <p className="mt-1">Last system update: {waterData.lastUpdate.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default Index;
