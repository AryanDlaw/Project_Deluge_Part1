import { useState } from "react";
import HeatMap from "./HeatMap";
import SymbolMap from "./SymbolMap";
import { Switch, FormControlLabel } from "@mui/material";

export default function MapToggle() {
  const [isHeatMap, setIsHeatMap] = useState(true);

  return (
    <div>
      <FormControlLabel
        control={<Switch checked={isHeatMap} onChange={() => setIsHeatMap(!isHeatMap)} />}
        label={isHeatMap ? "Heat Map" : "Symbol Map"}
      />
      {isHeatMap ? <HeatMap /> : <SymbolMap />}
    </div>
  );
}