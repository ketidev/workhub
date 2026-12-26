import API_ENDPOINTS from "@/shared/config/endpoints";
import { ApiService } from "@/shared/services/api.service";
import { DashboardResponse } from "../types/dashboard";

class DashboardService {
  private readonly api = new ApiService();

  getSummary(): Promise<DashboardResponse> {
    return this.api.get<DashboardResponse>(API_ENDPOINTS.dashboard.summary, {
      showGlobalLoading: true,
    });
  }
}

const dashboardService = new DashboardService();

export default dashboardService;
