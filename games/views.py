# games/views.py
from django.shortcuts import render
from django.http import JsonResponse
from django.contrib.auth.decorators import login_required
from .models import GameScore
from users.models import Profile
from django.views.decorators.http import require_POST
from django.db import transaction

import json

def home(request):
    return render(request, 'home.html')

def games_page(request):
    return render(request, 'games.html') 

def leaderboard_page(request):
    # Fetch top 10 profiles sorted by total_score descending
    top_profiles = Profile.objects.select_related('user').order_by('-total_score')[:10]
    
    profiles_with_ranks = []
    for profile in top_profiles:
        if profile.total_score >= 300:
            rank_title = 'Legend'
        elif profile.total_score >= 150:
            rank_title = 'Pro Gamer'
        elif profile.total_score >= 50:
            rank_title = 'Gamer'
        else:
            rank_title = 'Rookie'
            
        profiles_with_ranks.append({
            'profile': profile,
            'rank_title': rank_title
        })

    return render(
        request,
        'leaderboard.html',
        {
            'profiles': profiles_with_ranks
        }
    )

def tic_tac_toe(request):
    return render(request, 'tic_tac_toe.html')

def rock_paper_scissors(request):
    return render(request, 'rock_paper_scissors.html')

def memory_game(request):
    return render(request, 'memory_game.html')

@login_required
@require_POST
def save_score(request):
    try:
        data = json.loads(request.body)
        game_name = data.get('game_name')
        score = int(data.get('score', 0))

        if not game_name or score < 0:
            return JsonResponse({'status': 'error', 'message': 'Invalid data'}, status=400)

        # Protect profile metric arithmetic and score creation from race conditions using an atomic transaction
        with transaction.atomic():
            GameScore.objects.create(
                user=request.user,
                game_name=game_name,
                score=score
            )
            
            profile, created = Profile.objects.get_or_create(user=request.user)
            profile.total_score += score
            profile.games_played += 1
            profile.save()

        return JsonResponse({'status': 'success', 'message': 'Score saved successfully'})
    except (ValueError, TypeError, json.JSONDecodeError):
        return JsonResponse({'status': 'error', 'message': 'Bad request'}, status=400)


@login_required
def number_guessing_view(request):
    return render(request, 'number_guessing.html')

@login_required
def reaction_test_view(request):
    """
    Renders the premium Neural Reaction Test Core Arena page module.
    """
    return render(request, 'reaction_test.html')

