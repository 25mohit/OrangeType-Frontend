export const AchiveList = [
    {
        "id": "speed_starter",
        "name": "Speed Starter",
        "category": "speed",
        "description": "Reach 40 words per minute in a single test.",
        "condition": {
            "type": "wpm",
            "value": 40
        },
        "repeatable": true,
        "icon": "speed_starter.svg"
    },
    {
        "id": "fast_fingers",
        "name": "Fast Fingers",
        "category": "speed",
        "description": "Maintain 60+ WPM in a completed typing test.",
        "condition": {
            "type": "wpm",
            "value": 60
        },
        "repeatable": true,
        "icon": "fast_fingers.svg"
    },
    {
        "id": "speed_demon",
        "name": "Speed Demon",
        "category": "speed",
        "description": "Reach 80+ WPM in a single test.",
        "condition": {
            "type": "wpm",
            "value": 80
        },
        "repeatable": true,
        "icon": "speed_demon.svg"
    },
    {
        "id": "lightning_typist",
        "name": "Lightning Typist",
        "category": "speed",
        "description": "Achieve an elite typing speed of 100 WPM or more.",
        "condition": {
            "type": "wpm",
            "value": 100
        },
        "repeatable": true,
        "icon": "lightning_typist.svg"
    },
    {
        "id": "sharp_shooter",
        "name": "Sharp Shooter",
        "category": "accuracy",
        "description": "Finish a test with at least 95% accuracy.",
        "condition": {
            "type": "accuracy",
            "value": 95
        },
        "repeatable": true,
        "icon": "sharp_shooter.svg"
    },
    {
        "id": "near_perfect",
        "name": "Near Perfect",
        "category": "accuracy",
        "description": "Achieve 98% accuracy in a completed test.",
        "condition": {
            "type": "accuracy",
            "value": 98
        },
        "repeatable": true,
        "icon": "near_perfect.svg"
    },
    {
        "id": "flawless_run",
        "name": "Flawless Run",
        "category": "accuracy",
        "description": "Complete a typing test with 100% accuracy.",
        "condition": {
            "type": "accuracy",
            "value": 100
        },
        "repeatable": true,
        "icon": "flawless_run.svg"
    },
    {
        "id": "daily_typist",
        "name": "Daily Typist",
        "category": "consistency",
        "description": "Complete at least one typing test in a day.",
        "condition": {
            "type": "daily_test",
            "value": 1
        },
        "repeatable": true,
        "icon": "daily_typist.svg"
    },
    {
        "id": "streak_master",
        "name": "Streak Master",
        "category": "consistency",
        "description": "Practice typing for 7 consecutive days.",
        "condition": {
            "type": "streak",
            "value": 7
        },
        "repeatable": true,
        "icon": "streak_master.svg"
    },
    {
        "id": "unstoppable",
        "name": "Unstoppable",
        "category": "consistency",
        "description": "Maintain a 30-day typing streak.",
        "condition": {
            "type": "streak",
            "value": 30
        },
        "repeatable": true,
        "icon": "unstoppable.svg"
    },
    {
        "id": "marathon_typist",
        "name": "Marathon Typist",
        "category": "endurance",
        "description": "Complete a typing test lasting at least 10 minutes.",
        "condition": {
            "type": "duration_minutes",
            "value": 10
        },
        "repeatable": true,
        "icon": "marathon_typist.svg"
    },
    {
        "id": "no_backspace",
        "name": "No Backspace",
        "category": "challenge",
        "description": "Finish a test without using backspace.",
        "condition": {
            "type": "backspace_count",
            "value": 0
        },
        "repeatable": true,
        "icon": "no_backspace.svg"
    },
    {
        "id": "clutch_finish",
        "name": "Clutch Finish",
        "category": "performance",
        "description": "Increase typing speed during the final 30 seconds of a test.",
        "condition": {
            "type": "end_speed_boost",
            "value": true
        },
        "repeatable": true,
        "icon": "clutch_finish.svg"
    },
    {
        "id": "personal_best",
        "name": "Personal Best",
        "category": "improvement",
        "description": "Beat your previous highest WPM record.",
        "condition": {
            "type": "personal_best",
            "value": true
        },
        "repeatable": true,
        "icon": "personal_best.svg"
    },
    {
        "id": "accuracy_improver",
        "name": "Accuracy Improver",
        "category": "improvement",
        "description": "Improve your accuracy by at least 3% compared to your previous test.",
        "condition": {
            "type": "accuracy_improvement",
            "value": 3
        },
        "repeatable": true,
        "icon": "accuracy_improver.svg"
    },
    {
        "id": "friendly_rival",
        "name": "Friendly Rival",
        "category": "social",
        "description": "Complete a typing match with a friend.",
        "condition": {
            "type": "friend_match",
            "value": 1
        },
        "repeatable": true,
        "icon": "friendly_rival.svg"
    },
    {
        "id": "community_typist",
        "name": "Community Typist",
        "category": "social",
        "description": "Share your typing profile or test result.",
        "condition": {
            "type": "profile_shared",
            "value": true
        },
        "repeatable": true,
        "icon": "community_typist.svg"
    },
    {
        "id": "mode_explorer",
        "name": "Mode Explorer",
        "category": "exploration",
        "description": "Try at least 3 different typing modes.",
        "condition": {
            "type": "modes_played",
            "value": 3
        },
        "repeatable": true,
        "icon": "mode_explorer.svg"
    }
]
