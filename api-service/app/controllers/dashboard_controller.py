from fastapi import APIRouter, status

from app.models.api_response import ApiResponse
from app.models.dashboard.response import DashboardResponse
from app.services.dashboard_service import DashboardService

router = APIRouter(tags=["Dashboard"])

dashboard_service = DashboardService()


@router.get(
    "/summary",
    response_model=ApiResponse[DashboardResponse],
    status_code=status.HTTP_200_OK
)
def get_dashboard_summary() -> ApiResponse[DashboardResponse]:

    data = dashboard_service.get_summary()

    return ApiResponse(
        success=True,
        error=False,
        message="Dashboard summary retrieved successfully.",
        data=data
    )