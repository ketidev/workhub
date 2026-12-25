
from fastapi import APIRouter, status

from app.models.dashboard.response import DashboardResponse
from app.services.dashboard_service import DashboardService

router = APIRouter(tags=["Dashboard"])

dashboard_service = DashboardService()


@router.get(
    "/summary",
    response_model=DashboardResponse,
    status_code=status.HTTP_200_OK
)
def get_dashboard_summary() -> DashboardResponse:
    return dashboard_service.get_summary()
