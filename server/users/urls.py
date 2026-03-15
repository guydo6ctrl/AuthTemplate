from django.urls import path
from .views import CreateUserView, CurrentUserView, LogoutView

urlpatterns = [
    path("user/register/", CreateUserView.as_view(), name="register"),
    path("user/me/", CurrentUserView.as_view(), name="me"),
    path("user/logout/", LogoutView.as_view(), name="logout"),
]
