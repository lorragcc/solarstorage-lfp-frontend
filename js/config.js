const API_BASE_URL = "http://127.0.0.1:5000/api/v1";

const PRESETS = {
  healthy: {
    cycle_count: 250,
    battery_temp_c: 24.0,
    internal_resistance_mohm: 12.5,
    fast_charge_pct: 10.0,
    avg_c_rate: 0.75,
    depth_of_discharge_pct: 45.0,
  },
  degraded: {
    cycle_count: 3100,
    battery_temp_c: 46.5,
    internal_resistance_mohm: 88.0,
    fast_charge_pct: 82.0,
    avg_c_rate: 2.80,
    depth_of_discharge_pct: 92.0,
  },
};