from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),

    path('games/', views.games_page, name='games'),
    path('games/tic-tac-toe/',views.tic_tac_toe,name='tic_tac_toe'),
    path('games/rock-paper-scissors/',views.rock_paper_scissors,name='rock_paper_scissors'),
    path('games/memory-game/',views.memory_game,name='memory_game'),
    path('leaderboard/',views.leaderboard_page,name='leaderboard'),
    path('save-score/',views.save_score,name='save_score'),
    path('number-guessing/', views.number_guessing_view, name='number_guessing'),

    path('reaction-test/', views.reaction_test_view, name='reaction_test'),
]

