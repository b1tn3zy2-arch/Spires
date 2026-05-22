from django.core.cache import cache
from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver


def clear_model_cache(sender, **kwargs):
    cache.clear()


def connect_signals():
    from django.apps import apps

    for model in apps.get_app_config('content').get_models():
        post_save.connect(clear_model_cache, sender=model, weak=False)
        post_delete.connect(clear_model_cache, sender=model, weak=False)
