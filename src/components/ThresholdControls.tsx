import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Settings, Save } from "lucide-react";
import { useState } from "react";

interface ThresholdControlsProps {
  warningThreshold: number;
  criticalThreshold: number;
  maxLevel: number;
  unit: string;
  onThresholdChange: (warning: number, critical: number) => void;
}

export function ThresholdControls({ 
  warningThreshold, 
  criticalThreshold, 
  maxLevel, 
  unit, 
  onThresholdChange 
}: ThresholdControlsProps) {
  const [localWarning, setLocalWarning] = useState(warningThreshold);
  const [localCritical, setLocalCritical] = useState(criticalThreshold);
  const [hasChanges, setHasChanges] = useState(false);

  const handleWarningChange = (value: string) => {
    const numValue = parseFloat(value);
    if (!isNaN(numValue)) {
      setLocalWarning(numValue);
      setHasChanges(numValue !== warningThreshold || localCritical !== criticalThreshold);
    }
  };

  const handleCriticalChange = (value: string) => {
    const numValue = parseFloat(value);
    if (!isNaN(numValue)) {
      setLocalCritical(numValue);
      setHasChanges(localWarning !== warningThreshold || numValue !== criticalThreshold);
    }
  };

  const handleSave = () => {
    // Validate thresholds
    if (localWarning >= localCritical) {
      alert('Warning threshold must be less than critical threshold');
      return;
    }
    if (localWarning < 0 || localCritical < 0) {
      alert('Thresholds must be positive values');
      return;
    }
    if (localCritical > maxLevel) {
      alert('Critical threshold cannot exceed maximum level');
      return;
    }

    onThresholdChange(localWarning, localCritical);
    setHasChanges(false);
  };

  const handleReset = () => {
    setLocalWarning(warningThreshold);
    setLocalCritical(criticalThreshold);
    setHasChanges(false);
  };

  return (
    <Card className="shadow-card">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Settings className="h-5 w-5 text-primary" />
          <CardTitle>Alert Thresholds</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Warning Threshold */}
        <div className="space-y-2">
          <Label htmlFor="warning-threshold" className="text-sm font-medium">
            Warning Threshold ({unit})
          </Label>
          <Input
            id="warning-threshold"
            type="number"
            value={localWarning}
            onChange={(e) => handleWarningChange(e.target.value)}
            min="0"
            max={localCritical - 0.1}
            step="0.1"
            className="font-mono"
          />
          <p className="text-xs text-muted-foreground">
            Alert when water level reaches this value
          </p>
        </div>

        {/* Critical Threshold */}
        <div className="space-y-2">
          <Label htmlFor="critical-threshold" className="text-sm font-medium">
            Critical Threshold ({unit})
          </Label>
          <Input
            id="critical-threshold"
            type="number"
            value={localCritical}
            onChange={(e) => handleCriticalChange(e.target.value)}
            min={localWarning + 0.1}
            max={maxLevel}
            step="0.1"
            className="font-mono"
          />
          <p className="text-xs text-muted-foreground">
            Emergency alert when water level reaches this value
          </p>
        </div>

        <Separator />

        {/* Current Settings Summary */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Safe Range:</span>
            <span className="font-mono">0 - {localWarning} {unit}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-water-warning">Warning Range:</span>
            <span className="font-mono">{localWarning} - {localCritical} {unit}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-water-critical">Critical Range:</span>
            <span className="font-mono">{localCritical}+ {unit}</span>
          </div>
        </div>

        {/* Action Buttons */}
        {hasChanges && (
          <>
            <Separator />
            <div className="flex gap-2">
              <Button 
                onClick={handleSave} 
                size="sm" 
                className="flex-1"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
              <Button 
                onClick={handleReset} 
                variant="outline" 
                size="sm"
              >
                Reset
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}